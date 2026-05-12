import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'samsung', label: 'Samsung' }, { v: 'lg', label: 'LG' }, { v: 'whirlpool', label: 'Whirlpool' },
  { v: 'haier', label: 'Haier' }, { v: 'godrej', label: 'Godrej' }, { v: 'bosch', label: 'Bosch' },
  { v: 'panasonic', label: 'Panasonic' }, { v: 'voltas', label: 'Voltas' }, { v: 'ge', label: 'GE' },
  { v: 'liebherr', label: 'Liebherr' },
];

export const refrigeratorConfig = defineProduct({
  id: 'refrigerator',
  label: 'Refrigerator',
  pluralLabel: 'Refrigerators',
  icon: '◰',
  accentColor: '#0284c7',
  category: 'kitchen',
  tagline: 'Built to last 10+ years.',
  heroSubtitle: 'Find the right refrigerator in 2 minutes.',
  shortPitch: 'Single, double-door, side-by-side — matched to family size and kitchen.',
  specFields: { capacity: 'litres', type: 'single / double / side-by-side / french door', energy: 'star rating', features: 'inverter / frost-free / smart / Wi-Fi', dimensions: 'H × W × D' },
  promptIntro: 'You are a home appliance expert.',
  rulesExtra: '- Rough sizing: 150L per person + 100L baseline. Recommend energy-efficient models.',
  searchKeyword: 'best refrigerator',
  budgetUsd: { min: 300, max: 4500, step: 100, default: 1100 },
  questions: (loc) => [
    cardsQuestion({
      id: 'household', overline: '01 — Household size',
      title: ['How many ', ['people', 'em'], ' in your home?'],
      sub: 'Drives capacity needed (litres).',
      options: [
        { v: '1', title: '1–2 people',  sub: '~200–250L.', meta: 'COMPACT' },
        { v: '3', title: '3–4 people',  sub: '~300–400L.', meta: 'MID' },
        { v: '5', title: '5+ people',   sub: '500L+.', meta: 'LARGE' },
      ],
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'type', overline: '03 — Door layout',
      title: ['Which ', ['door style', 'em'], '?'],
      sub: 'Cooks differently with different access patterns.',
      options: [
        { v: 'single', title: 'Single door',    sub: 'Compact, fridge-only on top.', meta: 'SINGLE' },
        { v: 'double', title: 'Double door',    sub: 'Top freezer / bottom fridge.', meta: 'DOUBLE' },
        { v: 'sbs',    title: 'Side-by-side',   sub: 'Wide, separate columns.', meta: 'SBS' },
        { v: 'french', title: 'French door',    sub: 'Premium, lots of fridge space.', meta: 'FRENCH' },
      ], cols: 2,
    }),
    cardsQuestion({
      id: 'energy', overline: '04 — Energy priority',
      title: ['How important is ', ['energy efficiency', 'em'], '?'],
      sub: 'Higher star rating = lower bills, higher upfront cost.',
      options: [
        { v: 'high',   title: 'Top priority',   sub: '5-star, save on power.', meta: '5★' },
        { v: 'mid',    title: 'Important',      sub: '4-star.', meta: '4★' },
        { v: 'low',    title: 'Lower priority', sub: 'Standard.', meta: '3★' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'capacity',  title: 'Capacity',      sub: 'Big shelves & freezer.', meta: 'SPACE' },
      { v: 'energy',    title: 'Energy efficiency', sub: 'Low electricity bill.', meta: 'EFFICIENT' },
      { v: 'cooling',   title: 'Cooling tech',  sub: 'Inverter, even cooling.', meta: 'COOLING' },
      { v: 'design',    title: 'Design',        sub: 'Stylish, fingerprint-free.', meta: 'STYLE' },
      { v: 'smart',     title: 'Smart features',sub: 'Wi-Fi, screens, recipes.', meta: 'SMART' },
      { v: 'value',     title: 'Value',         sub: 'Most fridge per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'L', color: '#a50034', name: 'LG InstaView 27 cu ft', tag: 'Premium' },
    { initial: 'S', color: '#1428a0', name: 'Samsung Bespoke 4-Door', tag: 'Customisable' },
    { initial: 'W', color: '#dc2626', name: 'Whirlpool 25 cu ft FD', tag: 'Family' },
    { initial: 'B', color: '#000000', name: 'Bosch 800 Series', tag: 'Quiet' },
  ]},
  faqs: { default: [
    { q: 'Inverter compressor — worth it?', a: 'Yes. Quieter, more energy-efficient, longer-lasting. Now standard on mid-range and up.' },
    { q: 'How many litres for a family of 4?', a: 'Roughly 400–500 litres comfortably accommodates a family of four.' },
  ]},
  navItems: [
    { label: 'Find your fridge', icon: '◰', active: true },
    { label: 'Double-door', icon: '◊' }, { label: 'French door', icon: '⌘' },
    { label: 'Browse by brand', icon: '◈' },
  ],
});
