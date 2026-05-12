import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'daikin', label: 'Daikin' }, { v: 'mitsubishi', label: 'Mitsubishi' }, { v: 'lg', label: 'LG' },
  { v: 'voltas', label: 'Voltas' }, { v: 'panasonic', label: 'Panasonic' }, { v: 'samsung', label: 'Samsung' },
  { v: 'whirlpool', label: 'Whirlpool' }, { v: 'hitachi', label: 'Hitachi' }, { v: 'bluestar', label: 'Blue Star' },
  { v: 'godrej', label: 'Godrej' },
];

export const acConfig = defineProduct({
  id: 'air-conditioner',
  label: 'Air Conditioner',
  pluralLabel: 'Air conditioners',
  icon: '❄',
  accentColor: '#38bdf8',
  category: 'climate',
  tagline: 'Cool every summer night.',
  heroSubtitle: 'Find the right AC in 2 minutes.',
  shortPitch: 'Split, window, inverter — matched to room size and energy bill.',
  specFields: { capacity: 'tons (1 / 1.5 / 2)', type: 'split / window / cassette / portable', energy: 'ISEER star rating', features: 'inverter / Wi-Fi / dust filter / heating', noise: 'indoor noise (dB)' },
  promptIntro: 'You are an HVAC expert.',
  rulesExtra: '- Sizing: 0.05 ton per sq ft baseline. Top floor / sunny rooms need 20% more.',
  searchKeyword: 'best air conditioner',
  budgetUsd: { min: 250, max: 2500, step: 50, default: 650 },
  questions: (loc) => [
    cardsQuestion({
      id: 'room_size', overline: '01 — Room size',
      title: ['How ', ['big', 'em'], ' is the room?'],
      sub: 'Drives tonnage.',
      options: [
        { v: 'small',  title: 'Up to 120 sq ft', sub: '1 ton.', meta: '1 TON' },
        { v: 'mid',    title: '120–180 sq ft',   sub: '1.5 ton.', meta: '1.5 TON' },
        { v: 'large',  title: '180+ sq ft',      sub: '2 ton+.', meta: '2 TON' },
      ],
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'type', overline: '03 — Type',
      title: ['Split, window, or ', ['portable', 'em'], '?'],
      sub: 'Split is most popular for permanent install.',
      options: [
        { v: 'split',    title: 'Split',    sub: 'Quiet, efficient.', meta: 'SPLIT' },
        { v: 'window',   title: 'Window',   sub: 'Easy install, noisier.', meta: 'WINDOW' },
        { v: 'portable', title: 'Portable', sub: 'No installation.', meta: 'PORTABLE' },
      ],
    }),
    cardsQuestion({
      id: 'energy', overline: '04 — Energy priority',
      title: ['How much does ', ['energy efficiency', 'em'], ' matter?'],
      sub: 'Higher ISEER = lower bills.',
      options: [
        { v: 'high', title: 'Top priority',  sub: '5-star inverter.', meta: '5★' },
        { v: 'mid',  title: 'Important',     sub: '4-star inverter.', meta: '4★' },
        { v: 'low',  title: 'Lower priority',sub: '3-star.', meta: '3★' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'cooling', title: 'Cooling speed',  sub: 'Fast-cool.', meta: 'COOL' },
      { v: 'energy',  title: 'Energy efficiency', sub: 'Save on bills.', meta: 'EFFICIENT' },
      { v: 'quiet',   title: 'Quiet',          sub: 'Sleep-mode silence.', meta: 'QUIET' },
      { v: 'air',     title: 'Air quality',    sub: 'PM2.5 / dust filter.', meta: 'AIR' },
      { v: 'smart',   title: 'Smart',          sub: 'Wi-Fi, voice.', meta: 'SMART' },
      { v: 'value',   title: 'Value',          sub: 'Most AC per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'D', color: '#005bac', name: 'Daikin FTKM Inverter', tag: 'Quietest' },
    { initial: 'L', color: '#a50034', name: 'LG AI DUAL Inverter', tag: 'Smart' },
    { initial: 'M', color: '#dc2626', name: 'Mitsubishi MSY-JR', tag: 'Premium' },
    { initial: 'V', color: '#3b82f6', name: 'Voltas 5-star Inverter', tag: 'India value' },
  ]},
  faqs: { default: [
    { q: 'Inverter vs non-inverter?', a: 'Inverter wins on efficiency, longevity and noise. Non-inverter is cheaper upfront only.' },
    { q: 'What tonnage for a 150 sq ft room?', a: 'A 1.5 ton AC handles most 120–180 sq ft rooms in moderate climates.' },
  ]},
  navItems: [
    { label: 'Find your AC', icon: '❄', active: true },
    { label: 'Inverter ACs', icon: '◊' }, { label: 'Browse by brand', icon: '◈' },
  ],
});
