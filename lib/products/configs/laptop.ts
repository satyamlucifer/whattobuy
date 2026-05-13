import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, chipsMultiQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'apple', label: 'Apple' }, { v: 'dell', label: 'Dell' }, { v: 'hp', label: 'HP' },
  { v: 'lenovo', label: 'Lenovo' }, { v: 'asus', label: 'Asus' }, { v: 'acer', label: 'Acer' },
  { v: 'msi', label: 'MSI' }, { v: 'razer', label: 'Razer' }, { v: 'microsoft', label: 'Microsoft' },
  { v: 'samsung', label: 'Samsung' }, { v: 'lg', label: 'LG' }, { v: 'framework', label: 'Framework' },
];

export const laptopConfig = defineProduct({
  id: 'laptop',
  label: 'Laptop',
  pluralLabel: 'Laptops',
  icon: '⬚',
  accentColor: '#0ea5e9',
  category: 'computing',
  tagline: 'Stop guessing on specs.',
  heroSubtitle: 'Get matched to the right laptop in 2 minutes.',
  shortPitch: 'MacBooks, ThinkPads, gaming rigs — matched to your real workflow.',
  specFields: { cpu: 'e.g. Apple M4, Intel Core Ultra 7', gpu: 'integrated / RTX 4070', ram: '16GB / 32GB', display: '14" 3K OLED 120Hz', battery: 'battery life rating' },
  promptIntro: 'You are a world-class laptop advisor.',
  rulesExtra: '- Match form factor to use case (ultraportable for travel, workstation for video editing, etc.).',
  searchKeyword: 'best laptop',
  budgetUsd: { min: 300, max: 4000, step: 100, default: 1000 },
  questions: (loc) => [
    cardsQuestion({
      id: 'usage', overline: '01 — Primary use',
      title: ['What will you ', ['mostly do', 'em'], ' on it?'],
      sub: 'Your top use case shapes everything — chip, screen, weight.',
      options: [
        { v: 'work', title: 'Work & web', sub: 'Browser, docs, video calls.', meta: 'OFFICE' },
        { v: 'creative', title: 'Creative', sub: 'Photo, video, design.', meta: 'PRO' },
        { v: 'gaming', title: 'Gaming', sub: 'AAA titles, high FPS.', meta: 'GAMING' },
        { v: 'dev', title: 'Code & dev', sub: 'IDEs, containers, builds.', meta: 'DEV' },
        { v: 'student', title: 'Student', sub: 'Notes, research, light edits.', meta: 'STUDY' },
        { v: 'mixed', title: 'A bit of everything', sub: 'No single dominant use.', meta: 'BALANCED' },
      ], cols: 3,
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'os', overline: '03 — OS',
      title: ['macOS, Windows, or ', ['ChromeOS/Linux', 'em'], '?'],
      sub: 'Pick what matches your existing tools.',
      options: [
        { v: 'macos', title: 'macOS', sub: 'Apple ecosystem.', meta: 'APPLE' },
        { v: 'windows', title: 'Windows', sub: 'Most software, most flexibility.', meta: 'WINDOWS' },
        { v: 'either', title: 'Either', sub: 'Open to whichever fits.', meta: 'OPEN' },
      ],
    }),
    cardsQuestion({
      id: 'size', overline: '04 — Screen size',
      title: ['How ', ['portable', 'em'], ' should it be?'],
      sub: 'Smaller = lighter. Larger = more screen real estate.',
      options: [
        { v: '13', title: '13–14"', sub: 'Truly portable, all-day battery.', meta: 'ULTRABOOK' },
        { v: '15', title: '15–16"', sub: 'The popular middle ground.', meta: 'MAINSTREAM' },
        { v: '17', title: '17"+', sub: 'Desktop replacement, heavier.', meta: 'BIG SCREEN' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'battery',  title: 'Battery',     sub: 'All-day on a charge.', meta: 'ENDURANCE' },
      { v: 'perf',     title: 'Performance', sub: 'Raw CPU/GPU horsepower.', meta: 'POWER' },
      { v: 'screen',   title: 'Display',     sub: 'OLED, high refresh.', meta: 'VISUAL' },
      { v: 'weight',   title: 'Weight',      sub: 'Light enough to carry.', meta: 'PORTABLE' },
      { v: 'keyboard', title: 'Keyboard',    sub: 'Long typing sessions.', meta: 'TYPING' },
      { v: 'value',    title: 'Value',       sub: 'Most laptop per dollar.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: {
    default: [
      { initial: 'M', color: '#1d1d1f', name: 'MacBook Air M4', tag: 'Best Overall', why: 'All-day battery + M4 performance, no fan', price: '$1,099' },
      { initial: 'X', color: '#dc2626', name: 'ThinkPad X1 Carbon', tag: 'Best Business', why: 'Military-grade, lightest full-featured laptop', price: '$1,399' },
      { initial: 'R', color: '#16a34a', name: 'Razer Blade 16', tag: 'Best Gaming', why: 'RTX 4080 + OLED in a slim chassis', price: '$2,799' },
      { initial: 'F', color: '#0ea5e9', name: 'Framework 13', tag: 'Best Value', why: 'Modular & repairable. Upgradeable forever', price: '$849' },
    ],
  },
  faqs: {
    default: [
      { q: 'MacBook or Windows laptop?', a: 'macOS for creative work and Apple users. Windows for gaming, flexibility, broader software.' },
      { q: 'How much RAM do I need in 2026?', a: '16GB minimum for most work. 32GB+ for heavy creative, dev, or future-proofing.' },
      { q: 'Are Snapdragon X laptops worth it?', a: 'Great battery and silent operation. App compatibility has improved but check your specific tools.' },
    ],
  },
  navItems: [
    { label: 'Find your laptop', icon: '⬚', active: true },
    { label: 'MacBook vs Windows', icon: '⇄' }, { label: 'Best for students', icon: '✎' },
    { label: 'Gaming laptops', icon: '◊' }, { label: 'Browse by brand', icon: '◈' },
  ],
});
