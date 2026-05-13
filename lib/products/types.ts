import { ResponseSchema } from '@google/generative-ai';
import { Question } from '../questions';

export interface LocaleLite {
  code: string;
  currency: string;
  country: string;
  rate: number;
}

export interface ProductInput {
  answers: Record<string, any>;
  name: string;
  locale: LocaleLite;
  searchContext?: string;
}

export interface ProductRecommendation {
  id: string;
  name: string;
  brand: string;
  price_usd: number;
  price_local: number;
  currency: string;
  match: number;
  image_url: string;
  amazon_url: string;
  brand_url: string;
  specs: Record<string, string>;
  strengths: string[];
  tradeoffs: string[];
  reasoning: string;
}

export interface EditorPick {
  initial: string;
  color: string;
  name: string;
  tag?: string;      // badge label e.g. "Best Value", "Flagship"
  why?: string;      // one-line editorial note e.g. "Unbeatable camera for the price"
  price?: string;    // display price e.g. "$799" or "₹45,000"
}

export interface FAQ {
  q: string;
  a: string;
}

export interface NavItem {
  label: string;
  icon: string;
  active?: boolean;
}

export interface TopPicks2026 {
  // per locale code (US, IN, ...). 'default' is the fallback.
  [localeCode: string]: EditorPick[];
}

export interface ProductFAQs {
  [localeCode: string]: FAQ[];
}

export interface ProductTypeConfig {
  // identity & presentation
  id: string;                  // url segment, e.g. 'mobile'
  label: string;               // singular, e.g. 'Mobile'
  pluralLabel: string;         // 'Phones'
  icon: string;                // single-glyph icon for product cards
  accentColor: string;         // hex for product card border/glow
  category: ProductCategory;   // for grouping on homepage

  // marketing copy
  tagline: string;             // hero h1 part 1 - "Stop scrolling reviews."
  heroSubtitle: string;        // hero h1 part 2 - "Get the right phone in 2 minutes."
  shortPitch: string;          // single line for product cards on home
  ctaLabel: string;            // "Find my perfect phone"

  // AI
  buildPrompt(input: ProductInput): string;
  responseSchema: ResponseSchema;
  buildSearchQuery(answers: Record<string, any>, locale: LocaleLite): string | null;
  sanitize?(raw: any, idx: number): ProductRecommendation;
  fallback?(input: ProductInput): ProductRecommendation[];

  // quiz
  buildQuestions(locale: any): Question[];

  // home sections
  topPicks?: TopPicks2026;
  faqs?: ProductFAQs;
  navItems?: NavItem[];
}

export type ProductCategory =
  | 'mobile'
  | 'computing'
  | 'audio'
  | 'tv'
  | 'wearable'
  | 'imaging'
  | 'kitchen'
  | 'home'
  | 'climate'
  | 'cleaning'
  | 'network'
  | 'office';

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  mobile:    'Mobile & Tablets',
  computing: 'Computing',
  audio:     'Audio',
  tv:        'TV & Display',
  wearable:  'Wearables',
  imaging:   'Cameras',
  kitchen:   'Kitchen',
  home:      'Home Appliances',
  climate:   'Climate',
  cleaning:  'Cleaning',
  network:   'Networking',
  office:    'Office',
};
