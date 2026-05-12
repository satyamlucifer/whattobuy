import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'apple', label: 'Apple' }, { v: 'samsung', label: 'Samsung' }, { v: 'google', label: 'Google' },
  { v: 'garmin', label: 'Garmin' }, { v: 'fitbit', label: 'Fitbit' }, { v: 'huawei', label: 'Huawei' },
  { v: 'amazfit', label: 'Amazfit' }, { v: 'oneplus', label: 'OnePlus' }, { v: 'noise', label: 'Noise' },
  { v: 'boat', label: 'boAt' },
];

export const smartwatchConfig = defineProduct({
  id: 'smartwatch',
  label: 'Smartwatch',
  pluralLabel: 'Smartwatches',
  icon: '◵',
  accentColor: '#f43f5e',
  category: 'wearable',
  tagline: 'A coach on your wrist.',
  heroSubtitle: 'Get the right smartwatch in 2 minutes.',
  shortPitch: 'Apple Watch, Galaxy Watch, Garmin — matched to your phone and fitness goals.',
  specFields: { display: '1.9" AMOLED', battery: '18 hr / 14 days', sensors: 'HR / SpO2 / ECG', connectivity: 'Bluetooth / LTE', water: 'IP rating' },
  promptIntro: 'You are a wearables expert.',
  rulesExtra: '- Must be compatible with the user\'s phone OS.',
  searchKeyword: 'best smartwatch',
  budgetUsd: { min: 80, max: 1000, step: 25, default: 300 },
  questions: (loc) => [
    cardsQuestion({
      id: 'os', overline: '01 — Your phone',
      title: ['Which phone do you use ', ['daily', 'em'], '?'],
      sub: 'Watch compatibility is OS-dependent.',
      options: [
        { v: 'ios', title: 'iPhone', sub: 'Apple Watch is unmatched.', meta: 'iOS' },
        { v: 'android', title: 'Android', sub: 'Wear OS, One UI, Garmin.', meta: 'ANDROID' },
      ], cols: 2,
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'usage', overline: '03 — Primary use',
      title: ['What will you ', ['mostly use it for', 'em'], '?'],
      sub: 'Fitness tracking, notifications, or everything?',
      options: [
        { v: 'fitness', title: 'Fitness & health', sub: 'Runs, gym, sleep, HR.', meta: 'TRAINING' },
        { v: 'sport',   title: 'Outdoor sport',    sub: 'GPS, multi-day battery.', meta: 'ADVENTURE' },
        { v: 'notify',  title: 'Notifications',    sub: 'Calls, messages, calendar.', meta: 'SMART' },
        { v: 'mix',     title: 'A bit of everything', sub: 'Daily-driver smartwatch.', meta: 'DAILY' },
      ], cols: 2,
    }),
    cardsQuestion({
      id: 'battery', overline: '04 — Battery',
      title: ['How often do you want to ', ['charge', 'em'], ' it?'],
      sub: 'AMOLED + features = nightly charge. e-ink/MIP = days.',
      options: [
        { v: 'daily',  title: 'Every night',  sub: 'I\'ll plug in at bedtime.', meta: '~1 DAY' },
        { v: 'weekly', title: 'Once a week',  sub: 'I forget chargers.', meta: '~7 DAYS' },
        { v: 'long',   title: 'Two weeks+',   sub: 'Minimal screen, max battery.', meta: '14+ DAYS' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'health',   title: 'Health sensors',   sub: 'ECG, SpO2, temp.', meta: 'HEALTH' },
      { v: 'fitness',  title: 'Fitness accuracy', sub: 'Trusted HR, GPS.', meta: 'FITNESS' },
      { v: 'battery',  title: 'Battery',          sub: 'Long between charges.', meta: 'ENDURANCE' },
      { v: 'design',   title: 'Design',           sub: 'How it looks on the wrist.', meta: 'STYLE' },
      { v: 'apps',     title: 'Apps & smart',     sub: 'Third-party app support.', meta: 'SMART' },
      { v: 'value',    title: 'Value',            sub: 'Most watch per dollar.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'A', color: '#1d1d1f', name: 'Apple Watch Ultra 3', tag: 'Pro' },
    { initial: 'S', color: '#1428a0', name: 'Galaxy Watch 7', tag: 'Android' },
    { initial: 'G', color: '#000000', name: 'Garmin Fenix 8', tag: 'Outdoor' },
    { initial: 'P', color: '#1a73e8', name: 'Pixel Watch 3', tag: 'Wear OS' },
  ]},
  faqs: { default: [
    { q: 'Apple Watch only works with iPhone?', a: 'Yes — Apple Watch requires an iPhone. Choose Wear OS or Garmin on Android.' },
    { q: 'Are budget smartwatches any good?', a: 'For step tracking and notifications, yes. For accurate HR or GPS, spend more.' },
  ]},
  navItems: [
    { label: 'Find your watch', icon: '◵', active: true },
    { label: 'Apple vs Wear OS', icon: '⇄' }, { label: 'Best for runners', icon: '◊' },
    { label: 'Browse by brand', icon: '◈' },
  ],
});
