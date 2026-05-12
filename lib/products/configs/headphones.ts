import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'sony', label: 'Sony' }, { v: 'bose', label: 'Bose' }, { v: 'apple', label: 'Apple' },
  { v: 'sennheiser', label: 'Sennheiser' }, { v: 'beats', label: 'Beats' }, { v: 'jbl', label: 'JBL' },
  { v: 'audio-technica', label: 'Audio-Technica' }, { v: 'shure', label: 'Shure' }, { v: 'akg', label: 'AKG' },
  { v: 'beyerdynamic', label: 'Beyerdynamic' }, { v: 'focal', label: 'Focal' },
];

export const headphonesConfig = defineProduct({
  id: 'headphones',
  label: 'Headphones',
  pluralLabel: 'Over-ear headphones',
  icon: '◖',
  accentColor: '#8b5cf6',
  category: 'audio',
  tagline: 'Studio-grade isolation.',
  heroSubtitle: 'Find the right over-ear headphones in 2 minutes.',
  shortPitch: 'Sony XM, Bose QC, Sennheiser — matched to your sound and use case.',
  specFields: { driver: 'driver type & size', anc: 'ANC quality', battery: 'battery hours', wired: 'wired / wireless / both', weight: 'weight in grams' },
  promptIntro: 'You are a personal audio expert.',
  searchKeyword: 'best over-ear headphones',
  budgetUsd: { min: 50, max: 900, step: 25, default: 300 },
  questions: (loc) => [
    cardsQuestion({
      id: 'usage', overline: '01 — Primary use',
      title: ['Where will you ', ['mostly wear them', 'em'], '?'],
      sub: 'Travel headphones, studio reference, or daily commuter?',
      options: [
        { v: 'travel', title: 'Travel',  sub: 'Planes, trains, hotels.', meta: 'TRAVEL' },
        { v: 'office', title: 'Office',  sub: 'Focus, calls.', meta: 'WORK' },
        { v: 'audio',  title: 'Audiophile', sub: 'Critical listening.', meta: 'HI-FI' },
        { v: 'studio', title: 'Studio',  sub: 'Mixing, monitoring.', meta: 'PRO' },
        { v: 'mix',    title: 'Daily-driver', sub: 'A bit of everything.', meta: 'DAILY' },
      ], cols: 3,
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'connection', overline: '03 — Wired or wireless?',
      title: ['Wired, wireless, or ', ['both', 'em'], '?'],
      sub: 'Wired = lossless. Wireless = freedom.',
      options: [
        { v: 'wireless', title: 'Wireless', sub: 'Bluetooth, ANC.', meta: 'BT' },
        { v: 'wired',    title: 'Wired',    sub: 'Lossless, no battery.', meta: 'WIRED' },
        { v: 'either',   title: 'Either',   sub: 'Open to both.', meta: 'BOTH' },
      ],
    }),
    cardsQuestion({
      id: 'sound', overline: '04 — Sound signature',
      title: ['What sound ', ['signature', 'em'], '?'],
      sub: 'Different tunings shine on different genres.',
      options: [
        { v: 'bass',     title: 'Bass-heavy',  sub: 'EDM, hip-hop.', meta: 'BASS' },
        { v: 'balanced', title: 'Balanced',    sub: 'All-genre comfort.', meta: 'NEUTRAL' },
        { v: 'neutral',  title: 'Reference',   sub: 'Studio-flat.', meta: 'REFERENCE' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'anc',     title: 'Noise cancelling', sub: 'Industry-leading silence.', meta: 'ANC' },
      { v: 'sound',   title: 'Sound quality',    sub: 'Detail, soundstage.', meta: 'AUDIO' },
      { v: 'comfort', title: 'Comfort',          sub: 'All-day wear.', meta: 'COMFORT' },
      { v: 'battery', title: 'Battery',          sub: '30+ hr per charge.', meta: 'ENDURANCE' },
      { v: 'call',    title: 'Call mic',         sub: 'Voice clarity on calls.', meta: 'CALLS' },
      { v: 'value',   title: 'Value',            sub: 'Most headphones per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'S', color: '#000000', name: 'Sony WH-1000XM6', tag: 'Best overall' },
    { initial: 'B', color: '#dc2626', name: 'Bose QC Ultra', tag: 'Best comfort' },
    { initial: 'A', color: '#1d1d1f', name: 'AirPods Max 2', tag: 'Apple' },
    { initial: 'S', color: '#0ea5e9', name: 'Sennheiser HD 660S', tag: 'Audiophile' },
  ]},
  faqs: { default: [
    { q: 'Over-ear vs earbuds?', a: 'Over-ear: better sound, better battery, better ANC. Earbuds: portable, gym-friendly.' },
    { q: 'Are wired headphones better?', a: 'For pure sound quality, yes. For convenience, wireless wins.' },
  ]},
  navItems: [
    { label: 'Find your headphones', icon: '◖', active: true },
    { label: 'Best ANC', icon: '◊' }, { label: 'For audiophiles', icon: '♪' },
    { label: 'Browse by brand', icon: '◈' },
  ],
});
