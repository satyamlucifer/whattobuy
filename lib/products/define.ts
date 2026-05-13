import { Question } from '../questions';
import { ProductInput, ProductRecommendation, ProductTypeConfig } from './types';
import { buildRecommendationsSchema } from './schema';

// ---------- common question builders ----------

export function budgetQuestion(loc: any, overline = '02 — Budget'): Question {
  return {
    id: 'budget',
    overline,
    title: ["What's a fair price for ", ['the right one', 'em'], '?'],
    sub: ['Move the dial. Prices shown in ', ['bold', loc.currency], ' — we detected you\'re shopping from ', loc.country, '.'],
    kind: 'slider',
    min: loc.budget.min, maxVal: loc.budget.max, step: loc.budget.step, default: loc.budget.default,
    tiers: loc.tiers,
    ticks: loc.ticks,
    symbol: loc.symbol,
    narrowTo: 4120,
  };
}

export function priorityQuestion(opts: { options: { v: string; title: string; sub: string; meta: string }[]; max?: number }): Question {
  return {
    id: 'priority',
    overline: '— Trade-offs',
    title: ['Pick the ', [`${opts.max ?? 2}`, 'em'], ' things you refuse to compromise on.'],
    sub: "Every product is a compromise. We'll weight these highest in your match.",
    kind: 'cards-multi', cols: 3, max: opts.max ?? 2,
    options: opts.options,
    narrowTo: 74,
  };
}

export function brandQuestion(brands: { v: string; label: string }[]): Question {
  return {
    id: 'brand',
    overline: '— Brand preferences',
    title: ['Any brands you ', ['lean toward', 'em'], ' — or away from?'],
    sub: 'Tap ✓ for brands you favour. Tap ✗ for ones you\'d skip. Leave the rest neutral.',
    kind: 'chips-toward-away',
    options: brands,
    narrowTo: 12,
    required: false,
  };
}

export function chipsMultiQuestion(opts: { id: string; overline: string; title: any; sub: any; options: { v: string; label: string; glyph?: string }[]; required?: boolean }): Question {
  return {
    id: opts.id,
    overline: opts.overline,
    title: opts.title,
    sub: opts.sub,
    kind: 'chips-multi',
    options: opts.options,
    narrowFrom: 17420,
    narrowTo: 8340,
    required: opts.required !== false,
  };
}

export function cardsQuestion(opts: { id: string; overline: string; title: any; sub: any; options: { v: string; title: string; sub: string; meta?: string; visual?: string }[]; cols?: number }): Question {
  return {
    id: opts.id,
    overline: opts.overline,
    title: opts.title,
    sub: opts.sub,
    kind: 'cards',
    cols: opts.cols ?? 3,
    options: opts.options,
    narrowTo: 1950,
  };
}

export function ratingQuestion(opts: { id: string; overline: string; title: any; sub: any; labels?: string[] }): Question {
  return {
    id: opts.id,
    overline: opts.overline,
    title: opts.title,
    sub: opts.sub,
    kind: 'rating',
    labels: opts.labels ?? ['Whatever', 'Casual', 'Care', 'A lot', 'Everything'],
    narrowTo: 310,
  };
}

// ---------- generic prompt + sanitiser ----------

function fmtAnswers(answers: Record<string, any>): string {
  return Object.entries(answers)
    .filter(([k]) => k !== 'budget' && k !== 'brand')
    .map(([k, v]) => {
      if (Array.isArray(v)) return `- ${k}: ${v.length ? v.join(', ') : 'None'}`;
      if (v && typeof v === 'object') {
        const toward = Object.keys(v).filter(x => v[x] === 1);
        const away = Object.keys(v).filter(x => v[x] === -1);
        if (toward.length || away.length) return `- ${k}: toward [${toward.join(', ') || 'none'}], away [${away.join(', ') || 'none'}]`;
        return `- ${k}: ${JSON.stringify(v)}`;
      }
      return `- ${k}: ${v}`;
    }).join('\n');
}

export interface DefineProductOptions {
  id: string;
  label: string;
  pluralLabel: string;
  icon: string;
  accentColor: string;
  category: ProductTypeConfig['category'];

  tagline: string;
  heroSubtitle: string;
  shortPitch: string;
  ctaLabel?: string;

  // AI
  specFields: Record<string, string>;  // for response schema
  promptIntro: string;                  // e.g. "You are a world-class TV expert."
  rulesExtra?: string;                  // product-specific rules paragraph
  searchKeyword: string;                // e.g. "best 4K TV"
  budgetUsd?: { min: number; max: number; step: number; default: number };

  // quiz
  questions: (locale: any) => Question[];

  // optional sections
  topPicks?: ProductTypeConfig['topPicks'];
  faqs?: ProductTypeConfig['faqs'];
  navItems?: ProductTypeConfig['navItems'];

  // optional overrides
  buildPrompt?: ProductTypeConfig['buildPrompt'];
  sanitize?: ProductTypeConfig['sanitize'];
  fallback?: ProductTypeConfig['fallback'];
}

function niceStep(value: number, rate: number): number {
  if (rate >= 20) {
    if (value >= 8000) return Math.round(value / 5000) * 5000;
    if (value >= 1500) return Math.round(value / 1000) * 1000;
    return Math.max(100, Math.round(value / 100) * 100);
  }
  if (value >= 100) return Math.round(value / 50) * 50;
  if (value >= 20) return Math.round(value / 10) * 10;
  return Math.max(1, Math.round(value));
}

function shortMoney(value: number, loc: any): string {
  const sym = loc.symbol || '';
  if (loc.code === 'IN') {
    if (value >= 100000) return `${sym}${Math.round(value / 100000)}L`;
    if (value >= 1000) return `${sym}${Math.round(value / 1000)}k`;
    return `${sym}${value}`;
  }
  if (value >= 1000) return `${sym}${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k`;
  return `${sym}${value}`;
}

function withBudget(loc: any, budgetUsd?: DefineProductOptions['budgetUsd']) {
  if (!budgetUsd) return loc;
  const rate = Number(loc.rate || 1);
  const step = Math.max(1, niceStep(budgetUsd.step * rate, rate));
  const round = (v: number) => Math.max(step, Math.round((v * rate) / step) * step);
  const min = round(budgetUsd.min);
  const max = round(budgetUsd.max);
  const budget = {
    min,
    max,
    step,
    default: Math.min(max, Math.max(min, round(budgetUsd.default))),
  };
  const span = max - min;
  const points = [min, min + span * 0.32, min + span * 0.62, min + span * 0.82]
    .map((v) => Math.round(v / step) * step);
  const tierNames = ['Essentials', 'Mid-range', 'Premium', 'Top tier'];
  const tiers = points.map((at, i) => ({
    at,
    name: tierNames[i],
    sub: i === 0 ? 'Solid basics' : i === 1 ? 'Best value zone' : i === 2 ? 'Better features' : 'No compromises',
  }));
  const tickPoints = [min, min + span * 0.25, min + span * 0.5, min + span * 0.75, max]
    .map((v) => Math.round(v / step) * step);

  return {
    ...loc,
    budget,
    tiers,
    ticks: tickPoints.map((v, i) => `${shortMoney(v, loc)}${i === tickPoints.length - 1 ? '+' : ''}`),
  };
}

export function defineProduct(opts: DefineProductOptions): ProductTypeConfig {
  const specKeys = Object.keys(opts.specFields);

  const defaultPrompt = (input: ProductInput): string => {
    const { answers, name, locale, searchContext } = input;
    const budget = answers['budget'] ?? null;
    const rate = parseFloat(String(locale.rate ?? 1));
    const budgetUSD = budget ? Math.round(budget / Math.max(rate, 0.01)) : null;
    const budgetStr = budget
      ? `${locale.currency} ${Number(budget).toLocaleString()}${budgetUSD ? ` (~USD $${budgetUSD.toLocaleString()})` : ''}`
      : 'Not specified';
    const budgetFloor = budget ? Math.round(budget * 0.70) : null;
    const budgetCeil  = budget ? Math.round(budget * 1.25) : null;
    const budgetRange = budget
      ? `${locale.currency} ${budgetFloor!.toLocaleString()} – ${locale.currency} ${budgetCeil!.toLocaleString()} (user target: ${locale.currency} ${Number(budget).toLocaleString()})`
      : 'near the stated budget';
    const brand = answers['brand'] ?? {};
    const toward = Object.keys(brand).filter((k) => brand[k] === 1);
    const away = Object.keys(brand).filter((k) => brand[k] === -1);
    const ctx = searchContext ? `\n## Live search context (use for current prices & ratings)\n${searchContext}\n` : '';

    const amazonTld = ({ IN: 'in', GB: 'co.uk', AU: 'com.au', EU: 'de', US: 'com', CA: 'ca' } as Record<string, string>)[locale.code] || 'com';

    return `${opts.promptIntro} Recommend exactly 3 ${opts.pluralLabel.toLowerCase()} for this user.

## User: ${name}
- Country: ${locale.country}
- Target budget: ${budgetStr}
${fmtAnswers(answers)}
- Preferred brands: ${toward.length ? toward.join(', ') : 'No preference'}
- Excluded brands: ${away.length ? away.join(', ') : 'None'}
${ctx}
## Rules
- RECENCY: Only recommend models launched in 2024 or 2025. No older generations. If a 2026 model is widely available, prefer it.
- BUDGET: Aim for the target budget. Acceptable range: ${budgetRange}. Do NOT recommend products significantly outside this range. Excluded brands must not appear.
- RANKING: #1 = best overall fit for this specific user's answers (not always the most expensive).
- PRICING: price_usd = current street price USD. price_local = price in ${locale.currency} (rate ≈ 1 USD = ${rate.toFixed(0)} ${locale.currency}). Use search context prices where available.
- amazon_url: https://www.amazon.${amazonTld}/s?k={url-encoded model name}.
- brand_url: official product page if known with certainty, else "".
- image_url: direct product image URL (.jpg/.png/.webp) from brand website or GSMArena. Must end in .jpg, .png, .jpeg, or .webp. If unknown, use "".
- match: #1 → 88–98, #2 → 78–90, #3 → 70–85.
- strengths: 3 user-relevant bullets — practical benefits, not spec recitation.
- tradeoffs: 2 honest limitations specific to this user's stated priorities.
- reasoning: 2 crisp sentences — why this exact model for this exact user.
- Specs must include all keys: ${specKeys.join(', ')}.${opts.rulesExtra ? '\n' + opts.rulesExtra : ''}`;
  };

  const GOOD_IMG_DOMAINS = ['fdn.gsmarena.com', 'cdn.mos.cms', 'images.samsung.com', 'www.apple.com', 'm.media-amazon.com', 'i01.appmifile.com', 'image.oneplus.net', 'oasis.opstatics.com'];
  const BAD_IMG_DOMAINS = ['googleusercontent.com', 'gstatic.com', 'wikimedia.org', 'fbcdn.net'];
  function isValidImg(url: string): boolean {
    if (!url || !url.startsWith('https://')) return false;
    if (BAD_IMG_DOMAINS.some(d => url.includes(d))) return false;
    if (!/\.(jpg|jpeg|png|webp)(\?|$)/i.test(url) && !GOOD_IMG_DOMAINS.some(d => url.includes(d))) return false;
    return true;
  }

  const defaultSanitize = (raw: any, idx: number): ProductRecommendation => {
    const img = String(raw.image_url ?? '');
    const cleanImg = isValidImg(img) ? img : '';
    const specs: Record<string, string> = {};
    for (const k of specKeys) specs[k] = String(raw.specs?.[k] ?? '');

    return {
      id: raw.id ?? `rec_${idx + 1}`,
      name: String(raw.name ?? ''),
      brand: String(raw.brand ?? '').toUpperCase(),
      price_usd: Number(raw.price_usd ?? 0),
      price_local: Number(raw.price_local ?? 0),
      currency: String(raw.currency ?? 'USD'),
      match: Math.min(99, Math.max(60, Number(raw.match ?? 85))),
      image_url: cleanImg,
      amazon_url: String(raw.amazon_url ?? ''),
      brand_url: String(raw.brand_url ?? ''),
      specs,
      strengths: (Array.isArray(raw.strengths) ? raw.strengths : []).slice(0, 3).map(String),
      tradeoffs: (Array.isArray(raw.tradeoffs) ? raw.tradeoffs : []).slice(0, 2).map(String),
      reasoning: String(raw.reasoning ?? ''),
    };
  };

  return {
    id: opts.id,
    label: opts.label,
    pluralLabel: opts.pluralLabel,
    icon: opts.icon,
    accentColor: opts.accentColor,
    category: opts.category,
    tagline: opts.tagline,
    heroSubtitle: opts.heroSubtitle,
    shortPitch: opts.shortPitch,
    ctaLabel: opts.ctaLabel ?? `Find my perfect ${opts.label.toLowerCase()}`,
    buildPrompt: opts.buildPrompt ?? defaultPrompt,
    responseSchema: buildRecommendationsSchema(opts.specFields),
    buildSearchQuery: (answers, locale) => {
      const budget = answers['budget'] ?? null;
      const rate = locale.rate ?? 1;
      if (!budget) return `${opts.searchKeyword} 2026`;
      const usd = Math.round(budget / Math.max(rate, 0.01));
      return `${opts.searchKeyword} 2026 under $${usd.toLocaleString()}`;
    },
    sanitize: opts.sanitize ?? defaultSanitize,
    fallback: opts.fallback,
    buildQuestions: (locale) => opts.questions(withBudget(locale, opts.budgetUsd)),
    topPicks: opts.topPicks,
    faqs: opts.faqs,
    navItems: opts.navItems,
  };
}
