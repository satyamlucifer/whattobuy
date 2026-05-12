import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'samsung', label: 'Samsung' }, { v: 'lg', label: 'LG' }, { v: 'sony', label: 'Sony' },
  { v: 'tcl', label: 'TCL' }, { v: 'hisense', label: 'Hisense' }, { v: 'panasonic', label: 'Panasonic' },
  { v: 'philips', label: 'Philips' }, { v: 'oneplus', label: 'OnePlus' }, { v: 'mi', label: 'Mi/Xiaomi' },
  { v: 'vu', label: 'Vu' },
];

export const tvConfig = defineProduct({
  id: 'tv',
  label: 'TV',
  pluralLabel: 'TVs',
  icon: '◫',
  accentColor: '#ef4444',
  category: 'tv',
  tagline: 'Movie night, every night.',
  heroSubtitle: 'Get the right TV in 2 minutes.',
  shortPitch: 'OLED, QLED, Mini-LED — matched to your room and budget.',
  specFields: { panel: 'OLED / QLED / Mini-LED / LCD', resolution: '4K / 8K', hdr: 'Dolby Vision / HDR10+', refresh: '60Hz / 120Hz / 144Hz', smart: 'webOS / Google TV / Tizen' },
  promptIntro: 'You are a home theatre expert.',
  rulesExtra: '- Match panel type to viewing environment (OLED for dark rooms; Mini-LED for bright rooms).',
  searchKeyword: 'best 4K TV',
  budgetUsd: { min: 200, max: 4000, step: 100, default: 900 },
  questions: (loc) => [
    cardsQuestion({
      id: 'size', overline: '01 — Screen size',
      title: ['How ', ['big', 'em'], ' is your space?'],
      sub: 'Bigger is generally better — but match seating distance.',
      options: [
        { v: '43', title: '43–50"',  sub: 'Bedroom, small living.', meta: 'COMPACT' },
        { v: '55', title: '55–65"',  sub: 'Most living rooms.', meta: 'MAINSTREAM' },
        { v: '75', title: '75"+',    sub: 'Home theatre.', meta: 'CINEMA' },
      ],
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'usage', overline: '03 — What do you watch?',
      title: ['What do you ', ['mostly watch', 'em'], '?'],
      sub: 'Movies, sports, gaming, or all of the above?',
      options: [
        { v: 'movies', title: 'Movies & shows', sub: 'Dolby Vision, deep blacks.', meta: 'CINEMA' },
        { v: 'sports', title: 'Sports',         sub: 'Bright, smooth motion.', meta: 'SPORTS' },
        { v: 'gaming', title: 'Gaming',         sub: '120Hz, VRR, low input lag.', meta: 'GAMING' },
        { v: 'mix',    title: 'Mixed use',      sub: 'All of the above.', meta: 'BALANCED' },
      ], cols: 2,
    }),
    cardsQuestion({
      id: 'room', overline: '04 — Room lighting',
      title: ['Is the room ', ['bright or dim', 'em'], '?'],
      sub: 'OLED is unmatched in dim rooms. Mini-LED wins in bright rooms.',
      options: [
        { v: 'dim',    title: 'Dim',            sub: 'Curtains, controlled light.', meta: 'OLED-FRIENDLY' },
        { v: 'mixed',  title: 'Mixed',          sub: 'Depends on time of day.', meta: 'FLEXIBLE' },
        { v: 'bright', title: 'Bright',         sub: 'Sunlit windows.', meta: 'MINI-LED' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'picture', title: 'Picture quality', sub: 'Contrast, color.', meta: 'PQ' },
      { v: 'gaming',  title: 'Gaming features', sub: '120Hz, HDMI 2.1, VRR.', meta: 'GAMING' },
      { v: 'sound',   title: 'Sound',           sub: 'Built-in audio.', meta: 'AUDIO' },
      { v: 'smart',   title: 'Smart OS',        sub: 'App support.', meta: 'SOFTWARE' },
      { v: 'design',  title: 'Design',          sub: 'Thin, bezel-less.', meta: 'DESIGN' },
      { v: 'value',   title: 'Value',           sub: 'Most TV per dollar.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'L', color: '#a50034', name: 'LG G5 OLED 65"', tag: 'Best OLED' },
    { initial: 'S', color: '#1428a0', name: 'Samsung QN95F Mini-LED', tag: 'Bright rooms' },
    { initial: 'S', color: '#000000', name: 'Sony Bravia 9', tag: 'Cinephile' },
    { initial: 'T', color: '#dc2626', name: 'TCL QM8 Mini-LED', tag: 'Value' },
  ]},
  faqs: { default: [
    { q: 'OLED or QLED in 2026?', a: 'OLED for movies in dim rooms. Mini-LED/QLED for bright rooms or to avoid burn-in risk.' },
    { q: 'Do I need an 8K TV?', a: 'Almost no 8K content yet. 4K is the sweet spot for value.' },
    { q: 'What size TV for my room?', a: 'Roughly: seating distance (cm) ÷ 4 = screen size in inches.' },
  ]},
  navItems: [
    { label: 'Find your TV', icon: '◫', active: true },
    { label: 'OLED vs QLED', icon: '⇄' }, { label: 'Best gaming TV', icon: '◊' },
    { label: 'Browse by brand', icon: '◈' },
  ],
});
