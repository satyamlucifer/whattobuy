import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'lg', label: 'LG' }, { v: 'samsung', label: 'Samsung' }, { v: 'bosch', label: 'Bosch' },
  { v: 'whirlpool', label: 'Whirlpool' }, { v: 'ifb', label: 'IFB' }, { v: 'panasonic', label: 'Panasonic' },
  { v: 'haier', label: 'Haier' }, { v: 'godrej', label: 'Godrej' }, { v: 'miele', label: 'Miele' },
  { v: 'siemens', label: 'Siemens' },
];

export const washingMachineConfig = defineProduct({
  id: 'washing-machine',
  label: 'Washing Machine',
  pluralLabel: 'Washing machines',
  icon: '◑',
  accentColor: '#06b6d4',
  category: 'home',
  tagline: 'Better washes, less effort.',
  heroSubtitle: 'Find the right washing machine in 2 minutes.',
  shortPitch: 'Front, top, fully-automatic — matched to family and laundry load.',
  specFields: { capacity: 'kg', type: 'front-load / top-load / semi-auto', energy: 'star rating', features: 'inverter / steam / Wi-Fi / dryer', spin: 'spin RPM' },
  promptIntro: 'You are a home appliance expert.',
  searchKeyword: 'best washing machine',
  budgetUsd: { min: 250, max: 1800, step: 50, default: 600 },
  questions: (loc) => [
    cardsQuestion({
      id: 'load', overline: '01 — Weekly load',
      title: ['How much ', ['laundry', 'em'], ' weekly?'],
      sub: 'Drives capacity (kg).',
      options: [
        { v: 'small',  title: '1–2 people',  sub: '6–7 kg.', meta: 'SMALL' },
        { v: 'mid',    title: '3–4 people',  sub: '7–9 kg.', meta: 'MID' },
        { v: 'large',  title: '5+ people',   sub: '9–12 kg.', meta: 'LARGE' },
      ],
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'type', overline: '03 — Type',
      title: ['Front-load, top-load, or ', ['semi', 'em'], '?'],
      sub: 'Front-load saves water; top-load is faster.',
      options: [
        { v: 'front',  title: 'Front-load',     sub: 'Best wash, water-saver.', meta: 'FRONT' },
        { v: 'top',    title: 'Top-load (auto)',sub: 'Faster, cheaper.', meta: 'TOP' },
        { v: 'semi',   title: 'Semi-auto',      sub: 'Cheapest, manual.', meta: 'SEMI' },
      ],
    }),
    cardsQuestion({
      id: 'space', overline: '04 — Installation space',
      title: ['How much ', ['room', 'em'], ' do you have?'],
      sub: 'Front-load needs ventilation; semi-auto needs water nearby.',
      options: [
        { v: 'flexible', title: 'Flexible',  sub: 'Dedicated laundry area.', meta: 'OPEN' },
        { v: 'tight',    title: 'Tight',     sub: 'Bathroom or balcony.', meta: 'COMPACT' },
      ], cols: 2,
    }),
    priorityQuestion({ options: [
      { v: 'wash',     title: 'Wash quality', sub: 'Cleanliness, fabric care.', meta: 'WASH' },
      { v: 'energy',   title: 'Energy + water', sub: 'Lower bills.', meta: 'EFFICIENT' },
      { v: 'speed',    title: 'Cycle speed',  sub: 'Quick wash.', meta: 'FAST' },
      { v: 'noise',    title: 'Quiet',        sub: 'Run at night.', meta: 'QUIET' },
      { v: 'smart',    title: 'Smart',        sub: 'Wi-Fi, app control.', meta: 'SMART' },
      { v: 'value',    title: 'Value',        sub: 'Most washer per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'L', color: '#a50034', name: 'LG TurboWash360', tag: 'Front-load' },
    { initial: 'S', color: '#1428a0', name: 'Samsung Bespoke AI', tag: 'Smart' },
    { initial: 'B', color: '#000000', name: 'Bosch Series 8', tag: 'Quiet' },
    { initial: 'I', color: '#dc2626', name: 'IFB Senator Smart Touch', tag: 'India favourite' },
  ]},
  faqs: { default: [
    { q: 'Front-load or top-load?', a: 'Front-load wins on water/energy savings and fabric care. Top-load is faster and cheaper.' },
    { q: 'Inverter motor — worth it?', a: 'Yes. Quieter, more efficient, fewer breakdowns. Standard above mid-range.' },
  ]},
  navItems: [
    { label: 'Find your washer', icon: '◑', active: true },
    { label: 'Front-load', icon: '◊' }, { label: 'Browse by brand', icon: '◈' },
  ],
});
