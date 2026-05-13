export const runtime = 'nodejs';
export const maxDuration = 60;

import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { recommend, fallbackRecommendations } from '@/lib/recommend';
import { cacheGet, cacheSet } from '@/lib/cache';
import { DEFAULT_PRODUCT_TYPE } from '@/lib/products';
import { ProviderName } from '@/lib/ai';

export async function POST(req: NextRequest) {
  const started = Date.now();
  try {
    const body = await req.json();
    const { answers, name, locale, provider, productType } = body;

    if (!answers || !locale) {
      return NextResponse.json(
        { error: 'Missing required fields: answers, locale', _meta: { ms: Date.now() - started } },
        { status: 400 }
      );
    }

    const cacheKey = 'rec:' + crypto
      .createHash('sha256')
      .update(JSON.stringify({
        productType: productType ?? DEFAULT_PRODUCT_TYPE,
        answers,
        locale: locale.code,
        provider: provider ?? null,
      }))
      .digest('hex');

    // 1. Check cache first
    const cached = await cacheGet<any>(cacheKey);
    if (cached) {
      return NextResponse.json({
        ...cached,
        _meta: { ...cached._meta, cached: true, ms: Date.now() - started },
      });
    }

    // 2. Try AI (all configured providers in fallback chain)
    let result;
    let usedFallback = false;
    try {
      result = await recommend({
        productType,
        provider: provider as ProviderName | undefined,
        input: { answers, name: name || 'User', locale },
      });
    } catch (aiErr: any) {
      console.error('[recommend] All AI providers failed:', aiErr.message);
      // 3. Static catalog fallback — always returns usable data
      result = fallbackRecommendations({
        productType,
        input: { answers, name: name || 'User', locale },
      });
      usedFallback = true;
    }

    const payload = {
      productType: result.productType,
      recommendations: result.recommendations,
      _meta: {
        provider: result.provider,
        cached: false,
        fallback: usedFallback,
        ms: Date.now() - started,
      },
    };

    // Only cache AI results, not static fallbacks
    if (!usedFallback) {
      await cacheSet(cacheKey, payload, 60 * 60 * 24);
    }

    return NextResponse.json(payload);

  } catch (err: any) {
    console.error('[recommend] Unexpected error:', err.message);
    // Last resort: attempt static fallback from body (may fail if body unparseable)
    return NextResponse.json(
      { error: 'Service temporarily unavailable. Please try again.', _meta: { ms: Date.now() - started } },
      { status: 503 }
    );
  }
}
