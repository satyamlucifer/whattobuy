export interface LocaleTier {
  at: number;
  name: string;
  sub: string;
}

export interface Locale {
  code: string;
  country: string;
  currency: string;
  symbol: string;
  flag: string;
  budget: { min: number; max: number; step: number; default: number };
  tiers: LocaleTier[];
  ticks: string[];
  rate: number;
  decimals: number;
}

export const LOCALES: Record<string, Locale> = {
  US: {
    code: 'US', country: 'United States', currency: 'USD', symbol: '$', flag: '🇺🇸',
    budget: { min: 200, max: 1800, step: 50, default: 800 },
    tiers: [
      { at: 0, name: 'Essentials', sub: 'Solid daily driver' },
      { at: 450, name: 'Mid-range', sub: 'Most pick this tier' },
      { at: 900, name: 'Premium', sub: 'Top-end specs' },
      { at: 1300, name: 'Flagship', sub: 'No compromises' },
    ],
    ticks: ['200', '600', '1,000', '1,400', '1,800+'],
    rate: 1,
    decimals: 0,
  },
  IN: {
    code: 'IN', country: 'India', currency: 'INR', symbol: '₹', flag: '🇮🇳',
    budget: { min: 12000, max: 200000, step: 1000, default: 45000 },
    tiers: [
      { at: 0, name: 'Budget', sub: 'Reliable daily driver' },
      { at: 25000, name: 'Mid-range', sub: 'Most pick this tier' },
      { at: 60000, name: 'Premium', sub: 'Flagship-grade specs' },
      { at: 120000, name: 'Flagship', sub: 'No compromises' },
    ],
    ticks: ['12k', '59k', '1.1L', '1.5L', '2L+'],
    rate: 83,
    decimals: 0,
  },
  GB: {
    code: 'GB', country: 'United Kingdom', currency: 'GBP', symbol: '£', flag: '🇬🇧',
    budget: { min: 150, max: 1500, step: 50, default: 700 },
    tiers: [
      { at: 0, name: 'Essentials', sub: 'Solid daily driver' },
      { at: 350, name: 'Mid-range', sub: 'Most pick this tier' },
      { at: 700, name: 'Premium', sub: 'Top-end specs' },
      { at: 1100, name: 'Flagship', sub: 'No compromises' },
    ],
    ticks: ['£150', '£500', '£800', '£1.1k', '£1.5k+'],
    rate: 0.78,
    decimals: 0,
  },
  EU: {
    code: 'EU', country: 'Europe', currency: 'EUR', symbol: '€', flag: '🇪🇺',
    budget: { min: 200, max: 1700, step: 50, default: 750 },
    tiers: [
      { at: 0, name: 'Essentials', sub: 'Solid daily driver' },
      { at: 400, name: 'Mid-range', sub: 'Most pick this tier' },
      { at: 850, name: 'Premium', sub: 'Top-end specs' },
      { at: 1200, name: 'Flagship', sub: 'No compromises' },
    ],
    ticks: ['€200', '€600', '€1k', '€1.3k', '€1.7k+'],
    rate: 0.92,
    decimals: 0,
  },
  AU: {
    code: 'AU', country: 'Australia', currency: 'AUD', symbol: 'A$', flag: '🇦🇺',
    budget: { min: 300, max: 2500, step: 50, default: 1200 },
    tiers: [
      { at: 0, name: 'Essentials', sub: 'Solid daily driver' },
      { at: 600, name: 'Mid-range', sub: 'Most pick this tier' },
      { at: 1200, name: 'Premium', sub: 'Top-end specs' },
      { at: 1800, name: 'Flagship', sub: 'No compromises' },
    ],
    ticks: ['A$300', 'A$800', 'A$1.4k', 'A$2k', 'A$2.5k+'],
    rate: 1.52,
    decimals: 0,
  },
};

export function detectLocale(): string {
  try {
    const u = new URLSearchParams(location.search).get('locale');
    if (u && LOCALES[u.toUpperCase()]) return u.toUpperCase();
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (/Kolkata|Calcutta|Delhi|Mumbai|Asia\/Colombo|Karachi|Dhaka/i.test(tz)) return 'IN';
    if (/London|Belfast|Edinburgh/i.test(tz)) return 'GB';
    if (/Sydney|Melbourne|Brisbane|Perth|Adelaide|Hobart|Auckland/i.test(tz)) return 'AU';
    if (/Europe\//i.test(tz)) return 'EU';
    if (/America\/|US\//i.test(tz)) return 'US';
    const lang = (navigator.language || '').toLowerCase();
    if (lang.endsWith('-in') || lang === 'hi') return 'IN';
    if (lang.endsWith('-gb')) return 'GB';
    if (lang.endsWith('-au')) return 'AU';
    if (/^(de|fr|es|it|nl|pt|sv|da|fi|pl)/i.test(lang)) return 'EU';
  } catch (e) { /* */ }
  return 'IN';
}

export function formatMoney(usd: number, loc: Locale): string {
  const v = usd * loc.rate;
  if (loc.code === 'IN') {
    const s = Math.round(v).toString();
    if (s.length <= 3) return loc.symbol + s;
    const last3 = s.slice(-3);
    const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    return loc.symbol + rest + ',' + last3;
  }
  return loc.symbol + Math.round(v).toLocaleString();
}
