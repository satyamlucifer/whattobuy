import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'dell', label: 'Dell' }, { v: 'lg', label: 'LG' }, { v: 'samsung', label: 'Samsung' },
  { v: 'asus', label: 'Asus' }, { v: 'benq', label: 'BenQ' }, { v: 'msi', label: 'MSI' },
  { v: 'aoc', label: 'AOC' }, { v: 'gigabyte', label: 'Gigabyte' }, { v: 'philips', label: 'Philips' },
  { v: 'acer', label: 'Acer' }, { v: 'apple', label: 'Apple' },
];

export const monitorConfig = defineProduct({
  id: 'monitor',
  label: 'Monitor',
  pluralLabel: 'Monitors',
  icon: '▢',
  accentColor: '#3b82f6',
  category: 'computing',
  tagline: 'Your desk deserves better.',
  heroSubtitle: 'Find the right monitor in 2 minutes.',
  shortPitch: 'OLED, 4K, ultrawide — matched to work, gaming, or creative.',
  specFields: { panel: 'IPS / OLED / VA', size: 'size & resolution', refresh: 'refresh rate', response: 'response time (ms)', features: 'HDR / G-Sync / FreeSync / USB-C hub' },
  promptIntro: 'You are a display expert.',
  searchKeyword: 'best monitor',
  budgetUsd: { min: 100, max: 2000, step: 50, default: 400 },
  questions: (loc) => [
    cardsQuestion({
      id: 'usage', overline: '01 — Primary use',
      title: ['What will you ', ['mostly use it for', 'em'], '?'],
      sub: 'The use case dictates panel, refresh, and resolution.',
      options: [
        { v: 'work',    title: 'Productivity', sub: 'Email, docs, coding.', meta: 'WORK' },
        { v: 'gaming',  title: 'Gaming',       sub: 'High refresh, low latency.', meta: 'GAMING' },
        { v: 'creative',title: 'Creative',     sub: 'Color accuracy.', meta: 'PRO' },
        { v: 'mixed',   title: 'Mixed',        sub: 'A bit of everything.', meta: 'MIXED' },
      ], cols: 2,
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'size', overline: '03 — Size',
      title: ['How ', ['big', 'em'], ' should it be?'],
      sub: 'Bigger = more screen but more desk space.',
      options: [
        { v: '24',  title: '24–25"',  sub: 'Compact, 1080p sweet spot.', meta: 'STANDARD' },
        { v: '27',  title: '27"',     sub: 'Most popular, 1440p.', meta: 'POPULAR' },
        { v: '32',  title: '32"+',    sub: '4K, immersive.', meta: 'LARGE' },
        { v: 'uw',  title: 'Ultrawide',sub: '34" / 49" curved.', meta: 'ULTRAWIDE' },
      ], cols: 2,
    }),
    cardsQuestion({
      id: 'resolution', overline: '04 — Resolution',
      title: ['Pixels per inch ', ['matter', 'em'], '?'],
      sub: 'Higher = sharper but harder on the GPU.',
      options: [
        { v: '1080', title: '1080p', sub: 'Cheap, easy on GPU.', meta: 'FHD' },
        { v: '1440', title: '1440p', sub: 'Sweet spot at 27".', meta: 'QHD' },
        { v: '4k',   title: '4K',    sub: 'Sharpest, demanding.', meta: 'UHD' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'refresh', title: 'Refresh rate',  sub: '120Hz / 240Hz+.', meta: 'SMOOTH' },
      { v: 'color',   title: 'Color accuracy',sub: 'sRGB / DCI-P3 coverage.', meta: 'COLOR' },
      { v: 'hdr',     title: 'HDR brightness',sub: '600+ nits, real HDR.', meta: 'HDR' },
      { v: 'panel',   title: 'OLED panel',    sub: 'Perfect blacks.', meta: 'OLED' },
      { v: 'usbc',    title: 'USB-C hub',     sub: 'Single-cable laptop dock.', meta: 'CONNECTIVITY' },
      { v: 'value',   title: 'Value',         sub: 'Most monitor per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'A', color: '#ff6b00', name: 'Asus PG32UCDM', tag: 'OLED 4K' },
    { initial: 'L', color: '#a50034', name: 'LG 27GR95QE', tag: 'OLED Gaming' },
    { initial: 'D', color: '#0066cc', name: 'Dell U2725QE', tag: 'Work' },
    { initial: 'S', color: '#1428a0', name: 'Samsung Odyssey G9', tag: 'Ultrawide' },
  ]},
  faqs: { default: [
    { q: 'OLED vs IPS monitors?', a: 'OLED for perfect blacks. IPS for daytime brightness and no burn-in risk.' },
    { q: '1440p or 4K?', a: '1440p at 27" is the sweet spot. 4K at 32"+ for productivity and creative work.' },
  ]},
  navItems: [
    { label: 'Find your monitor', icon: '▢', active: true },
    { label: 'OLED monitors', icon: '◊' }, { label: 'For coding', icon: '⌘' },
    { label: 'Browse by brand', icon: '◈' },
  ],
});
