async function cseSearch(query: string, timeoutMs = 2500): Promise<string | null> {
  const key = process.env.GOOGLE_API_KEY || process.env.GOOGLE_CSE_KEY;
  const cx  = process.env.GOOGLE_CSE_ID  || process.env.GOOGLE_CSE_CX;
  if (!key || !cx) return null;

  try {
    const url = `https://www.googleapis.com/customsearch/v1?${new URLSearchParams({ key, cx, q: query, num: '5' })}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data.items) || data.items.length === 0) return null;
    return data.items
      .slice(0, 5)
      .map((i: any) => `- ${i.title ?? ''}: ${i.snippet ?? ''}`)
      .join('\n');
  } catch {
    return null;
  }
}

export async function googleSearch(query: string): Promise<string | null> {
  return cseSearch(query);
}

export async function googleSearchMulti(queries: string[]): Promise<string | null> {
  const results = await Promise.all(queries.map(q => cseSearch(q, 2500)));
  const merged = results.filter(Boolean).join('\n\n');
  return merged || null;
}

export async function googleImageSearch(query: string): Promise<string | null> {
  const key = process.env.GOOGLE_API_KEY || process.env.GOOGLE_CSE_KEY;
  const cx  = process.env.GOOGLE_CSE_ID  || process.env.GOOGLE_CSE_CX;
  if (!key || !cx) return null;

  try {
    const url = `https://www.googleapis.com/customsearch/v1?${new URLSearchParams({
      key, cx, q: query, searchType: 'image', imgType: 'photo', num: '3', safe: 'active',
    })}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return null;
    const data = await res.json();
    const item = data.items?.[0];
    return item?.link || null;
  } catch {
    return null;
  }
}
