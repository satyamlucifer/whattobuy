import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'logitech', label: 'Logitech' }, { v: 'razer', label: 'Razer' }, { v: 'corsair', label: 'Corsair' },
  { v: 'steelseries', label: 'SteelSeries' }, { v: 'glorious', label: 'Glorious' }, { v: 'pulsar', label: 'Pulsar' },
  { v: 'roccat', label: 'Roccat' }, { v: 'finalmouse', label: 'Finalmouse' }, { v: 'apple', label: 'Apple' },
  { v: 'microsoft', label: 'Microsoft' }, { v: 'asus', label: 'Asus' },
];

export const mouseConfig = defineProduct({
  id: 'mouse',
  label: 'Mouse',
  pluralLabel: 'Mice',
  icon: '◓',
  accentColor: '#f97316',
  category: 'computing',
  tagline: 'Glide, click, win.',
  heroSubtitle: 'Get the right mouse in 2 minutes.',
  shortPitch: 'Productivity, FPS, MMO — matched to your grip and use.',
  specFields: { sensor: 'sensor model & DPI', weight: 'weight in grams', connectivity: 'wired / BT / 2.4GHz', battery: 'battery life or "wired"', shape: 'symmetrical / ergonomic' },
  promptIntro: 'You are a peripherals expert.',
  searchKeyword: 'best mouse',
  budgetUsd: { min: 25, max: 250, step: 10, default: 80 },
  questions: (loc) => [
    cardsQuestion({
      id: 'usage', overline: '01 — Primary use',
      title: ['What will you ', ['mostly do', 'em'], '?'],
      sub: 'Productivity, FPS gaming, MMO, or design work?',
      options: [
        { v: 'work',  title: 'Productivity', sub: 'Office work, browsing.', meta: 'WORK' },
        { v: 'fps',   title: 'FPS gaming',   sub: 'Light, fast, precise.', meta: 'FPS' },
        { v: 'mmo',   title: 'MMO / macros', sub: 'Side buttons galore.', meta: 'MMO' },
        { v: 'mixed', title: 'Mixed',        sub: 'A bit of both.', meta: 'MIXED' },
      ], cols: 2,
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'grip', overline: '03 — Grip style',
      title: ['How do you ', ['hold a mouse', 'em'], '?'],
      sub: 'Different grips suit different shapes.',
      options: [
        { v: 'palm',      title: 'Palm grip',     sub: 'Whole hand rests on it.', meta: 'PALM' },
        { v: 'claw',      title: 'Claw grip',     sub: 'Arched fingers.', meta: 'CLAW' },
        { v: 'fingertip', title: 'Fingertip',     sub: 'Just fingertips touch.', meta: 'TIP' },
      ],
    }),
    cardsQuestion({
      id: 'connection', overline: '04 — Wired or wireless?',
      title: ['Wired or ', ['wireless', 'em'], '?'],
      sub: 'Modern 2.4GHz wireless is as fast as wired.',
      options: [
        { v: 'wired',    title: 'Wired',    sub: 'Cheaper, no battery.', meta: 'WIRED' },
        { v: 'wireless', title: 'Wireless', sub: '2.4GHz / Bluetooth.', meta: 'WIRELESS' },
        { v: 'either',   title: 'Either',   sub: 'Open to both.', meta: 'OPEN' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'weight',  title: 'Lightweight',  sub: '< 70g, fast flicks.', meta: 'LIGHT' },
      { v: 'sensor',  title: 'Sensor',       sub: 'Flagship sensor.', meta: 'PRECISION' },
      { v: 'battery', title: 'Battery',      sub: 'Weeks per charge.', meta: 'ENDURANCE' },
      { v: 'buttons', title: 'Side buttons', sub: 'Programmable.', meta: 'BUTTONS' },
      { v: 'comfort', title: 'Comfort',      sub: 'Ergonomic shape.', meta: 'ERGO' },
      { v: 'value',   title: 'Value',        sub: 'Most mouse per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'L', color: '#0066cc', name: 'Logitech MX Master 3S', tag: 'Productivity' },
    { initial: 'L', color: '#22c55e', name: 'Logitech G Pro X Superlight 2', tag: 'FPS pro' },
    { initial: 'R', color: '#16a34a', name: 'Razer DeathAdder V3 Pro', tag: 'Ergonomic' },
    { initial: 'G', color: '#facc15', name: 'Glorious Model O 2 Wireless', tag: 'Value' },
  ]},
  faqs: { default: [
    { q: 'Wireless gaming mice — laggy?', a: '2024+ 2.4GHz wireless is as fast as wired. Bluetooth is too slow for gaming.' },
    { q: 'How light should a gaming mouse be?', a: 'Under 70g for FPS. Productivity mice can be heavier without issue.' },
  ]},
  navItems: [
    { label: 'Find your mouse', icon: '◓', active: true },
    { label: 'FPS gaming', icon: '◊' }, { label: 'Productivity', icon: '⌘' },
    { label: 'Browse by brand', icon: '◈' },
  ],
});
