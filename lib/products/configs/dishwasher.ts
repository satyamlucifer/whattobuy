import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'bosch', label: 'Bosch' }, { v: 'lg', label: 'LG' }, { v: 'samsung', label: 'Samsung' },
  { v: 'ifb', label: 'IFB' }, { v: 'whirlpool', label: 'Whirlpool' }, { v: 'siemens', label: 'Siemens' },
  { v: 'miele', label: 'Miele' }, { v: 'kaff', label: 'Kaff' }, { v: 'voltas', label: 'Voltas Beko' },
];

export const dishwasherConfig = defineProduct({
  id: 'dishwasher',
  label: 'Dishwasher',
  pluralLabel: 'Dishwashers',
  icon: '◫',
  accentColor: '#22d3ee',
  category: 'kitchen',
  tagline: 'No more dish duty.',
  heroSubtitle: 'Find the right dishwasher in 2 minutes.',
  shortPitch: 'Built-in or freestanding — matched to your kitchen and load size.',
  specFields: { capacity: 'place settings', type: 'built-in / freestanding / countertop', energy: 'energy + water rating', features: 'inverter / steam / Wi-Fi', noise: 'dB rating' },
  promptIntro: 'You are a kitchen appliance expert.',
  searchKeyword: 'best dishwasher',
  budgetUsd: { min: 300, max: 2200, step: 50, default: 750 },
  questions: (loc) => [
    cardsQuestion({
      id: 'family', overline: '01 — Family size',
      title: ['How many ', ['people', 'em'], ' eat at home?'],
      sub: 'Drives place-setting capacity.',
      options: [
        { v: '2',  title: '1–2 people',  sub: '8 place settings.', meta: 'COMPACT' },
        { v: '4',  title: '3–4 people',  sub: '12–13 settings.', meta: 'MID' },
        { v: '6',  title: '5+ people',   sub: '14–15 settings.', meta: 'LARGE' },
      ],
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'install', overline: '03 — Installation',
      title: ['Where will it ', ['live', 'em'], '?'],
      sub: 'Built-in matches cabinetry; freestanding is portable.',
      options: [
        { v: 'builtin',     title: 'Built-in',     sub: 'Integrated cabinetry.', meta: 'BUILT-IN' },
        { v: 'freestanding',title: 'Freestanding', sub: 'Stands alone.', meta: 'STANDALONE' },
        { v: 'countertop',  title: 'Countertop',   sub: 'Tiny kitchens.', meta: 'COMPACT' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'cleaning', title: 'Cleaning power',sub: 'Tough on grease.', meta: 'CLEAN' },
      { v: 'noise',    title: 'Quiet',         sub: 'Run while sleeping.', meta: 'QUIET' },
      { v: 'energy',   title: 'Energy + water',sub: 'Low bills.', meta: 'EFFICIENT' },
      { v: 'speed',    title: 'Quick cycle',   sub: '30-min wash.', meta: 'FAST' },
      { v: 'features', title: 'Features',     sub: 'Steam, sanitize.', meta: 'FEATURES' },
      { v: 'value',    title: 'Value',         sub: 'Most washer per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'B', color: '#000000', name: 'Bosch 800 Series', tag: 'Quietest' },
    { initial: 'L', color: '#a50034', name: 'LG QuadWash', tag: 'Smart' },
    { initial: 'I', color: '#dc2626', name: 'IFB Neptune SX1', tag: 'India favourite' },
    { initial: 'M', color: '#16a34a', name: 'Miele G 7000', tag: 'Premium' },
  ]},
  faqs: { default: [
    { q: 'Does a dishwasher save water?', a: 'Yes. Modern dishwashers use less water than hand-washing a full sink.' },
    { q: 'Indian dishes — wash safely?', a: 'Yes. Pre-rinse heavy oil and turmeric residue; use a high-temp or intensive cycle.' },
  ]},
  navItems: [
    { label: 'Find your dishwasher', icon: '◫', active: true },
    { label: 'Browse by brand', icon: '◈' },
  ],
});
