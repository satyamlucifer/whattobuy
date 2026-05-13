export const runtime = 'nodejs';

import { NextRequest, NextResponse } from 'next/server';
import { cacheGet, cacheSet } from '@/lib/cache';
import { googleImageSearch } from '@/lib/search';

const CORS = { 'Access-Control-Allow-Origin': '*' };

// Blocklist: image domains that show logos/screenshots instead of product photos
const BAD_DOMAINS = ['googleusercontent.com', 'gstatic.com', 'fbcdn.net', 'twimg.com', 'wikimedia.org/wiki'];

function isGoodImageUrl(url: string): boolean {
  return url.startsWith('https://') && !BAD_DOMAINS.some(d => url.includes(d));
}

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim();
  if (!q) return NextResponse.json({ url: '' }, { headers: CORS });

  const cacheKey = `img:${q.toLowerCase()}`;
  const cached = await cacheGet<string>(cacheKey);
  if (cached) return NextResponse.json({ url: cached }, { headers: CORS });

  const searchQuery = `${q} product photo official`;
  const url = await googleImageSearch(searchQuery);
  const result = (url && isGoodImageUrl(url)) ? url : '';

  if (result) {
    await cacheSet(cacheKey, result, 60 * 60 * 24 * 7); // 7-day cache
  }

  return NextResponse.json({ url: result }, { headers: CORS });
}
