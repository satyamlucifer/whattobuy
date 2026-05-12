import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'sonos', label: 'Sonos' }, { v: 'samsung', label: 'Samsung' }, { v: 'lg', label: 'LG' },
  { v: 'sony', label: 'Sony' }, { v: 'bose', label: 'Bose' }, { v: 'jbl', label: 'JBL' },
  { v: 'yamaha', label: 'Yamaha' }, { v: 'klipsch', label: 'Klipsch' }, { v: 'polk', label: 'Polk' },
  { v: 'sennheiser', label: 'Sennheiser' },
];

export const soundbarConfig = defineProduct({
  id: 'soundbar',
  label: 'Soundbar',
  pluralLabel: 'Soundbars',
  icon: '═',
  accentColor: '#a3e635',
  category: 'audio',
  tagline: 'Cinema in your living room.',
  heroSubtitle: 'Find the right soundbar in 2 minutes.',
  shortPitch: 'Atmos, sub, surround — matched to your TV and room.',
  specFields: { channels: '2.1 / 5.1 / 5.1.2 / 7.1.4', subwoofer: 'wireless sub included?', atmos: 'Dolby Atmos / DTS:X', connectivity: 'HDMI eARC / optical / Wi-Fi', power: 'rated power' },
  promptIntro: 'You are a home theatre expert.',
  rulesExtra: '- Recommend with the TV size and Atmos preference in mind.',
  searchKeyword: 'best soundbar',
  budgetUsd: { min: 100, max: 2200, step: 50, default: 500 },
  questions: (loc) => [
    cardsQuestion({
      id: 'tv_size', overline: '01 — TV size',
      title: ['How ', ['big', 'em'], ' is your TV?'],
      sub: 'Soundbar width should roughly match TV width.',
      options: [
        { v: '50', title: '50"–55"', sub: 'Compact soundbar.', meta: 'SMALL' },
        { v: '65', title: '65"–75"', sub: 'Mid-size soundbar.', meta: 'MEDIUM' },
        { v: '85', title: '85"+',    sub: 'Wide soundbar.', meta: 'LARGE' },
      ],
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'usage', overline: '03 — Primary use',
      title: ['What ', ['matters most', 'em'], '?'],
      sub: 'Movies, music, dialogue clarity, or all-rounder?',
      options: [
        { v: 'movies',   title: 'Movies',    sub: 'Atmos, big sub.', meta: 'CINEMA' },
        { v: 'music',    title: 'Music',     sub: 'Wide stereo, multi-room.', meta: 'MUSIC' },
        { v: 'dialogue', title: 'Dialogue',  sub: 'Clear voices.', meta: 'CLARITY' },
        { v: 'mixed',    title: 'All of it', sub: 'Daily-driver bar.', meta: 'BALANCED' },
      ], cols: 2,
    }),
    priorityQuestion({ options: [
      { v: 'atmos',    title: 'Dolby Atmos',    sub: 'Height channels.', meta: 'IMMERSIVE' },
      { v: 'sub',      title: 'Bass / sub',     sub: 'Subwoofer included.', meta: 'BASS' },
      { v: 'surround', title: 'Surround',       sub: 'Rear speakers.', meta: 'SURROUND' },
      { v: 'wireless', title: 'Multi-room',     sub: 'Sonos / AirPlay.', meta: 'MULTI-ROOM' },
      { v: 'compact',  title: 'Compact',        sub: 'Single bar, no wires.', meta: 'CLEAN' },
      { v: 'value',    title: 'Value',          sub: 'Most bar per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'S', color: '#000000', name: 'Sonos Arc Ultra', tag: 'Premium Atmos' },
    { initial: 'S', color: '#1428a0', name: 'Samsung HW-Q990D', tag: '11.1.4 surround' },
    { initial: 'B', color: '#dc2626', name: 'Bose Smart Ultra Bar', tag: 'Single bar' },
    { initial: 'J', color: '#ff4500', name: 'JBL Bar 1000', tag: 'Value' },
  ]},
  faqs: { default: [
    { q: 'Soundbar vs full home theatre?', a: 'Soundbar is 90% the experience for 10% the complexity. Receiver + speakers wins for purists.' },
    { q: 'Do I need Dolby Atmos?', a: 'Worthwhile if you have Atmos sources (Netflix, Apple TV, 4K Blu-rays) and a ceiling that reflects.' },
  ]},
  navItems: [
    { label: 'Find your soundbar', icon: '═', active: true },
    { label: 'Best for movies', icon: '◊' }, { label: 'Browse by brand', icon: '◈' },
  ],
});
