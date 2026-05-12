import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'dyson', label: 'Dyson' }, { v: 'philips', label: 'Philips' }, { v: 'xiaomi', label: 'Xiaomi' },
  { v: 'sharp', label: 'Sharp' }, { v: 'mi', label: 'Mi' }, { v: 'honeywell', label: 'Honeywell' },
  { v: 'lg', label: 'LG' }, { v: 'samsung', label: 'Samsung' }, { v: 'blueair', label: 'BlueAir' },
];

export const airPurifierConfig = defineProduct({
  id: 'air-purifier',
  label: 'Air Purifier',
  pluralLabel: 'Air purifiers',
  icon: '◷',
  accentColor: '#84cc16',
  category: 'climate',
  tagline: 'Breathe cleaner air.',
  heroSubtitle: 'Find the right air purifier in 2 minutes.',
  shortPitch: 'HEPA, allergens, smoke — matched to room size and pollution level.',
  specFields: { cadr: 'CADR (m³/h)', coverage: 'room size m² / sq ft', filters: 'HEPA / carbon / UV / ionizer', noise: 'dB rating', features: 'auto / app / sensor' },
  promptIntro: 'You are an air quality expert.',
  rulesExtra: '- Recommend CADR appropriate for the room — at least 5x room volume per hour.',
  searchKeyword: 'best air purifier',
  budgetUsd: { min: 80, max: 1200, step: 25, default: 300 },
  questions: (loc) => [
    cardsQuestion({
      id: 'room', overline: '01 — Room size',
      title: ['How ', ['big', 'em'], ' is the room?'],
      sub: 'Drives CADR (clean air delivery rate).',
      options: [
        { v: 'small',  title: 'Up to 200 sq ft', sub: 'Bedroom.', meta: 'SMALL' },
        { v: 'mid',    title: '200–400 sq ft',   sub: 'Living room.', meta: 'MEDIUM' },
        { v: 'large',  title: '400+ sq ft',      sub: 'Open-plan.', meta: 'LARGE' },
      ],
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'concern', overline: '03 — Primary concern',
      title: ['What\'s the ', ['main concern', 'em'], '?'],
      sub: 'Filter type depends on pollutant.',
      options: [
        { v: 'dust',     title: 'Dust & PM2.5', sub: 'HEPA H13.', meta: 'PM2.5' },
        { v: 'allergy',  title: 'Allergies',    sub: 'Pollen, dander.', meta: 'ALLERGY' },
        { v: 'smoke',    title: 'Smoke / VOCs', sub: 'Carbon filter.', meta: 'VOC' },
        { v: 'pets',     title: 'Pets',         sub: 'Hair + odour.', meta: 'PETS' },
        { v: 'baby',     title: 'Baby room',    sub: 'Quiet, safe.', meta: 'BABY' },
      ], cols: 3,
    }),
    priorityQuestion({ options: [
      { v: 'cadr',    title: 'CADR / coverage', sub: 'Big rooms covered fast.', meta: 'POWER' },
      { v: 'filter',  title: 'Filter quality',  sub: 'True HEPA H13, carbon.', meta: 'FILTERS' },
      { v: 'quiet',   title: 'Quiet',           sub: 'Sleep-friendly.', meta: 'QUIET' },
      { v: 'smart',   title: 'Smart sensor',    sub: 'Auto mode, app.', meta: 'SMART' },
      { v: 'design',  title: 'Design',          sub: 'Looks good in the room.', meta: 'STYLE' },
      { v: 'value',   title: 'Value',           sub: 'Cheap replacements.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'D', color: '#000000', name: 'Dyson Purifier Big+Quiet', tag: 'Premium' },
    { initial: 'P', color: '#0066cc', name: 'Philips AC3033', tag: 'Allrounder' },
    { initial: 'X', color: '#ff6900', name: 'Xiaomi Smart Air Purifier 4', tag: 'Value' },
    { initial: 'B', color: '#22c55e', name: 'BlueAir 411 Auto', tag: 'Compact' },
  ]},
  faqs: { default: [
    { q: 'True HEPA — does it matter?', a: 'Yes. "HEPA-type" is not the same. Look for H13 / H14 certified for PM2.5 capture.' },
    { q: 'Filter replacement cost?', a: 'Budget $40–$150/year on filters. Cheap units can have expensive proprietary filters — check.' },
  ]},
  navItems: [
    { label: 'Find your purifier', icon: '◷', active: true },
    { label: 'For allergies', icon: '◊' }, { label: 'Browse by brand', icon: '◈' },
  ],
});
