import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'apple', label: 'Apple' }, { v: 'samsung', label: 'Samsung' }, { v: 'lenovo', label: 'Lenovo' },
  { v: 'microsoft', label: 'Microsoft' }, { v: 'xiaomi', label: 'Xiaomi' }, { v: 'oneplus', label: 'OnePlus' },
  { v: 'huawei', label: 'Huawei' }, { v: 'amazon', label: 'Amazon' },
];

export const tabletConfig = defineProduct({
  id: 'tablet',
  label: 'Tablet',
  pluralLabel: 'Tablets',
  icon: '▭',
  accentColor: '#06b6d4',
  category: 'mobile',
  tagline: 'Bigger than a phone.',
  heroSubtitle: 'Get the right tablet in 2 minutes.',
  shortPitch: 'iPad, Galaxy Tab, Surface — matched to reading, drawing, or work.',
  specFields: { display: '11" LCD 90Hz', chip: 'Apple M2 / Snapdragon', ram: '8GB', storage: '128GB', battery: '10 hr' },
  promptIntro: 'You are a world-class tablet advisor.',
  searchKeyword: 'best tablet',
  budgetUsd: { min: 80, max: 1800, step: 50, default: 450 },
  questions: (loc) => [
    cardsQuestion({
      id: 'usage', overline: '01 — Use case',
      title: ['What will you ', ['mostly do', 'em'], ' on it?'],
      sub: 'Reading, drawing, light productivity, or a laptop replacement?',
      options: [
        { v: 'media', title: 'Media & reading', sub: 'YouTube, Netflix, books.', meta: 'CONSUME' },
        { v: 'draw',  title: 'Drawing & notes', sub: 'Stylus-first creative work.', meta: 'CREATIVE' },
        { v: 'work',  title: 'Productivity',    sub: 'Email, docs, video calls.', meta: 'OFFICE' },
        { v: 'laptop',title: 'Laptop replacement', sub: 'Keyboard + tablet combo.', meta: 'HYBRID' },
        { v: 'kids',  title: 'For kids',        sub: 'Durable, learning apps.', meta: 'FAMILY' },
        { v: 'travel',title: 'Travel companion',sub: 'Light entertainment on the go.', meta: 'TRAVEL' },
      ], cols: 3,
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'os', overline: '03 — Ecosystem',
      title: ['iPadOS, Android, or ', ['Windows', 'em'], '?'],
      sub: 'Your other devices may make this an easy call.',
      options: [
        { v: 'ipad', title: 'iPadOS', sub: 'Best apps, Apple ecosystem.', meta: 'APPLE' },
        { v: 'android', title: 'Android', sub: 'Flexible, more value.', meta: 'ANDROID' },
        { v: 'windows', title: 'Windows', sub: 'Surface — full PC apps.', meta: 'MICROSOFT' },
      ],
    }),
    cardsQuestion({
      id: 'size', overline: '04 — Size',
      title: ['How ', ['big', 'em'], ' should it be?'],
      sub: 'Smaller = more portable. Larger = closer to a laptop.',
      options: [
        { v: 'mini', title: 'Small', sub: '8–9". Light, one-hand friendly.', meta: '8 – 9"' },
        { v: 'mid',  title: 'Standard', sub: '10–11". Most popular size.', meta: '10 – 11"' },
        { v: 'pro',  title: 'Large', sub: '12–13". Drawing & work.', meta: '12" AND UP' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'screen', title: 'Display',    sub: 'OLED, ProMotion, color.', meta: 'VISUAL' },
      { v: 'perf',   title: 'Performance',sub: 'Pro apps, multitasking.', meta: 'POWER' },
      { v: 'battery',title: 'Battery',    sub: 'All-day on a charge.', meta: 'ENDURANCE' },
      { v: 'stylus', title: 'Stylus',     sub: 'Drawing, handwritten notes.', meta: 'INK' },
      { v: 'weight', title: 'Light',      sub: 'Comfortable to hold.', meta: 'LIGHT' },
      { v: 'value',  title: 'Value',      sub: 'Most tablet per dollar.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'I', color: '#1d1d1f', name: 'iPad Pro M4', tag: 'Pro' },
    { initial: 'A', color: '#0ea5e9', name: 'iPad Air', tag: 'Mainstream' },
    { initial: 'S', color: '#1428a0', name: 'Galaxy Tab S10', tag: 'Android' },
    { initial: 'M', color: '#2563eb', name: 'Surface Pro 11', tag: 'PC tablet' },
  ]},
  faqs: { default: [
    { q: 'iPad or Android tablet in 2026?', a: 'iPad still leads in apps and longevity. Android catches up on hardware at a lower price.' },
    { q: 'Can a tablet replace my laptop?', a: 'For browsing, email, light docs — yes. For dev work or heavy editing, not quite.' },
  ]},
  navItems: [
    { label: 'Find your tablet', icon: '▭', active: true },
    { label: 'iPad vs Android', icon: '⇄' }, { label: 'Drawing tablets', icon: '✎' },
    { label: 'Browse by brand', icon: '◈' },
  ],
});
