import { Locale } from './locales';
import { getProductType } from './products';

export type ProviderName = 'gemini' | 'openai' | 'claude';

export interface Phone {
  id: string;
  name: string;
  brand: string;
  price_usd: number;
  price_local: number;
  currency: string;
  match: number;
  image_url?: string;
  amazon_url: string;
  brand_url: string;
  specs: Record<string, string>;
  strengths: string[];
  tradeoffs: string[];
  reasoning: string;
}

export async function getRecommendations({
  answers,
  name,
  locale,
  provider,
  productType,
}: {
  answers: any;
  name: string;
  locale: Locale;
  provider?: ProviderName;
  productType?: string;
}): Promise<Phone[]> {
  const body: any = {
    answers,
    name,
    locale: {
      code: locale.code,
      currency: locale.currency,
      country: locale.country,
      rate: locale.rate,
    },
  };
  if (provider)    body.provider = provider;
  if (productType) body.productType = productType;

  const response = await fetch('/api/recommend', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`API error ${response.status}: ${text.slice(0, 200)}`);
  }

  const data = await response.json();
  if (data.error) throw new Error(data.error);
  // accept new (recommendations) or legacy (phones) payload shape
  const recs = data.recommendations ?? data.phones;
  if (!Array.isArray(recs)) throw new Error('Unexpected response shape');
  return recs;
}

// Client-side fallback when the AI API fails. Delegates to the product
// config's fallback() so callers stay product-agnostic.
export function getFallbackRecommendations({
  answers,
  locale,
  productType,
}: {
  answers: any;
  locale: Locale;
  productType?: string;
}): Phone[] {
  const type = getProductType(productType);
  if (!type.fallback) return [];
  return type.fallback({
    answers,
    name: '',
    locale: {
      code: locale.code,
      currency: locale.currency,
      country: locale.country,
      rate: locale.rate,
    },
  }) as Phone[];
}
