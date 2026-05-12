export const runtime = 'nodejs';
export const maxDuration = 60;

import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { recommend } from '@/lib/recommend';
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

    const cached = await cacheGet<any>(cacheKey);
    if (cached) {
      return NextResponse.json({
        ...cached,
        _meta: { ...cached._meta, cached: true, ms: Date.now() - started },
      });
    }

    const result = await recommend({
      productType,
      provider: provider as ProviderName | undefined,
      input: { answers, name: name || 'User', locale },
    });

    const payload = {
      productType: result.productType,
      recommendations: result.recommendations,
      _meta: { provider: result.provider, cached: false, ms: Date.now() - started },
    };
    await cacheSet(cacheKey, payload, 60 * 60 * 24);
    return NextResponse.json(payload);
  } catch (err: any) {
    console.error('[recommend] error:', err.message, err.status ? { status: err.status } : '');
    if (err.rawText) console.error('[recommend] rawText:', err.rawText);
    if (err.status === 429) {
      const retryAfter = err.errorDetails?.find((d: any) => d['@type']?.endsWith('RetryInfo'))?.retryDelay ?? '30s';
      return NextResponse.json(
        { error: 'AI provider rate-limited. Please retry shortly.', retryAfter, _meta: { ms: Date.now() - started } },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: err.message || 'Internal error', _meta: { ms: Date.now() - started } },
      { status: 500 }
    );
  }
}
