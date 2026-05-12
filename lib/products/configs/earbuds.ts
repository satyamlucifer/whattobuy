import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'apple', label: 'Apple' }, { v: 'sony', label: 'Sony' }, { v: 'bose', label: 'Bose' },
  { v: 'samsung', label: 'Samsung' }, { v: 'jabra', label: 'Jabra' }, { v: 'sennheiser', label: 'Sennheiser' },
  { v: 'jbl', label: 'JBL' }, { v: 'boat', label: 'boAt' }, { v: 'oneplus', label: 'OnePlus' },
  { v: 'nothing', label: 'Nothing' }, { v: 'noise', label: 'Noise' }, { v: 'realme', label: 'Realme' },
];

export const earbudsConfig = defineProduct({
  id: 'earbuds',
  label: 'Earbuds',
  pluralLabel: 'True wireless earbuds',
  icon: '◐',
  accentColor: '#a855f7',
  category: 'audio',
  tagline: 'Wires are out.',
  heroSubtitle: 'Find the right earbuds in 2 minutes.',
  shortPitch: 'AirPods, Pixel Buds, Galaxy Buds — matched to noise, sound, and phone.',
  specFields: { driver: 'driver type & size', anc: 'ANC quality / transparency', battery: 'buds + case battery', codecs: 'AAC / LDAC / aptX', water: 'IPX rating' },
  promptIntro: 'You are a personal audio expert.',
  searchKeyword: 'best wireless earbuds',
  budgetUsd: { min: 25, max: 400, step: 10, default: 160 },
  questions: (loc) => [
    cardsQuestion({
      id: 'phone', overline: '01 — Your phone',
      title: ['Which phone are you ', ['pairing with', 'em'], '?'],
      sub: 'iPhone gets the smoothest experience from AirPods; Android from Pixel Buds / Galaxy Buds.',
      options: [
        { v: 'ios', title: 'iPhone', sub: 'Apple ecosystem perks.', meta: 'iOS' },
        { v: 'android', title: 'Android', sub: 'LDAC / aptX, Fast Pair.', meta: 'ANDROID' },
      ], cols: 2,
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'usage', overline: '03 — Where will you wear them?',
      title: ['Where will you ', ['mostly use them', 'em'], '?'],
      sub: 'Different scenarios need different strengths.',
      options: [
        { v: 'commute', title: 'Commute',  sub: 'Crowds, trains, planes.', meta: 'NOISE' },
        { v: 'gym',     title: 'Gym & runs', sub: 'Sweat, sealed fit.', meta: 'SPORT' },
        { v: 'work',    title: 'Work calls', sub: 'Mic and battery matter.', meta: 'CALLS' },
        { v: 'home',    title: 'Home & casual', sub: 'Music, podcasts.', meta: 'CASUAL' },
      ], cols: 2,
    }),
    cardsQuestion({
      id: 'sound', overline: '04 — Sound signature',
      title: ['What sound do you ', ['prefer', 'em'], '?'],
      sub: 'Bass-heavy, balanced, or audiophile-clean?',
      options: [
        { v: 'bass',     title: 'Bass-forward', sub: 'Hip-hop, EDM.', meta: 'BASS' },
        { v: 'balanced', title: 'Balanced',     sub: 'All genres equal.', meta: 'NEUTRAL' },
        { v: 'neutral',  title: 'Audiophile',   sub: 'Detailed, accurate.', meta: 'REFERENCE' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'anc',     title: 'Noise cancelling', sub: 'Mute the world.', meta: 'ANC' },
      { v: 'sound',   title: 'Sound quality',    sub: 'Tonality, soundstage.', meta: 'AUDIO' },
      { v: 'battery', title: 'Battery',          sub: '8+ hr buds, big case.', meta: 'ENDURANCE' },
      { v: 'call',    title: 'Call mic',         sub: 'Clear voice on calls.', meta: 'CALLS' },
      { v: 'fit',     title: 'Fit & comfort',    sub: 'Sealed, stays in.', meta: 'COMFORT' },
      { v: 'value',   title: 'Value',            sub: 'Most buds per dollar.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'A', color: '#1d1d1f', name: 'AirPods Pro 3', tag: 'Apple' },
    { initial: 'S', color: '#000000', name: 'Sony WF-1000XM5', tag: 'Best ANC' },
    { initial: 'P', color: '#1a73e8', name: 'Pixel Buds Pro 2', tag: 'Android' },
    { initial: 'B', color: '#dc2626', name: 'Bose QC Ultra Buds', tag: 'Premium' },
  ]},
  faqs: { default: [
    { q: 'AirPods on Android?', a: 'They work but you lose H2 chip features. Pick Pixel Buds or Galaxy Buds for full Android experience.' },
    { q: 'ANC vs transparency?', a: 'ANC blocks noise. Transparency lets ambient sound through. Premium buds do both well.' },
  ]},
  navItems: [
    { label: 'Find your earbuds', icon: '◐', active: true },
    { label: 'Best ANC', icon: '◊' }, { label: 'For workouts', icon: '⚡' },
    { label: 'Browse by brand', icon: '◈' },
  ],
});
