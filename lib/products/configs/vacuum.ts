import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'dyson', label: 'Dyson' }, { v: 'roborock', label: 'Roborock' }, { v: 'irobot', label: 'iRobot' },
  { v: 'eufy', label: 'Eufy' }, { v: 'ecovacs', label: 'Ecovacs' }, { v: 'samsung', label: 'Samsung' },
  { v: 'lg', label: 'LG' }, { v: 'shark', label: 'Shark' }, { v: 'xiaomi', label: 'Xiaomi' },
];

export const vacuumConfig = defineProduct({
  id: 'vacuum',
  label: 'Vacuum',
  pluralLabel: 'Vacuum cleaners',
  icon: '◔',
  accentColor: '#e11d48',
  category: 'cleaning',
  tagline: 'Skip the broom.',
  heroSubtitle: 'Find the right vacuum in 2 minutes.',
  shortPitch: 'Robot, cordless, upright — matched to floors and pets.',
  specFields: { type: 'robot / cordless stick / canister / upright', power: 'suction in Pa', battery: 'runtime', features: 'mopping / self-empty / mapping', filter: 'HEPA / cyclonic' },
  promptIntro: 'You are a home cleaning expert.',
  searchKeyword: 'best vacuum cleaner',
  budgetUsd: { min: 80, max: 1600, step: 50, default: 350 },
  questions: (loc) => [
    cardsQuestion({
      id: 'type', overline: '01 — Type',
      title: ['What kind of ', ['vacuum', 'em'], '?'],
      sub: 'Robots automate. Cordless is daily-quick.',
      options: [
        { v: 'robot',    title: 'Robot',    sub: 'Hands-off cleaning.', meta: 'ROBOT' },
        { v: 'cordless', title: 'Cordless stick', sub: 'Quick spot clean.', meta: 'CORDLESS' },
        { v: 'canister', title: 'Canister', sub: 'Deep clean, big tasks.', meta: 'CANISTER' },
        { v: 'upright',  title: 'Upright',  sub: 'Carpets, family homes.', meta: 'UPRIGHT' },
      ], cols: 2,
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'home', overline: '03 — Home',
      title: ['What\'s your ', ['flooring', 'em'], '?'],
      sub: 'Hardwood, tile, or carpet?',
      options: [
        { v: 'hard',   title: 'Mostly hard floors', sub: 'Wood, tile, vinyl.', meta: 'HARD' },
        { v: 'carpet', title: 'Mostly carpet',      sub: 'Deeper clean needed.', meta: 'CARPET' },
        { v: 'mixed',  title: 'Mixed',              sub: 'Both areas.', meta: 'MIXED' },
      ],
    }),
    cardsQuestion({
      id: 'pets', overline: '04 — Pets',
      title: ['Any ', ['pets', 'em'], ' at home?'],
      sub: 'Pet hair changes filtration needs.',
      options: [
        { v: 'yes',  title: 'Yes',  sub: 'Cats / dogs / both.', meta: 'PETS' },
        { v: 'no',   title: 'No',   sub: 'Pet-free home.', meta: 'NO PETS' },
      ], cols: 2,
    }),
    priorityQuestion({ options: [
      { v: 'suction',  title: 'Suction power',  sub: 'Deep-clean carpets.', meta: 'POWER' },
      { v: 'mop',      title: 'Mopping',        sub: 'Vacuum + mop combo.', meta: 'MOP' },
      { v: 'auto',     title: 'Self-empty dock',sub: 'Empty itself for weeks.', meta: 'AUTO' },
      { v: 'battery',  title: 'Battery',        sub: 'Long runtime.', meta: 'BATTERY' },
      { v: 'allergens',title: 'Allergens',      sub: 'Sealed HEPA system.', meta: 'HEPA' },
      { v: 'value',    title: 'Value',          sub: 'Most vacuum per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'R', color: '#000000', name: 'Roborock S8 MaxV Ultra', tag: 'Premium robot' },
    { initial: 'D', color: '#7c3aed', name: 'Dyson V15 Detect', tag: 'Cordless king' },
    { initial: 'I', color: '#dc2626', name: 'iRobot Roomba j7+', tag: 'AI obstacle' },
    { initial: 'E', color: '#16a34a', name: 'Eufy X10 Pro', tag: 'Value robot' },
  ]},
  faqs: { default: [
    { q: 'Robot vs cordless stick?', a: 'Robot for automation. Cordless for active quick-cleans. Most homes benefit from both.' },
    { q: 'Self-empty dock — worth it?', a: 'Yes if you have pets or a busy household. Up to 60 days hands-off cleaning.' },
  ]},
  navItems: [
    { label: 'Find your vacuum', icon: '◔', active: true },
    { label: 'Robot vacuums', icon: '◊' }, { label: 'Browse by brand', icon: '◈' },
  ],
});
