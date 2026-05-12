import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'lg', label: 'LG' }, { v: 'samsung', label: 'Samsung' }, { v: 'ifb', label: 'IFB' },
  { v: 'panasonic', label: 'Panasonic' }, { v: 'whirlpool', label: 'Whirlpool' }, { v: 'godrej', label: 'Godrej' },
  { v: 'bosch', label: 'Bosch' }, { v: 'haier', label: 'Haier' }, { v: 'morphy', label: 'Morphy Richards' },
];

export const microwaveConfig = defineProduct({
  id: 'microwave',
  label: 'Microwave',
  pluralLabel: 'Microwaves',
  icon: '◳',
  accentColor: '#fb923c',
  category: 'kitchen',
  tagline: 'Reheat, grill, bake.',
  heroSubtitle: 'Find the right microwave in 2 minutes.',
  shortPitch: 'Solo, grill, convection — matched to family and cooking style.',
  specFields: { capacity: 'litres', type: 'solo / grill / convection', power: 'wattage', features: 'auto-cook menus / inverter / steam', size: 'external dimensions' },
  promptIntro: 'You are a kitchen appliance expert.',
  searchKeyword: 'best microwave oven',
  budgetUsd: { min: 70, max: 700, step: 25, default: 180 },
  questions: (loc) => [
    cardsQuestion({
      id: 'household', overline: '01 — Household',
      title: ['How many ', ['people', 'em'], '?'],
      sub: 'Drives capacity (litres).',
      options: [
        { v: '1', title: '1–2 people',  sub: '20–23L.', meta: 'COMPACT' },
        { v: '3', title: '3–4 people',  sub: '25–30L.', meta: 'MID' },
        { v: '5', title: '5+ people',   sub: '30L+.', meta: 'LARGE' },
      ],
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'type', overline: '03 — Cooking style',
      title: ['What will you ', ['cook', 'em'], '?'],
      sub: 'Solo for reheating, convection for baking.',
      options: [
        { v: 'solo',       title: 'Solo',        sub: 'Reheat, defrost only.', meta: 'BASIC' },
        { v: 'grill',      title: 'Grill',       sub: 'Plus grilling.', meta: 'GRILL' },
        { v: 'convection', title: 'Convection',  sub: 'Bakes, roasts too.', meta: 'CONVECTION' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'cooking',  title: 'Cooking range',  sub: 'Bake, grill, steam.', meta: 'VERSATILE' },
      { v: 'speed',    title: 'Speed',          sub: 'Fast reheating.', meta: 'FAST' },
      { v: 'easy',     title: 'Easy controls',  sub: 'Simple panel.', meta: 'EASY' },
      { v: 'design',   title: 'Design',         sub: 'Counter-friendly look.', meta: 'STYLE' },
      { v: 'smart',    title: 'Smart features', sub: 'Auto menus, app.', meta: 'SMART' },
      { v: 'value',    title: 'Value',          sub: 'Most microwave per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'L', color: '#a50034', name: 'LG NeoChef 32L Convection', tag: 'Convection' },
    { initial: 'I', color: '#dc2626', name: 'IFB 30L Convection', tag: 'India favourite' },
    { initial: 'P', color: '#1428a0', name: 'Panasonic Inverter 27L', tag: 'Inverter' },
    { initial: 'S', color: '#1d4ed8', name: 'Samsung Smart Oven 32L', tag: 'Smart' },
  ]},
  faqs: { default: [
    { q: 'Solo vs convection?', a: 'Solo reheats and defrosts. Convection adds baking and grilling — replaces an OTG for many homes.' },
    { q: 'How many litres for a small family?', a: '25–28L is the sweet spot for 3–4 people; allows full plates and most baking dishes.' },
  ]},
  navItems: [
    { label: 'Find your microwave', icon: '◳', active: true },
    { label: 'Convection guide', icon: '◊' }, { label: 'Browse by brand', icon: '◈' },
  ],
});
