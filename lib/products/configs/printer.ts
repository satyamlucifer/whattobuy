import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'hp', label: 'HP' }, { v: 'canon', label: 'Canon' }, { v: 'epson', label: 'Epson' },
  { v: 'brother', label: 'Brother' }, { v: 'samsung', label: 'Samsung' }, { v: 'xerox', label: 'Xerox' },
  { v: 'ricoh', label: 'Ricoh' },
];

export const printerConfig = defineProduct({
  id: 'printer',
  label: 'Printer',
  pluralLabel: 'Printers',
  icon: '◧',
  accentColor: '#65a30d',
  category: 'office',
  tagline: 'Cheap pages, fast prints.',
  heroSubtitle: 'Find the right printer in 2 minutes.',
  shortPitch: 'Laser, inktank, all-in-one — matched to home or office use.',
  specFields: { type: 'laser / inkjet / inktank', functions: 'print / scan / copy / fax', color: 'colour / mono', speed: 'ppm', connectivity: 'Wi-Fi / USB / Ethernet' },
  promptIntro: 'You are a printing expert.',
  rulesExtra: '- Recommend inktank/laser for low cost per page over time.',
  searchKeyword: 'best printer',
  budgetUsd: { min: 80, max: 900, step: 25, default: 250 },
  questions: (loc) => [
    cardsQuestion({
      id: 'usage', overline: '01 — Primary use',
      title: ['What will you ', ['mostly print', 'em'], '?'],
      sub: 'Text, photos, or office paperwork?',
      options: [
        { v: 'text',   title: 'Text docs',   sub: 'Tax, contracts, school.', meta: 'TEXT' },
        { v: 'photo',  title: 'Photos',      sub: 'Vibrant colour photos.', meta: 'PHOTO' },
        { v: 'office', title: 'Small office',sub: 'High volume.', meta: 'OFFICE' },
        { v: 'all',    title: 'All-in-one',  sub: 'Print + scan + copy.', meta: 'AIO' },
      ], cols: 2,
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'volume', overline: '03 — Volume',
      title: ['How much do you ', ['print monthly', 'em'], '?'],
      sub: 'Drives toner/ink economics.',
      options: [
        { v: 'low',  title: '< 50 pages',  sub: 'Light home use.', meta: 'LOW' },
        { v: 'mid',  title: '50–500',      sub: 'Family / WFH.', meta: 'MID' },
        { v: 'high', title: '500+',        sub: 'Office volume.', meta: 'HIGH' },
      ],
    }),
    cardsQuestion({
      id: 'color', overline: '04 — Colour?',
      title: ['Need ', ['colour', 'em'], '?'],
      sub: 'Mono laser is cheap; colour costs more.',
      options: [
        { v: 'mono',  title: 'Mono only',  sub: 'B&W docs only.', meta: 'MONO' },
        { v: 'color', title: 'Colour',     sub: 'Photos, posters.', meta: 'COLOUR' },
      ], cols: 2,
    }),
    priorityQuestion({ options: [
      { v: 'cost',     title: 'Cost per page',sub: 'Cheap ink/toner.', meta: 'CPP' },
      { v: 'speed',    title: 'Speed',        sub: 'Fast printing.', meta: 'FAST' },
      { v: 'quality',  title: 'Print quality',sub: 'Photo-grade.', meta: 'QUALITY' },
      { v: 'wireless', title: 'Wireless',     sub: 'AirPrint / Mopria.', meta: 'WIRELESS' },
      { v: 'aio',      title: 'All-in-one',   sub: 'Scan + copy.', meta: 'AIO' },
      { v: 'value',    title: 'Value',        sub: 'Most printer per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'E', color: '#1a73e8', name: 'Epson EcoTank ET-4850', tag: 'Inktank' },
    { initial: 'B', color: '#3b82f6', name: 'Brother HL-L2460DW', tag: 'Mono laser' },
    { initial: 'H', color: '#0096d6', name: 'HP OfficeJet Pro 9135e', tag: 'Office AIO' },
    { initial: 'C', color: '#dc2626', name: 'Canon PIXMA G3270', tag: 'Photo inktank' },
  ]},
  faqs: { default: [
    { q: 'Inkjet or laser?', a: 'Mono laser for cheap text printing. Inktank/inkjet for colour photos.' },
    { q: 'Are subscription ink plans worth it?', a: 'Only for steady, predictable volume. Otherwise inktank gives lowest per-page cost.' },
  ]},
  navItems: [
    { label: 'Find your printer', icon: '◧', active: true },
    { label: 'Best for home', icon: '◊' }, { label: 'Browse by brand', icon: '◈' },
  ],
});
