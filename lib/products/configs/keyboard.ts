import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'keychron', label: 'Keychron' }, { v: 'logitech', label: 'Logitech' }, { v: 'corsair', label: 'Corsair' },
  { v: 'razer', label: 'Razer' }, { v: 'steelseries', label: 'SteelSeries' }, { v: 'asus', label: 'Asus' },
  { v: 'glorious', label: 'Glorious' }, { v: 'hyperx', label: 'HyperX' }, { v: 'akko', label: 'Akko' },
  { v: 'ducky', label: 'Ducky' }, { v: 'apple', label: 'Apple' }, { v: 'microsoft', label: 'Microsoft' },
];

export const keyboardConfig = defineProduct({
  id: 'keyboard',
  label: 'Keyboard',
  pluralLabel: 'Keyboards',
  icon: '⌨',
  accentColor: '#10b981',
  category: 'computing',
  tagline: 'Type with intention.',
  heroSubtitle: 'Get the right keyboard in 2 minutes.',
  shortPitch: 'Mechanical, low-profile, wireless — matched to typing or gaming feel.',
  specFields: { switch_type: 'switch (Cherry MX Brown, optical, etc.)', layout: 'TKL / 75% / 60% / full-size', connectivity: 'wired / BT / 2.4GHz', battery: 'battery life or "wired"', features: 'hot-swap / RGB / programmable' },
  promptIntro: 'You are a mechanical keyboard expert.',
  searchKeyword: 'best mechanical keyboard',
  budgetUsd: { min: 40, max: 350, step: 10, default: 120 },
  questions: (loc) => [
    cardsQuestion({
      id: 'usage', overline: '01 — Primary use',
      title: ['What will you ', ['mostly do', 'em'], ' on it?'],
      sub: 'Typing, gaming, or both — different switches shine for each.',
      options: [
        { v: 'typing', title: 'Typing & writing', sub: 'Quiet tactile feel.', meta: 'TYPING' },
        { v: 'coding', title: 'Coding',           sub: 'Long sessions, accuracy.', meta: 'DEV' },
        { v: 'gaming', title: 'Gaming',           sub: 'Linear, fast actuation.', meta: 'GAMING' },
        { v: 'mixed',  title: 'Mixed',            sub: 'Bit of both.', meta: 'BALANCED' },
      ], cols: 2,
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'layout', overline: '03 — Layout',
      title: ['How much ', ['real estate', 'em'], '?'],
      sub: 'Smaller = more desk space. Larger = more keys.',
      options: [
        { v: '60',   title: '60–65%',    sub: 'Compact, no F-row.', meta: 'COMPACT' },
        { v: 'tkl',  title: 'TKL / 75%', sub: 'No numpad, F-row.', meta: 'TKL' },
        { v: 'full', title: 'Full-size', sub: 'Numpad included.', meta: 'FULL' },
      ],
    }),
    cardsQuestion({
      id: 'connection', overline: '04 — Wired or wireless?',
      title: ['Wired, wireless, or ', ['either', 'em'], '?'],
      sub: 'Wireless is convenient. Wired has zero latency.',
      options: [
        { v: 'wired',    title: 'Wired',    sub: 'Plug in, go.', meta: 'WIRED' },
        { v: 'wireless', title: 'Wireless', sub: 'BT + 2.4GHz dongle.', meta: 'WIRELESS' },
        { v: 'either',   title: 'Either',   sub: 'Open to both.', meta: 'OPEN' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'feel',     title: 'Switch feel',  sub: 'Smooth, tactile, clicky.', meta: 'FEEL' },
      { v: 'silent',   title: 'Silent',       sub: 'Office-friendly.', meta: 'QUIET' },
      { v: 'hotswap',  title: 'Hot-swap',     sub: 'Customise later.', meta: 'CUSTOM' },
      { v: 'rgb',      title: 'RGB',          sub: 'Per-key lighting.', meta: 'LIGHTING' },
      { v: 'build',    title: 'Build quality',sub: 'Aluminium, heavy.', meta: 'BUILD' },
      { v: 'value',    title: 'Value',        sub: 'Most board per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'K', color: '#10b981', name: 'Keychron Q1 Pro', tag: 'Customisable' },
    { initial: 'L', color: '#0066cc', name: 'Logitech MX Mech Mini', tag: 'Wireless' },
    { initial: 'C', color: '#facc15', name: 'Corsair K100 Air', tag: 'Premium gaming' },
    { initial: 'A', color: '#22c55e', name: 'Akko 5075B Plus', tag: 'Value' },
  ]},
  faqs: { default: [
    { q: 'Mechanical or membrane?', a: 'Mechanical for feel, longevity, customisation. Membrane is quieter and cheaper.' },
    { q: 'Best switch for typing?', a: 'Tactile (Brown, Holy Panda) for typing. Linear (Red, MX Speed) for gaming.' },
  ]},
  navItems: [
    { label: 'Find your keyboard', icon: '⌨', active: true },
    { label: 'Switch guide', icon: '◊' }, { label: 'Hot-swap boards', icon: '⚙' },
    { label: 'Browse by brand', icon: '◈' },
  ],
});
