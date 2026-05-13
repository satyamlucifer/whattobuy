import { getProductType, ProductInput, ProductRecommendation, ProductTypeConfig } from './products';
import { getProviderChain, ProviderName } from './ai';
import { googleSearchMulti } from './search';

export interface RecommendArgs {
  productType?: string;
  input: ProductInput;
  provider?: ProviderName;
}

export interface RecommendResult {
  productType: string;
  provider: ProviderName | 'fallback';
  recommendations: ProductRecommendation[];
  fromFallback?: boolean;
}

// Status codes where trying the next provider makes sense
const RETRYABLE = new Set([429, 503, 529, 500]);

function sanitizeAll(type: ProductTypeConfig, raw: unknown): ProductRecommendation[] {
  if (!Array.isArray(raw)) throw new Error('AI response was not an array');
  const sanitize = type.sanitize ?? defaultSanitize;
  return raw
    .filter((r: any) => r && r.name)
    .map((r: any, i: number) => sanitize(r, i));
}

function defaultSanitize(raw: any, idx: number): ProductRecommendation {
  return {
    id:          raw.id          ?? `rec_${idx + 1}`,
    name:        String(raw.name        ?? ''),
    brand:       String(raw.brand       ?? '').toUpperCase(),
    price_usd:   Number(raw.price_usd   ?? 0),
    price_local: Number(raw.price_local ?? 0),
    currency:    String(raw.currency    ?? 'USD'),
    match:       Math.min(99, Math.max(60, Number(raw.match ?? 85))),
    image_url:   String(raw.image_url   ?? ''),
    amazon_url:  String(raw.amazon_url  ?? ''),
    brand_url:   String(raw.brand_url   ?? ''),
    specs:       raw.specs && typeof raw.specs === 'object' ? raw.specs : {},
    strengths:   Array.isArray(raw.strengths) ? raw.strengths.map(String).slice(0, 3) : [],
    tradeoffs:   Array.isArray(raw.tradeoffs) ? raw.tradeoffs.map(String).slice(0, 2) : [],
    reasoning:   String(raw.reasoning   ?? ''),
  };
}

export async function recommend(args: RecommendArgs): Promise<RecommendResult> {
  const type = getProductType(args.productType);
  const { answers, locale } = args.input;

  // Parallel live search: reviews + prices (2.5s cap each)
  const baseQuery = type.buildSearchQuery(answers, locale) ?? `best ${type.label} 2026`;
  const country = locale.country || '';
  const searchContext = await googleSearchMulti([
    `${baseQuery} expert review rating 2026`,
    `${baseQuery} price buy ${country} 2026`,
  ]);

  const prompt = type.buildPrompt({ ...args.input, searchContext: searchContext ?? undefined });

  // Try each configured provider in order; retry only on rate-limit / overload
  const chain = getProviderChain(args.provider);
  let lastError: Error = new Error('No AI provider is configured');

  for (const provider of chain) {
    try {
      const raw = await provider.generate({ prompt, schema: type.responseSchema });
      const recommendations = sanitizeAll(type, raw);
      return { productType: type.id, provider: provider.name, recommendations };
    } catch (err: any) {
      lastError = err;
      const status = Number(err.status ?? err.statusCode ?? 0);
      console.warn(`[recommend] ${provider.name} failed (${status}): ${err.message}`);
      if (!RETRYABLE.has(status)) break; // hard/parse error — don't try next provider
    }
  }

  throw lastError;
}

// Static catalog fallback — always works, used when all AI providers fail
export function fallbackRecommendations(args: RecommendArgs): RecommendResult {
  const type = getProductType(args.productType);
  const recs = type.fallback ? (type.fallback(args.input) as ProductRecommendation[]) : [];
  return { productType: type.id, provider: 'fallback', recommendations: recs, fromFallback: true };
}
