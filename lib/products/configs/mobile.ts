import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, chipsMultiQuestion, cardsQuestion, ratingQuestion } from '../define';
import { ProductInput, ProductRecommendation } from '../types';

const BRANDS = [
  { v: 'apple', label: 'Apple' }, { v: 'samsung', label: 'Samsung' }, { v: 'google', label: 'Google' },
  { v: 'oneplus', label: 'OnePlus' }, { v: 'xiaomi', label: 'Xiaomi' }, { v: 'realme', label: 'Realme' },
  { v: 'poco', label: 'POCO' }, { v: 'vivo', label: 'Vivo' }, { v: 'oppo', label: 'OPPO' },
  { v: 'iqoo', label: 'iQOO' }, { v: 'nothing', label: 'Nothing' }, { v: 'motorola', label: 'Motorola' },
  { v: 'sony', label: 'Sony' }, { v: 'asus', label: 'Asus' }, { v: 'nokia', label: 'Nokia' },
];

function fallback(input: ProductInput): ProductRecommendation[] {
  const { answers, locale } = input;
  const { budget, os, size, camera = 3, priority = [], brand = {} } = answers;
  const budgetUSD = (budget || 800) / (locale.rate || 1);
  const catalog = [
    { id: 'a1', brand: 'APPLE',    slug: 'apple',    name: 'iPhone 16 Pro',    os: 'ios',     size: 'balanced', price: 1099, strengths: ['camera','perf','screen','design'], specs: { display: '6.3" OLED 120Hz', chip: 'A18 Pro', camera: 'Triple 48MP / 5× tele', battery: '27 hr video' } },
    { id: 'a2', brand: 'APPLE',    slug: 'apple',    name: 'iPhone 16',        os: 'ios',     size: 'balanced', price: 829,  strengths: ['camera','perf','design','value'], specs: { display: '6.1" OLED 60Hz', chip: 'A18', camera: 'Dual 48MP', battery: '22 hr video' } },
    { id: 's1', brand: 'SAMSUNG',  slug: 'samsung',  name: 'Galaxy S25 Ultra', os: 'android', size: 'large',    price: 1299, strengths: ['camera','screen','perf','battery'], specs: { display: '6.9" AMOLED 120Hz', chip: 'Snapdragon 8 Elite', camera: 'Quad 200MP / 10× tele', battery: '5000 mAh' } },
    { id: 's2', brand: 'SAMSUNG',  slug: 'samsung',  name: 'Galaxy S25',       os: 'android', size: 'balanced', price: 799,  strengths: ['screen','perf','design'], specs: { display: '6.2" AMOLED 120Hz', chip: 'Snapdragon 8 Elite', camera: 'Triple 50MP', battery: '4000 mAh' } },
    { id: 'g1', brand: 'GOOGLE',   slug: 'google',   name: 'Pixel 9 Pro',      os: 'android', size: 'balanced', price: 999,  strengths: ['camera','value','design'], specs: { display: '6.3" OLED 120Hz', chip: 'Tensor G4', camera: 'Triple 50MP / 5× tele', battery: '4700 mAh' } },
    { id: 'o1', brand: 'ONEPLUS',  slug: 'oneplus',  name: 'OnePlus 13',       os: 'android', size: 'large',    price: 899,  strengths: ['perf','battery','screen','value'], specs: { display: '6.8" LTPO 120Hz', chip: 'Snapdragon 8 Elite', camera: 'Triple 50MP', battery: '6000 mAh · 100W' } },
    { id: 'n1', brand: 'NOTHING',  slug: 'nothing',  name: 'Nothing Phone (3)',os: 'android', size: 'balanced', price: 599,  strengths: ['design','value'], specs: { display: '6.7" AMOLED 120Hz', chip: 'Snapdragon 8s Gen 3', camera: 'Triple 50MP', battery: '4700 mAh' } },
  ];
  const scored = catalog.map((p) => {
    let score = 60, rejected = false;
    if (os === 'ios' && p.os !== 'ios') rejected = true;
    if (os === 'android' && p.os !== 'android') rejected = true;
    if (brand[p.slug] === -1) rejected = true;
    const diff = p.price - budgetUSD;
    score += diff <= 0 ? (8 - Math.min(8, (-diff) / 80)) : -Math.min(30, diff / 25);
    if (size && p.size === size) score += 12;
    priority.forEach((pr: string) => { if (p.strengths.includes(pr)) score += 16; });
    if (p.strengths.includes('camera')) score += (camera - 3) * 3;
    if (brand[p.slug] === 1) score += 18;
    return { ...p, score, rejected };
  }).filter((p) => !p.rejected).sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map((p, i) => ({
    id: p.id, name: p.name, brand: p.brand, price_usd: p.price,
    price_local: Math.round(p.price * (locale.rate || 1)), currency: locale.currency,
    match: Math.min(98, 95 - (i * 7)),
    image_url: '', amazon_url: `https://www.amazon.com/s?k=${encodeURIComponent(p.name)}`, brand_url: '',
    specs: p.specs,
    strengths: p.strengths.slice(0, 3), tradeoffs: ['Compromises elsewhere.'],
    reasoning: `${i === 0 ? "The one we'd hand you" : 'Strong alternative'} — leads with ${p.strengths.slice(0, 2).join(' and ')}.`,
  }));
}

export const mobileConfig = defineProduct({
  id: 'mobile',
  label: 'Mobile',
  pluralLabel: 'Phones',
  icon: '◎',
  accentColor: '#7c3aed',
  category: 'mobile',
  tagline: 'Stop scrolling reviews.',
  heroSubtitle: 'Get the right mobile in 2 minutes.',
  shortPitch: 'iPhones, Galaxies, Pixels — matched to how you actually use a phone.',
  ctaLabel: 'Find my perfect phone',
  specFields: { display: '6.3" OLED 120Hz', chip: 'Snapdragon 8 Elite', camera: 'Triple 50MP / 5× tele', battery: '4700 mAh' },
  promptIntro: 'You are a world-class mobile phone advisor.',
  rulesExtra: '- Respect OS preference strictly (iOS / Android / either).',
  searchKeyword: 'best smartphone',
  fallback,
  questions: (loc) => [
    chipsMultiQuestion({
      id: 'uses', overline: '01 — Daily life',
      title: ['What does your phone ', ['actually', 'em'], ' do for you?'],
      sub: 'Pick everything that feels true. We weight your top use cases.',
      options: [
        { v: 'photos', label: 'Photos & video', glyph: '◉' }, { v: 'social', label: 'Social & messaging', glyph: '✦' },
        { v: 'games', label: 'Mobile games', glyph: '⬡' }, { v: 'work', label: 'Work & email', glyph: '⊕' },
        { v: 'stream', label: 'Streaming', glyph: '▲' }, { v: 'music', label: 'Music', glyph: '♪' },
        { v: 'navigate', label: 'Maps & travel', glyph: '⊞' }, { v: 'creator', label: 'Content creation', glyph: '⌘' },
      ],
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'os', overline: '03 — Allegiance',
      title: ['iOS, Android, or ', ['open', 'em'], ' to either?'],
      sub: 'Honest answer — your ecosystem matters more than spec sheets.',
      options: [
        { v: 'ios', title: 'iOS', sub: "I'm in the Apple ecosystem.", meta: 'APPLE' },
        { v: 'android', title: 'Android', sub: 'I like flexibility and choice.', meta: 'GOOGLE / SAMSUNG / ETC.' },
        { v: 'either', title: 'Either, honestly', sub: 'Show me the best, whichever side.', meta: 'OPEN' },
      ],
    }),
    cardsQuestion({
      id: 'size', overline: '04 — Screen size',
      title: ['How ', ['big', 'em'], ' should the screen be?'],
      sub: "Larger = more screen space. Smaller = easier to use one-handed.",
      options: [
        { v: 'compact', title: 'Compact', sub: 'One-hand friendly. ~6.1"', meta: 'UP TO 6.2"', visual: 'compact' },
        { v: 'balanced', title: 'Standard', sub: 'Most popular size. ~6.4–6.6"', meta: '6.3 – 6.7"', visual: 'balanced' },
        { v: 'large', title: 'Big screen', sub: 'Max display area. 6.8"+', meta: '6.8" AND UP', visual: 'large' },
      ],
    }),
    ratingQuestion({
      id: 'camera', overline: '05 — The lens',
      title: ['How much does the ', ['camera', 'em'], ' matter?'],
      sub: "Five means you'd give up battery for one more stop of light.",
    }),
    priorityQuestion({ options: [
      { v: 'battery', title: 'Battery', sub: 'Two-day stamina.', meta: 'ENDURANCE' },
      { v: 'camera', title: 'Camera', sub: "The shot you'll keep.", meta: 'IMAGE' },
      { v: 'perf', title: 'Performance', sub: 'Games, multitasking.', meta: 'POWER' },
      { v: 'screen', title: 'Display', sub: 'Color, brightness.', meta: 'VISUAL' },
      { v: 'design', title: 'Design', sub: 'Feel, look, age.', meta: 'CRAFT' },
      { v: 'value', title: 'Value', sub: 'Most phone per dollar.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: {
    IN: [
      { initial: 'R', color: '#ff6900', name: 'Redmi Note 13 5G', tag: 'Best Budget', why: 'AMOLED + 5G for under ₹18k', price: '₹17,999' },
      { initial: 'N', color: '#1a1a1a', name: 'Nothing Phone (2a)', tag: 'Best Mid-range', why: 'Glyph + clean OS + solid camera', price: '₹25,999' },
      { initial: 'O', color: '#cc0000', name: 'OnePlus 12R', tag: 'Best Performance', why: 'Snapdragon 8 Gen 2 + 100W charging', price: '₹39,999' },
      { initial: 'P', color: '#1a73e8', name: 'Pixel 9 Pro', tag: 'Best Camera', why: "Google's AI camera magic at its peak", price: '₹99,999' },
    ],
    default: [
      { initial: 'S', color: '#1428a0', name: 'Galaxy S25', tag: 'Best Android', why: 'Snapdragon 8 Elite in a svelte body', price: '$799' },
      { initial: 'G', color: '#1a73e8', name: 'Pixel 9', tag: 'Best Camera Value', why: 'Google AI smarts without flagship price', price: '$699' },
      { initial: 'O', color: '#cc0000', name: 'OnePlus 13', tag: 'Best Battery', why: '6000 mAh + 100W = never low', price: '$899' },
      { initial: 'A', color: '#1d1d1f', name: 'iPhone 16 Pro', tag: 'Best iPhone', why: 'A18 Pro chip + Camera Control button', price: '$999' },
    ],
  },
  faqs: {
    IN: [
      { q: 'Best mobile under ₹15,000 in India 2026?', a: 'Top contenders include the Redmi Note 13, Realme 12, and Samsung Galaxy M34.' },
      { q: 'Best smartphone under ₹30,000 in 2026?', a: 'OnePlus Nord CE series, Samsung Galaxy A series, Nothing Phone, and Xiaomi all compete here.' },
      { q: 'Should I buy iPhone or Android in India?', a: 'iPhone if you live in Apple ecosystem. Android for better value and choice.' },
    ],
    default: [
      { q: 'How does WhatToBuy pick the right phone?', a: 'We weigh your answers across 7 questions and score thousands of phones in real time.' },
      { q: 'Is this personalised or just a top-10 list?', a: 'Fully personalised. Two people with identical budgets but different priorities get different picks.' },
      { q: 'How current is the phone data?', a: 'Daily content refresh via live search. Recommendations reflect current models and pricing.' },
    ],
  },
  navItems: [
    { label: 'Find your phone',  icon: '◎', active: true },
    { label: 'Compare phones',   icon: '⊟' },
    { label: 'Browse by brand',  icon: '◈' },
    { label: 'Best of 2026',     icon: '★' },
    { label: 'Price tracker',    icon: '◇' },
  ],
});
