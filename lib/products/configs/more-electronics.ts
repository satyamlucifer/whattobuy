import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';
import type { ProductCategory, EditorPick, FAQ } from '../types';

type Brand = { v: string; label: string };
type CardOption = { v: string; title: string; sub: string; meta: string };
type CardQuestion = {
  id: string;
  overline: string;
  title: any;
  sub: string;
  options: CardOption[];
  cols?: number;
};

interface SimpleProduct {
  id: string;
  label: string;
  pluralLabel: string;
  icon: string;
  accentColor: string;
  category: ProductCategory;
  tagline: string;
  heroSubtitle: string;
  shortPitch: string;
  specFields: Record<string, string>;
  promptIntro: string;
  searchKeyword: string;
  rulesExtra?: string;
  budgetUsd: { min: number; max: number; step: number; default: number };
  brands: Brand[];
  usage: CardQuestion;
  typeQuestion: CardQuestion;
  contextQuestion?: CardQuestion;
  priorities: CardOption[];
  topPicks: EditorPick[];
  faqs: FAQ[];
}

function product(o: SimpleProduct) {
  return defineProduct({
    id: o.id,
    label: o.label,
    pluralLabel: o.pluralLabel,
    icon: o.icon,
    accentColor: o.accentColor,
    category: o.category,
    tagline: o.tagline,
    heroSubtitle: o.heroSubtitle,
    shortPitch: o.shortPitch,
    specFields: o.specFields,
    promptIntro: o.promptIntro,
    searchKeyword: o.searchKeyword,
    rulesExtra: o.rulesExtra,
    budgetUsd: o.budgetUsd,
    questions: (loc) => {
      const qs = [
        cardsQuestion(o.usage),
        budgetQuestion(loc),
        cardsQuestion(o.typeQuestion),
      ];
      if (o.contextQuestion) qs.push(cardsQuestion(o.contextQuestion));
      qs.push(priorityQuestion({ options: o.priorities }));
      qs.push(brandQuestion(o.brands));
      return qs;
    },
    topPicks: { default: o.topPicks },
    faqs: { default: o.faqs },
    navItems: [
      { label: `Find your ${o.label.toLowerCase()}`, icon: o.icon, active: true },
      { label: 'Best of 2026', icon: '*' },
      { label: 'Browse by brand', icon: 'B' },
    ],
  });
}

export const desktopConfig = product({
  id: 'desktop',
  label: 'Desktop PC',
  pluralLabel: 'Desktop PCs',
  icon: 'D',
  accentColor: '#2563eb',
  category: 'computing',
  tagline: 'More power, less compromise.',
  heroSubtitle: 'Find the right desktop PC in 2 minutes.',
  shortPitch: 'Mini PCs, all-in-ones, gaming towers and workstations matched to your workload.',
  specFields: { cpu: 'processor', gpu: 'graphics', ram: 'memory', storage: 'SSD/HDD capacity', form_factor: 'tower / mini / all-in-one' },
  promptIntro: 'You are a desktop PC advisor.',
  searchKeyword: 'best desktop PC',
  budgetUsd: { min: 500, max: 3500, step: 100, default: 1200 },
  brands: [
    { v: 'apple', label: 'Apple' }, { v: 'dell', label: 'Dell' }, { v: 'hp', label: 'HP' },
    { v: 'lenovo', label: 'Lenovo' }, { v: 'asus', label: 'Asus' }, { v: 'acer', label: 'Acer' },
    { v: 'msi', label: 'MSI' },
  ],
  usage: { id: 'usage', overline: '01 - Workload', title: ['What will this PC ', ['mostly run', 'em'], '?'], sub: 'Work, gaming, editing, or family use?', options: [
    { v: 'work', title: 'Work & office', sub: 'Docs, browser, calls.', meta: 'OFFICE' },
    { v: 'gaming', title: 'Gaming', sub: 'Modern games, high FPS.', meta: 'GAMING' },
    { v: 'creative', title: 'Creative', sub: 'Video, photo, 3D.', meta: 'PRO' },
    { v: 'family', title: 'Family PC', sub: 'Shared home computer.', meta: 'HOME' },
  ], cols: 2 },
  typeQuestion: { id: 'form', overline: '03 - Form factor', title: ['What ', ['shape', 'em'], ' fits?'], sub: 'Towers are upgradeable. Mini PCs are tidy.', options: [
    { v: 'tower', title: 'Tower', sub: 'Upgradeable, powerful.', meta: 'TOWER' },
    { v: 'mini', title: 'Mini PC', sub: 'Tiny desk footprint.', meta: 'MINI' },
    { v: 'aio', title: 'All-in-one', sub: 'Screen included.', meta: 'AIO' },
  ] },
  contextQuestion: { id: 'upgrade', overline: '04 - Future upgrades', title: ['Will you ', ['upgrade later', 'em'], '?'], sub: 'Affects case, motherboard and power supply.', options: [
    { v: 'yes', title: 'Yes', sub: 'I want room to grow.', meta: 'MODULAR' },
    { v: 'no', title: 'No', sub: 'Buy once, use as-is.', meta: 'SEALED' },
  ], cols: 2 },
  priorities: [
    { v: 'perf', title: 'Performance', sub: 'CPU/GPU headroom.', meta: 'POWER' },
    { v: 'quiet', title: 'Quiet', sub: 'Low fan noise.', meta: 'SILENT' },
    { v: 'upgrade', title: 'Upgradeable', sub: 'Easy future parts.', meta: 'MODULAR' },
    { v: 'compact', title: 'Compact', sub: 'Small footprint.', meta: 'SMALL' },
    { v: 'ports', title: 'Ports', sub: 'USB-C, displays, LAN.', meta: 'I/O' },
    { v: 'value', title: 'Value', sub: 'Most PC per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'M', color: '#1d1d1f', name: 'Mac mini M4', tag: 'Compact' },
    { initial: 'X', color: '#0f172a', name: 'Dell XPS Desktop', tag: 'Creator' },
    { initial: 'L', color: '#dc2626', name: 'Lenovo Legion Tower', tag: 'Gaming' },
    { initial: 'H', color: '#2563eb', name: 'HP Envy Desktop', tag: 'Family' },
  ],
  faqs: [
    { q: 'Desktop or laptop?', a: 'Desktop if you need performance, ports and upgradeability. Laptop if portability matters.' },
    { q: 'How much RAM for a desktop in 2026?', a: '16GB for general use, 32GB for gaming and creative work, 64GB+ for heavy production.' },
  ],
});

export const gamingConsoleConfig = product({
  id: 'gaming-console',
  label: 'Gaming Console',
  pluralLabel: 'Gaming consoles',
  icon: 'G',
  accentColor: '#16a34a',
  category: 'computing',
  tagline: 'Play without tuning settings.',
  heroSubtitle: 'Find the right gaming console in 2 minutes.',
  shortPitch: 'PlayStation, Xbox, Switch, handheld PCs - matched to games, screen and budget.',
  specFields: { platform: 'PlayStation / Xbox / Nintendo / PC handheld', storage: 'usable storage', resolution: 'target resolution', subscription: 'online service', portability: 'portable / docked / living room' },
  promptIntro: 'You are a gaming hardware advisor.',
  searchKeyword: 'best gaming console',
  budgetUsd: { min: 250, max: 900, step: 25, default: 500 },
  brands: [
    { v: 'sony', label: 'Sony' }, { v: 'microsoft', label: 'Microsoft' }, { v: 'nintendo', label: 'Nintendo' },
    { v: 'valve', label: 'Valve' }, { v: 'asus', label: 'Asus' }, { v: 'lenovo', label: 'Lenovo' },
  ],
  usage: { id: 'games', overline: '01 - Games', title: ['What do you ', ['mostly play', 'em'], '?'], sub: 'Exclusives and game libraries matter most.', options: [
    { v: 'single', title: 'Story games', sub: 'Cinematic exclusives.', meta: 'SOLO' },
    { v: 'multiplayer', title: 'Multiplayer', sub: 'Friends, online play.', meta: 'ONLINE' },
    { v: 'family', title: 'Family', sub: 'Party and couch games.', meta: 'FAMILY' },
    { v: 'pc', title: 'PC library', sub: 'Steam and indie games.', meta: 'STEAM' },
  ], cols: 2 },
  typeQuestion: { id: 'screen', overline: '03 - Where you play', title: ['TV, handheld, or ', ['both', 'em'], '?'], sub: 'Living-room consoles and handheld PCs feel very different.', options: [
    { v: 'tv', title: 'Big TV', sub: 'Couch, controller, 4K.', meta: 'TV' },
    { v: 'handheld', title: 'Handheld', sub: 'Portable play.', meta: 'PORTABLE' },
    { v: 'hybrid', title: 'Hybrid', sub: 'Dock and go.', meta: 'HYBRID' },
  ] },
  priorities: [
    { v: 'exclusive', title: 'Exclusives', sub: 'Platform-only games.', meta: 'GAMES' },
    { v: 'power', title: 'Graphics', sub: '4K, ray tracing.', meta: 'POWER' },
    { v: 'portable', title: 'Portable', sub: 'Play anywhere.', meta: 'MOBILE' },
    { v: 'subscription', title: 'Subscription', sub: 'Game Pass / PS Plus.', meta: 'LIBRARY' },
    { v: 'family', title: 'Family play', sub: 'Easy local multiplayer.', meta: 'COUCH' },
    { v: 'value', title: 'Value', sub: 'Most gaming per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'P', color: '#003791', name: 'PlayStation 5 Slim', tag: 'Exclusives' },
    { initial: 'X', color: '#107c10', name: 'Xbox Series X', tag: 'Game Pass' },
    { initial: 'S', color: '#e60012', name: 'Nintendo Switch OLED', tag: 'Family' },
    { initial: 'S', color: '#1b2838', name: 'Steam Deck OLED', tag: 'Handheld PC' },
  ],
  faqs: [
    { q: 'PlayStation or Xbox?', a: 'Pick PlayStation for exclusives. Pick Xbox for Game Pass and broader backwards compatibility.' },
    { q: 'Console or handheld PC?', a: 'Console for low-friction living-room gaming. Handheld PC for Steam library portability.' },
  ],
});

export const projectorConfig = product({
  id: 'projector',
  label: 'Projector',
  pluralLabel: 'Projectors',
  icon: 'P',
  accentColor: '#7c3aed',
  category: 'tv',
  tagline: 'A wall-sized screen.',
  heroSubtitle: 'Find the right projector in 2 minutes.',
  shortPitch: 'Portable, 4K, laser, ultra-short-throw - matched to room and screen size.',
  specFields: { type: 'portable / long throw / ultra-short throw', brightness: 'ANSI lumens', resolution: '1080p / 4K', light_source: 'LED / laser / lamp', smart: 'Google TV / apps / HDMI' },
  promptIntro: 'You are a projection and home theatre expert.',
  searchKeyword: 'best projector',
  budgetUsd: { min: 250, max: 4000, step: 100, default: 1000 },
  brands: [
    { v: 'epson', label: 'Epson' }, { v: 'benq', label: 'BenQ' }, { v: 'xgimi', label: 'XGIMI' },
    { v: 'anker', label: 'Anker Nebula' }, { v: 'samsung', label: 'Samsung' }, { v: 'lg', label: 'LG' },
    { v: 'sony', label: 'Sony' }, { v: 'viewsonic', label: 'ViewSonic' },
  ],
  usage: { id: 'usage', overline: '01 - Use case', title: ['What will you ', ['watch most', 'em'], '?'], sub: 'Movies, sports, gaming or travel?', options: [
    { v: 'movies', title: 'Movies', sub: 'Contrast and color.', meta: 'CINEMA' },
    { v: 'gaming', title: 'Gaming', sub: 'Low lag and 120Hz.', meta: 'GAMING' },
    { v: 'portable', title: 'Portable', sub: 'Carry room to room.', meta: 'TRAVEL' },
    { v: 'office', title: 'Office', sub: 'Presentations.', meta: 'WORK' },
  ], cols: 2 },
  typeQuestion: { id: 'throw', overline: '03 - Placement', title: ['Where can it ', ['sit', 'em'], '?'], sub: 'Throw distance determines projector type.', options: [
    { v: 'long', title: 'Back of room', sub: 'Traditional long throw.', meta: 'LONG' },
    { v: 'short', title: 'Near the wall', sub: 'Ultra-short throw.', meta: 'UST' },
    { v: 'portable', title: 'Anywhere', sub: 'Battery or compact.', meta: 'PORTABLE' },
  ] },
  contextQuestion: { id: 'light', overline: '04 - Room light', title: ['How bright is the ', ['room', 'em'], '?'], sub: 'Projectors need brightness headroom.', options: [
    { v: 'dark', title: 'Dark', sub: 'Curtains, night viewing.', meta: 'DARK' },
    { v: 'mixed', title: 'Mixed', sub: 'Some daylight.', meta: 'MIXED' },
    { v: 'bright', title: 'Bright', sub: 'Daytime use.', meta: 'BRIGHT' },
  ] },
  priorities: [
    { v: 'brightness', title: 'Brightness', sub: 'Visible in daylight.', meta: 'LUMENS' },
    { v: 'contrast', title: 'Contrast', sub: 'Deep blacks.', meta: 'CINEMA' },
    { v: '4k', title: '4K sharpness', sub: 'Big-screen detail.', meta: '4K' },
    { v: 'gaming', title: 'Gaming lag', sub: 'Low input delay.', meta: 'FAST' },
    { v: 'portable', title: 'Portable', sub: 'Easy setup.', meta: 'SMALL' },
    { v: 'value', title: 'Value', sub: 'Best picture per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'E', color: '#1a73e8', name: 'Epson Home Cinema 5050UB', tag: 'Cinema' },
    { initial: 'B', color: '#7c3aed', name: 'BenQ X3100i', tag: 'Gaming' },
    { initial: 'X', color: '#111827', name: 'XGIMI Horizon Ultra', tag: 'Smart 4K' },
    { initial: 'S', color: '#1428a0', name: 'Samsung The Premiere', tag: 'UST' },
  ],
  faqs: [
    { q: 'Projector or TV?', a: 'TVs are brighter and simpler. Projectors win when you want 100 inches or more.' },
    { q: 'How many lumens do I need?', a: 'Dark rooms can work around 1500 ANSI lumens. Bright rooms need much more.' },
  ],
});

export const eReaderConfig = product({
  id: 'e-reader',
  label: 'E-reader',
  pluralLabel: 'E-readers',
  icon: 'E',
  accentColor: '#0f766e',
  category: 'mobile',
  tagline: 'Read without distractions.',
  heroSubtitle: 'Find the right e-reader in 2 minutes.',
  shortPitch: 'Kindle, Kobo, Boox and note-taking tablets matched to books, comics and PDFs.',
  specFields: { display: 'screen size and type', storage: 'storage capacity', waterproof: 'water resistance', stylus: 'pen support', ecosystem: 'Kindle / Kobo / Android' },
  promptIntro: 'You are an e-reader advisor.',
  searchKeyword: 'best e-reader',
  budgetUsd: { min: 80, max: 600, step: 20, default: 180 },
  brands: [
    { v: 'amazon', label: 'Amazon Kindle' }, { v: 'kobo', label: 'Kobo' }, { v: 'boox', label: 'Boox' },
    { v: 'pocketbook', label: 'PocketBook' }, { v: 'remarkable', label: 'reMarkable' },
  ],
  usage: { id: 'content', overline: '01 - Reading', title: ['What do you ', ['read most', 'em'], '?'], sub: 'Books, comics, PDFs and notes need different screens.', options: [
    { v: 'books', title: 'Books', sub: 'Novels, non-fiction.', meta: 'BOOKS' },
    { v: 'comics', title: 'Comics', sub: 'Color and larger screen.', meta: 'COMICS' },
    { v: 'pdf', title: 'PDFs', sub: 'Academic and work docs.', meta: 'PDF' },
    { v: 'notes', title: 'Notes', sub: 'Stylus and notebooks.', meta: 'WRITE' },
  ], cols: 2 },
  typeQuestion: { id: 'ecosystem', overline: '03 - Store', title: ['Which library ', ['matters', 'em'], '?'], sub: 'Your book store is the ecosystem lock-in.', options: [
    { v: 'kindle', title: 'Kindle', sub: 'Amazon books.', meta: 'AMAZON' },
    { v: 'open', title: 'Open EPUB', sub: 'Kobo, library loans.', meta: 'EPUB' },
    { v: 'android', title: 'Android apps', sub: 'Many reading apps.', meta: 'APPS' },
  ] },
  priorities: [
    { v: 'screen', title: 'Screen quality', sub: 'Sharp, warm light.', meta: 'DISPLAY' },
    { v: 'water', title: 'Waterproof', sub: 'Pool and bathtub safe.', meta: 'IPX' },
    { v: 'stylus', title: 'Stylus', sub: 'Notes and markups.', meta: 'PEN' },
    { v: 'battery', title: 'Battery', sub: 'Weeks per charge.', meta: 'ENDURANCE' },
    { v: 'library', title: 'Library support', sub: 'EPUB, Libby.', meta: 'OPEN' },
    { v: 'value', title: 'Value', sub: 'Best reading per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'K', color: '#ff9900', name: 'Kindle Paperwhite', tag: 'Best overall' },
    { initial: 'K', color: '#0f766e', name: 'Kobo Libra Colour', tag: 'Color' },
    { initial: 'B', color: '#111827', name: 'Boox Note Air', tag: 'Android notes' },
    { initial: 'S', color: '#334155', name: 'Kindle Scribe', tag: 'Writing' },
  ],
  faqs: [
    { q: 'Kindle or Kobo?', a: 'Kindle is best for Amazon buyers. Kobo is better for EPUBs and library-friendly workflows.' },
    { q: 'Do I need color e-ink?', a: 'Only for comics, magazines and highlighted notes. Black-and-white e-ink is better for novels.' },
  ],
});

export const powerBankConfig = product({
  id: 'power-bank',
  label: 'Power Bank',
  pluralLabel: 'Power banks',
  icon: 'B',
  accentColor: '#f59e0b',
  category: 'mobile',
  tagline: 'Battery anxiety solved.',
  heroSubtitle: 'Find the right power bank in 2 minutes.',
  shortPitch: 'Pocket, MagSafe, laptop-grade USB-C packs matched to your devices.',
  specFields: { capacity: 'mAh / Wh', output: 'max wattage', ports: 'USB-C / USB-A count', wireless: 'MagSafe / Qi support', weight: 'weight' },
  promptIntro: 'You are a portable charging expert.',
  searchKeyword: 'best power bank',
  budgetUsd: { min: 20, max: 220, step: 10, default: 60 },
  brands: [
    { v: 'anker', label: 'Anker' }, { v: 'ugreen', label: 'UGREEN' }, { v: 'belkin', label: 'Belkin' },
    { v: 'xiaomi', label: 'Xiaomi' }, { v: 'samsung', label: 'Samsung' }, { v: 'iniu', label: 'INIU' },
    { v: 'stuffcool', label: 'Stuffcool' }, { v: 'ambrane', label: 'Ambrane' },
  ],
  usage: { id: 'device', overline: '01 - Devices', title: ['What are you ', ['charging', 'em'], '?'], sub: 'Phones, tablets and laptops need different wattage.', options: [
    { v: 'phone', title: 'Phone only', sub: 'Pocketable backup.', meta: 'PHONE' },
    { v: 'tablet', title: 'Phone + tablet', sub: 'More capacity.', meta: 'TABLET' },
    { v: 'laptop', title: 'Laptop too', sub: 'High-watt USB-C PD.', meta: 'LAPTOP' },
    { v: 'travel', title: 'Travel kit', sub: 'Many devices.', meta: 'TRAVEL' },
  ], cols: 2 },
  typeQuestion: { id: 'capacity', overline: '03 - Capacity', title: ['How much ', ['backup', 'em'], '?'], sub: 'Higher capacity means more weight.', options: [
    { v: '5k', title: '5,000 mAh', sub: 'Tiny top-up.', meta: 'SMALL' },
    { v: '10k', title: '10,000 mAh', sub: 'Daily carry.', meta: 'DAILY' },
    { v: '20k', title: '20,000+ mAh', sub: 'Travel and laptops.', meta: 'BIG' },
  ] },
  priorities: [
    { v: 'capacity', title: 'Capacity', sub: 'More full charges.', meta: 'mAh' },
    { v: 'speed', title: 'Fast charging', sub: 'PD/PPS wattage.', meta: 'WATTS' },
    { v: 'compact', title: 'Compact', sub: 'Pocket-friendly.', meta: 'SMALL' },
    { v: 'wireless', title: 'Wireless', sub: 'MagSafe/Qi.', meta: 'QI' },
    { v: 'ports', title: 'Ports', sub: 'Charge many devices.', meta: 'I/O' },
    { v: 'value', title: 'Value', sub: 'Most battery per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'A', color: '#111827', name: 'Anker Prime Power Bank', tag: 'Laptop' },
    { initial: 'B', color: '#2563eb', name: 'Belkin BoostCharge 10K', tag: 'iPhone' },
    { initial: 'U', color: '#16a34a', name: 'UGREEN Nexode 20K', tag: 'USB-C PD' },
    { initial: 'I', color: '#f59e0b', name: 'INIU 10K Slim', tag: 'Value' },
  ],
  faqs: [
    { q: 'Can a power bank charge a laptop?', a: 'Yes, but look for USB-C PD at 45W to 100W and at least 20,000 mAh.' },
    { q: 'Is 10,000 mAh enough?', a: 'For a phone, yes. For tablets, laptops, or travel, 20,000 mAh is safer.' },
  ],
});

export const chargerConfig = product({
  id: 'charger',
  label: 'Charger',
  pluralLabel: 'Chargers',
  icon: 'C',
  accentColor: '#64748b',
  category: 'mobile',
  tagline: 'One plug, all devices.',
  heroSubtitle: 'Find the right charger in 2 minutes.',
  shortPitch: 'GaN wall chargers, travel adapters and multi-port hubs matched to your devices.',
  specFields: { wattage: 'total wattage', ports: 'USB-C / USB-A count', standards: 'PD / PPS / QC', size: 'compact / desktop / travel', safety: 'certifications' },
  promptIntro: 'You are a device charging expert.',
  searchKeyword: 'best USB-C charger',
  budgetUsd: { min: 10, max: 180, step: 5, default: 40 },
  brands: [
    { v: 'anker', label: 'Anker' }, { v: 'ugreen', label: 'UGREEN' }, { v: 'belkin', label: 'Belkin' },
    { v: 'apple', label: 'Apple' }, { v: 'samsung', label: 'Samsung' }, { v: 'spigen', label: 'Spigen' },
    { v: 'stuffcool', label: 'Stuffcool' }, { v: 'baseus', label: 'Baseus' },
  ],
  usage: { id: 'device', overline: '01 - Devices', title: ['What needs ', ['power', 'em'], '?'], sub: 'A phone charger is different from a laptop charger.', options: [
    { v: 'phone', title: 'Phone', sub: '20-45W.', meta: 'PHONE' },
    { v: 'tablet', title: 'Tablet', sub: '30-65W.', meta: 'TABLET' },
    { v: 'laptop', title: 'Laptop', sub: '65-140W.', meta: 'LAPTOP' },
    { v: 'multi', title: 'Many devices', sub: 'Multi-port desktop.', meta: 'MULTI' },
  ], cols: 2 },
  typeQuestion: { id: 'ports', overline: '03 - Ports', title: ['How many ', ['ports', 'em'], '?'], sub: 'More ports split total wattage.', options: [
    { v: 'one', title: 'One port', sub: 'Smallest plug.', meta: '1' },
    { v: 'two', title: 'Two ports', sub: 'Phone + accessory.', meta: '2' },
    { v: 'three', title: 'Three+', sub: 'Laptop + devices.', meta: '3+' },
  ] },
  priorities: [
    { v: 'wattage', title: 'Wattage', sub: 'Fastest charging.', meta: 'W' },
    { v: 'compact', title: 'Compact', sub: 'Tiny GaN design.', meta: 'GAN' },
    { v: 'ports', title: 'Ports', sub: 'Charge everything.', meta: 'MULTI' },
    { v: 'travel', title: 'Travel', sub: 'Adapters included.', meta: 'TRAVEL' },
    { v: 'safety', title: 'Safety', sub: 'Certified protection.', meta: 'SAFE' },
    { v: 'value', title: 'Value', sub: 'Best watts per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'A', color: '#111827', name: 'Anker Prime 100W GaN', tag: 'All-rounder' },
    { initial: 'U', color: '#16a34a', name: 'UGREEN Nexode 65W', tag: 'Value' },
    { initial: 'B', color: '#2563eb', name: 'Belkin BoostCharge Pro', tag: 'Apple' },
    { initial: 'S', color: '#1428a0', name: 'Samsung 45W Adapter', tag: 'Galaxy' },
  ],
  faqs: [
    { q: 'Can I use a laptop charger for my phone?', a: 'Yes, USB-C PD negotiates power safely. Your phone draws only what it needs.' },
    { q: 'What wattage do I need?', a: '30W for phones, 65W for most laptops, 100W+ for bigger laptops and multi-device chargers.' },
  ],
});

export const securityCameraConfig = product({
  id: 'security-camera',
  label: 'Security Camera',
  pluralLabel: 'Security cameras',
  icon: 'S',
  accentColor: '#0891b2',
  category: 'home',
  tagline: 'Keep an eye on home.',
  heroSubtitle: 'Find the right security camera in 2 minutes.',
  shortPitch: 'Indoor, outdoor, wired, battery and doorbell cams matched to your home.',
  specFields: { resolution: '2K / 4K', power: 'wired / battery / solar', storage: 'local / cloud', smart: 'person / vehicle / pet detection', weather: 'IP rating' },
  promptIntro: 'You are a smart home security advisor.',
  searchKeyword: 'best home security camera',
  budgetUsd: { min: 40, max: 600, step: 20, default: 160 },
  brands: [
    { v: 'ring', label: 'Ring' }, { v: 'google', label: 'Google Nest' }, { v: 'arlo', label: 'Arlo' },
    { v: 'eufy', label: 'Eufy' }, { v: 'tp-link', label: 'TP-Link Tapo' }, { v: 'xiaomi', label: 'Xiaomi' },
    { v: 'hikvision', label: 'Hikvision' }, { v: 'wyze', label: 'Wyze' },
  ],
  usage: { id: 'location', overline: '01 - Location', title: ['Where will it ', ['watch', 'em'], '?'], sub: 'Indoor, outdoor and doorbell cameras differ.', options: [
    { v: 'indoor', title: 'Indoor', sub: 'Pets, kids, rooms.', meta: 'INDOOR' },
    { v: 'outdoor', title: 'Outdoor', sub: 'Weatherproof security.', meta: 'OUTDOOR' },
    { v: 'doorbell', title: 'Doorbell', sub: 'Visitors and packages.', meta: 'DOORBELL' },
    { v: 'multi', title: 'Whole home', sub: 'Multiple cameras.', meta: 'SYSTEM' },
  ], cols: 2 },
  typeQuestion: { id: 'power', overline: '03 - Power', title: ['Battery or ', ['wired', 'em'], '?'], sub: 'Battery is easy; wired is reliable.', options: [
    { v: 'battery', title: 'Battery', sub: 'Easy install.', meta: 'WIRELESS' },
    { v: 'wired', title: 'Wired', sub: 'Always-on recording.', meta: 'WIRED' },
    { v: 'solar', title: 'Solar', sub: 'Outdoor low-maintenance.', meta: 'SOLAR' },
  ] },
  contextQuestion: { id: 'storage', overline: '04 - Storage', title: ['Cloud or ', ['local', 'em'], '?'], sub: 'Subscriptions change long-term cost.', options: [
    { v: 'cloud', title: 'Cloud', sub: 'Easy history anywhere.', meta: 'SUB' },
    { v: 'local', title: 'Local', sub: 'No monthly fee.', meta: 'LOCAL' },
    { v: 'either', title: 'Either', sub: 'Best camera wins.', meta: 'OPEN' },
  ] },
  priorities: [
    { v: 'quality', title: 'Image quality', sub: 'Sharp day/night video.', meta: 'VIDEO' },
    { v: 'ai', title: 'Smart alerts', sub: 'People, pets, vehicles.', meta: 'AI' },
    { v: 'privacy', title: 'Privacy', sub: 'Local storage.', meta: 'LOCAL' },
    { v: 'battery', title: 'Battery', sub: 'Long runtime.', meta: 'POWER' },
    { v: 'ecosystem', title: 'Ecosystem', sub: 'Alexa, Google, HomeKit.', meta: 'SMART' },
    { v: 'value', title: 'Value', sub: 'Low long-term cost.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'E', color: '#16a34a', name: 'EufyCam S3 Pro', tag: 'Local storage' },
    { initial: 'N', color: '#1a73e8', name: 'Nest Cam', tag: 'Google' },
    { initial: 'R', color: '#2563eb', name: 'Ring Battery Cam Plus', tag: 'Alexa' },
    { initial: 'T', color: '#0891b2', name: 'Tapo C520WS', tag: 'Value' },
  ],
  faqs: [
    { q: 'Do security cameras need subscriptions?', a: 'Many cloud cameras do. Eufy, Tapo and some NVR systems offer useful local storage.' },
    { q: 'Wired or battery camera?', a: 'Wired for continuous recording. Battery for simple install where wiring is hard.' },
  ],
});

export const airFryerConfig = product({
  id: 'air-fryer',
  label: 'Air Fryer',
  pluralLabel: 'Air fryers',
  icon: 'F',
  accentColor: '#ea580c',
  category: 'kitchen',
  tagline: 'Crispy with less oil.',
  heroSubtitle: 'Find the right air fryer in 2 minutes.',
  shortPitch: 'Basket, dual-zone and oven-style air fryers matched to family size and meals.',
  specFields: { capacity: 'litres / quarts', type: 'basket / dual-zone / oven', power: 'wattage', programs: 'preset programs', cleanup: 'dishwasher-safe parts' },
  promptIntro: 'You are a kitchen appliance advisor.',
  searchKeyword: 'best air fryer',
  budgetUsd: { min: 60, max: 500, step: 20, default: 160 },
  brands: [
    { v: 'philips', label: 'Philips' }, { v: 'ninja', label: 'Ninja' }, { v: 'cosori', label: 'Cosori' },
    { v: 'instant', label: 'Instant' }, { v: 'xiaomi', label: 'Xiaomi' }, { v: 'havells', label: 'Havells' },
    { v: 'kent', label: 'Kent' },
  ],
  usage: { id: 'food', overline: '01 - Cooking', title: ['What will you ', ['cook most', 'em'], '?'], sub: 'Snacks, family dinners or meal prep?', options: [
    { v: 'snacks', title: 'Snacks', sub: 'Fries, nuggets, reheats.', meta: 'SNACKS' },
    { v: 'meals', title: 'Meals', sub: 'Chicken, fish, vegetables.', meta: 'MEALS' },
    { v: 'family', title: 'Family batches', sub: 'Large portions.', meta: 'FAMILY' },
    { v: 'bake', title: 'Bake/roast', sub: 'Oven-style cooking.', meta: 'OVEN' },
  ], cols: 2 },
  typeQuestion: { id: 'capacity', overline: '03 - Capacity', title: ['How many ', ['servings', 'em'], '?'], sub: 'Too small means batch cooking.', options: [
    { v: 'small', title: '1-2 people', sub: '2-4L.', meta: 'SMALL' },
    { v: 'medium', title: '3-4 people', sub: '4-6L.', meta: 'MID' },
    { v: 'large', title: '5+ people', sub: '7L+ or dual-zone.', meta: 'LARGE' },
  ] },
  priorities: [
    { v: 'capacity', title: 'Capacity', sub: 'Cook more at once.', meta: 'SIZE' },
    { v: 'crisp', title: 'Crispiness', sub: 'Strong airflow.', meta: 'CRISP' },
    { v: 'easy', title: 'Easy cleanup', sub: 'Dishwasher-safe basket.', meta: 'CLEAN' },
    { v: 'programs', title: 'Presets', sub: 'One-touch modes.', meta: 'SMART' },
    { v: 'compact', title: 'Compact', sub: 'Small counter space.', meta: 'SMALL' },
    { v: 'value', title: 'Value', sub: 'Most cooking per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'N', color: '#111827', name: 'Ninja DualZone', tag: 'Family' },
    { initial: 'P', color: '#0066cc', name: 'Philips 3000 Series', tag: 'Reliable' },
    { initial: 'C', color: '#ea580c', name: 'Cosori TurboBlaze', tag: 'Value' },
    { initial: 'I', color: '#dc2626', name: 'Instant Vortex Plus', tag: 'All-rounder' },
  ],
  faqs: [
    { q: 'What size air fryer for a family of four?', a: 'Look around 5 to 7 litres, or a dual-zone model if you cook mains and sides together.' },
    { q: 'Air fryer or convection oven?', a: 'Air fryers are faster and crispier for small batches. Ovens are better for large trays.' },
  ],
});

export const mixerGrinderConfig = product({
  id: 'mixer-grinder',
  label: 'Mixer Grinder',
  pluralLabel: 'Mixer grinders',
  icon: 'M',
  accentColor: '#dc2626',
  category: 'kitchen',
  tagline: 'Grind, blend, prep.',
  heroSubtitle: 'Find the right mixer grinder in 2 minutes.',
  shortPitch: 'Everyday mixers, juicer mixer grinders and heavy-duty wet grinding matched to your kitchen.',
  specFields: { motor: 'wattage', jars: 'number and type of jars', rpm: 'RPM', safety: 'overload protection', warranty: 'motor warranty' },
  promptIntro: 'You are a kitchen appliance advisor for mixer grinders.',
  searchKeyword: 'best mixer grinder',
  budgetUsd: { min: 40, max: 350, step: 10, default: 100 },
  brands: [
    { v: 'philips', label: 'Philips' }, { v: 'preethi', label: 'Preethi' }, { v: 'bosch', label: 'Bosch' },
    { v: 'bajaj', label: 'Bajaj' }, { v: 'panasonic', label: 'Panasonic' }, { v: 'sujata', label: 'Sujata' },
    { v: 'havells', label: 'Havells' },
  ],
  usage: { id: 'usage', overline: '01 - Kitchen work', title: ['What do you ', ['grind most', 'em'], '?'], sub: 'Spices, chutney, smoothies or batter?', options: [
    { v: 'spices', title: 'Spices', sub: 'Dry grinding power.', meta: 'SPICE' },
    { v: 'chutney', title: 'Chutney', sub: 'Small jars, fine texture.', meta: 'CHUTNEY' },
    { v: 'smoothie', title: 'Smoothies', sub: 'Blending and juicing.', meta: 'BLEND' },
    { v: 'batter', title: 'Batter', sub: 'Heavy-duty motor.', meta: 'BATTER' },
  ], cols: 2 },
  typeQuestion: { id: 'motor', overline: '03 - Motor', title: ['How much ', ['power', 'em'], '?'], sub: 'Higher wattage helps hard ingredients.', options: [
    { v: '500', title: '500W', sub: 'Light daily use.', meta: 'BASIC' },
    { v: '750', title: '750W', sub: 'Most homes.', meta: 'MID' },
    { v: '1000', title: '1000W+', sub: 'Heavy grinding.', meta: 'POWER' },
  ] },
  priorities: [
    { v: 'power', title: 'Motor power', sub: 'Handles hard ingredients.', meta: 'WATTS' },
    { v: 'jars', title: 'Jar set', sub: 'Right jars included.', meta: 'JARS' },
    { v: 'noise', title: 'Lower noise', sub: 'Less harsh sound.', meta: 'QUIET' },
    { v: 'durable', title: 'Durability', sub: 'Strong couplers.', meta: 'BUILD' },
    { v: 'easy', title: 'Easy cleaning', sub: 'Simple jar design.', meta: 'CLEAN' },
    { v: 'value', title: 'Value', sub: 'Best motor per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'S', color: '#dc2626', name: 'Sujata Dynamix DX', tag: 'Heavy duty' },
    { initial: 'P', color: '#0066cc', name: 'Philips HL7756', tag: 'Everyday' },
    { initial: 'B', color: '#111827', name: 'Bosch TrueMixx Pro', tag: 'Premium' },
    { initial: 'P', color: '#ea580c', name: 'Preethi Zodiac', tag: 'Versatile' },
  ],
  faqs: [
    { q: '750W or 1000W mixer grinder?', a: '750W is enough for most homes. Choose 1000W+ for frequent batter, spices and heavy loads.' },
    { q: 'How many jars do I need?', a: 'Three jars cover most homes: wet grinding, dry grinding and chutney. Juicer jars are optional.' },
  ],
});

export const inductionCooktopConfig = product({
  id: 'induction-cooktop',
  label: 'Induction Cooktop',
  pluralLabel: 'Induction cooktops',
  icon: 'I',
  accentColor: '#9333ea',
  category: 'kitchen',
  tagline: 'Fast heat, precise control.',
  heroSubtitle: 'Find the right induction cooktop in 2 minutes.',
  shortPitch: 'Portable and built-in induction cooktops matched to cooking style and cookware.',
  specFields: { power: 'wattage', zones: 'number of cooking zones', controls: 'touch / knob', safety: 'auto shutoff / child lock', cookware: 'compatibility notes' },
  promptIntro: 'You are an induction cooking advisor.',
  searchKeyword: 'best induction cooktop',
  budgetUsd: { min: 50, max: 700, step: 20, default: 160 },
  brands: [
    { v: 'philips', label: 'Philips' }, { v: 'prestige', label: 'Prestige' }, { v: 'bajaj', label: 'Bajaj' },
    { v: 'havells', label: 'Havells' }, { v: 'pigeon', label: 'Pigeon' }, { v: 'usha', label: 'Usha' },
    { v: 'bosch', label: 'Bosch' },
  ],
  usage: { id: 'usage', overline: '01 - Cooking', title: ['How will you ', ['use it', 'em'], '?'], sub: 'Backup burner, daily cooking or built-in kitchen?', options: [
    { v: 'backup', title: 'Backup burner', sub: 'Occasional use.', meta: 'BACKUP' },
    { v: 'daily', title: 'Daily cooking', sub: 'Fast everyday meals.', meta: 'DAILY' },
    { v: 'hostel', title: 'Hostel/rental', sub: 'Portable setup.', meta: 'PORTABLE' },
    { v: 'built-in', title: 'Built-in hob', sub: 'Modern kitchen.', meta: 'HOB' },
  ], cols: 2 },
  typeQuestion: { id: 'zones', overline: '03 - Zones', title: ['How many ', ['burners', 'em'], '?'], sub: 'Portable single-zone vs built-in multi-zone.', options: [
    { v: 'single', title: 'Single zone', sub: 'Portable.', meta: '1' },
    { v: 'double', title: 'Double zone', sub: 'Small kitchen.', meta: '2' },
    { v: 'multi', title: '3+ zones', sub: 'Built-in hob.', meta: '3+' },
  ] },
  priorities: [
    { v: 'power', title: 'Fast heating', sub: 'High wattage.', meta: 'FAST' },
    { v: 'control', title: 'Precise control', sub: 'Fine temp steps.', meta: 'CONTROL' },
    { v: 'safety', title: 'Safety', sub: 'Child lock, auto-off.', meta: 'SAFE' },
    { v: 'portable', title: 'Portable', sub: 'Easy to move.', meta: 'SMALL' },
    { v: 'design', title: 'Design', sub: 'Flush built-in look.', meta: 'STYLE' },
    { v: 'value', title: 'Value', sub: 'Best features per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'P', color: '#0066cc', name: 'Philips Viva Collection', tag: 'Daily use' },
    { initial: 'P', color: '#dc2626', name: 'Prestige PIC', tag: 'India value' },
    { initial: 'B', color: '#111827', name: 'Bosch Serie 4 Hob', tag: 'Built-in' },
    { initial: 'H', color: '#9333ea', name: 'Havells Insta Cook', tag: 'Portable' },
  ],
  faqs: [
    { q: 'Does induction need special cookware?', a: 'Yes. Cookware must be magnetic at the base. Stainless steel and cast iron usually work.' },
    { q: 'Induction vs gas?', a: 'Induction heats faster, is safer and easier to clean. Gas works with all cookware and power cuts.' },
  ],
});

export const waterPurifierConfig = product({
  id: 'water-purifier',
  label: 'Water Purifier',
  pluralLabel: 'Water purifiers',
  icon: 'W',
  accentColor: '#0284c7',
  category: 'home',
  tagline: 'Cleaner drinking water.',
  heroSubtitle: 'Find the right water purifier in 2 minutes.',
  shortPitch: 'RO, UV, UF and alkaline purifiers matched to water source and family size.',
  specFields: { technology: 'RO / UV / UF / alkaline', capacity: 'storage litres', tds: 'supported TDS range', filters: 'filter stages', maintenance: 'annual service cost' },
  promptIntro: 'You are a water purifier advisor.',
  searchKeyword: 'best water purifier',
  budgetUsd: { min: 120, max: 1500, step: 50, default: 400 },
  brands: [
    { v: 'kent', label: 'Kent' }, { v: 'aquaguard', label: 'Aquaguard' }, { v: 'livpure', label: 'Livpure' },
    { v: 'ao-smith', label: 'AO Smith' }, { v: 'pureit', label: 'Pureit' }, { v: 'blue-star', label: 'Blue Star' },
  ],
  usage: { id: 'source', overline: '01 - Water source', title: ['What is your ', ['water source', 'em'], '?'], sub: 'RO is not always needed. TDS/source matters.', options: [
    { v: 'municipal', title: 'Municipal', sub: 'Usually lower TDS.', meta: 'TAP' },
    { v: 'borewell', title: 'Borewell', sub: 'Often high TDS.', meta: 'BORE' },
    { v: 'mixed', title: 'Mixed', sub: 'Tank or tanker mix.', meta: 'MIXED' },
    { v: 'unknown', title: 'Not sure', sub: 'We will play safe.', meta: 'UNKNOWN' },
  ], cols: 2 },
  typeQuestion: { id: 'family', overline: '03 - Family size', title: ['How many ', ['people', 'em'], '?'], sub: 'Storage and flow rate depend on household size.', options: [
    { v: 'small', title: '1-2 people', sub: '5-7L storage.', meta: 'SMALL' },
    { v: 'medium', title: '3-4 people', sub: '7-10L storage.', meta: 'MID' },
    { v: 'large', title: '5+ people', sub: '10L+ storage.', meta: 'LARGE' },
  ] },
  contextQuestion: { id: 'tds', overline: '04 - TDS', title: ['Do you know your ', ['TDS', 'em'], '?'], sub: 'High TDS often needs RO.', options: [
    { v: 'low', title: 'Under 300', sub: 'UV/UF may be enough.', meta: 'LOW' },
    { v: 'high', title: '300+', sub: 'RO recommended.', meta: 'HIGH' },
    { v: 'unknown', title: 'Unknown', sub: 'Assume variable supply.', meta: 'CHECK' },
  ] },
  priorities: [
    { v: 'safety', title: 'Purification', sub: 'Right tech for source.', meta: 'SAFE' },
    { v: 'taste', title: 'Taste', sub: 'Minerals, alkaline options.', meta: 'TASTE' },
    { v: 'storage', title: 'Storage', sub: 'Enough for family.', meta: 'TANK' },
    { v: 'service', title: 'Service cost', sub: 'Lower filter expense.', meta: 'COST' },
    { v: 'smart', title: 'Smart alerts', sub: 'Filter and TDS display.', meta: 'SMART' },
    { v: 'value', title: 'Value', sub: 'Best long-term cost.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'K', color: '#0284c7', name: 'Kent Supreme RO+UV', tag: 'RO' },
    { initial: 'A', color: '#dc2626', name: 'Aquaguard Aura', tag: 'Service network' },
    { initial: 'L', color: '#16a34a', name: 'Livpure Glo Pro', tag: 'Value' },
    { initial: 'A', color: '#0f172a', name: 'AO Smith Z9', tag: 'Premium' },
  ],
  faqs: [
    { q: 'RO, UV or UF?', a: 'RO for high TDS or borewell water. UV/UF can be enough for low-TDS municipal supply.' },
    { q: 'What is the hidden cost?', a: 'Filter replacement and service. Always check annual maintenance before buying.' },
  ],
});

export const waterHeaterConfig = product({
  id: 'water-heater',
  label: 'Water Heater',
  pluralLabel: 'Water heaters',
  icon: 'H',
  accentColor: '#ef4444',
  category: 'home',
  tagline: 'Reliable hot water.',
  heroSubtitle: 'Find the right water heater in 2 minutes.',
  shortPitch: 'Instant, storage and gas geysers matched to bathroom size and usage.',
  specFields: { type: 'instant / storage / gas', capacity: 'litres', power: 'wattage', safety: 'pressure valve / cut-off', energy: 'star rating' },
  promptIntro: 'You are a water heater and geyser advisor.',
  searchKeyword: 'best water heater geyser',
  budgetUsd: { min: 80, max: 800, step: 25, default: 250 },
  brands: [
    { v: 'racold', label: 'Racold' }, { v: 'ao-smith', label: 'AO Smith' }, { v: 'bajaj', label: 'Bajaj' },
    { v: 'havells', label: 'Havells' }, { v: 'v-guard', label: 'V-Guard' }, { v: 'crompton', label: 'Crompton' },
  ],
  usage: { id: 'bathrooms', overline: '01 - Usage', title: ['Where will it ', ['serve', 'em'], '?'], sub: 'Bathroom count and shower habits drive capacity.', options: [
    { v: 'sink', title: 'Kitchen/sink', sub: 'Small instant heater.', meta: 'SINK' },
    { v: 'bath', title: 'One bathroom', sub: 'Most homes.', meta: 'BATH' },
    { v: 'family', title: 'Family bathroom', sub: 'More storage.', meta: 'FAMILY' },
    { v: 'multi', title: 'Multiple points', sub: 'Larger system.', meta: 'MULTI' },
  ], cols: 2 },
  typeQuestion: { id: 'type', overline: '03 - Type', title: ['Instant or ', ['storage', 'em'], '?'], sub: 'Instant is compact. Storage is better for showers.', options: [
    { v: 'instant', title: 'Instant', sub: '3-6L, quick use.', meta: 'FAST' },
    { v: 'storage', title: 'Storage', sub: '10-25L, showers.', meta: 'TANK' },
    { v: 'gas', title: 'Gas', sub: 'High flow, venting needed.', meta: 'GAS' },
  ] },
  priorities: [
    { v: 'capacity', title: 'Capacity', sub: 'Enough hot water.', meta: 'L' },
    { v: 'speed', title: 'Heating speed', sub: 'Fast recovery.', meta: 'FAST' },
    { v: 'safety', title: 'Safety', sub: 'Pressure and cut-off.', meta: 'SAFE' },
    { v: 'energy', title: 'Energy saving', sub: 'Lower bills.', meta: 'EFFICIENT' },
    { v: 'durable', title: 'Durability', sub: 'Tank coating.', meta: 'BUILD' },
    { v: 'value', title: 'Value', sub: 'Best geyser per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'A', color: '#0f172a', name: 'AO Smith HSE-VAS', tag: 'Storage' },
    { initial: 'R', color: '#ef4444', name: 'Racold Eterno Pro', tag: 'Family' },
    { initial: 'B', color: '#2563eb', name: 'Bajaj Flora Instant', tag: 'Instant' },
    { initial: 'H', color: '#ea580c', name: 'Havells Instanio', tag: 'Value' },
  ],
  faqs: [
    { q: 'Instant or storage water heater?', a: 'Instant for sinks and quick use. Storage for showers, especially in cold weather.' },
    { q: 'What capacity for a bathroom?', a: '10-15L works for one person showers. Families often prefer 15-25L.' },
  ],
});

export const electricKettleConfig = product({
  id: 'electric-kettle',
  label: 'Electric Kettle',
  pluralLabel: 'Electric kettles',
  icon: 'K',
  accentColor: '#f97316',
  category: 'kitchen',
  tagline: 'Boil water fast.',
  heroSubtitle: 'Find the right electric kettle in 2 minutes.',
  shortPitch: 'Basic, temperature-control and travel kettles matched to tea, coffee and family size.',
  specFields: { capacity: 'litres', power: 'wattage', material: 'steel / glass / plastic', temp_control: 'yes/no', safety: 'auto shutoff / dry boil protection' },
  promptIntro: 'You are a small kitchen appliance advisor.',
  searchKeyword: 'best electric kettle',
  budgetUsd: { min: 20, max: 180, step: 10, default: 50 },
  brands: [
    { v: 'philips', label: 'Philips' }, { v: 'prestige', label: 'Prestige' }, { v: 'havells', label: 'Havells' },
    { v: 'bajaj', label: 'Bajaj' }, { v: 'pigeon', label: 'Pigeon' }, { v: 'cuisinart', label: 'Cuisinart' },
  ],
  usage: { id: 'usage', overline: '01 - Use', title: ['What will you ', ['make most', 'em'], '?'], sub: 'Tea, coffee, noodles or baby formula?', options: [
    { v: 'tea', title: 'Tea', sub: 'Fast boil.', meta: 'TEA' },
    { v: 'coffee', title: 'Coffee', sub: 'Temperature control helps.', meta: 'COFFEE' },
    { v: 'food', title: 'Food prep', sub: 'Noodles, oats.', meta: 'FOOD' },
    { v: 'travel', title: 'Travel', sub: 'Compact kettle.', meta: 'TRAVEL' },
  ], cols: 2 },
  typeQuestion: { id: 'capacity', overline: '03 - Capacity', title: ['How much ', ['water', 'em'], '?'], sub: 'Bigger kettles take more counter space.', options: [
    { v: 'small', title: '< 1L', sub: 'Solo/travel.', meta: 'SMALL' },
    { v: 'medium', title: '1-1.7L', sub: 'Most homes.', meta: 'MID' },
    { v: 'large', title: '1.8L+', sub: 'Family use.', meta: 'LARGE' },
  ] },
  priorities: [
    { v: 'speed', title: 'Boil speed', sub: 'Higher wattage.', meta: 'FAST' },
    { v: 'temp', title: 'Temperature control', sub: 'Coffee and green tea.', meta: 'TEMP' },
    { v: 'material', title: 'Material', sub: 'Steel or glass.', meta: 'BUILD' },
    { v: 'safe', title: 'Safety', sub: 'Auto shut-off.', meta: 'SAFE' },
    { v: 'clean', title: 'Easy cleaning', sub: 'Wide mouth.', meta: 'CLEAN' },
    { v: 'value', title: 'Value', sub: 'Best kettle per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'P', color: '#0066cc', name: 'Philips Daily Collection', tag: 'Reliable' },
    { initial: 'P', color: '#dc2626', name: 'Prestige PKOSS', tag: 'India value' },
    { initial: 'C', color: '#111827', name: 'Cuisinart PerfecTemp', tag: 'Temp control' },
    { initial: 'H', color: '#f97316', name: 'Havells Aqua Plus', tag: 'Steel' },
  ],
  faqs: [
    { q: 'Steel, glass or plastic kettle?', a: 'Steel is durable, glass looks good, plastic is cheapest. Avoid low-quality plastic interiors.' },
    { q: 'Do I need temperature control?', a: 'Useful for coffee and green tea. Not necessary if you only boil water.' },
  ],
});

export const clothesIronConfig = product({
  id: 'iron',
  label: 'Clothes Iron',
  pluralLabel: 'Clothes irons',
  icon: 'R',
  accentColor: '#6b7280',
  category: 'home',
  tagline: 'Wrinkles, handled.',
  heroSubtitle: 'Find the right clothes iron in 2 minutes.',
  shortPitch: 'Dry, steam and garment steamers matched to fabrics and ironing load.',
  specFields: { type: 'dry / steam / garment steamer', power: 'wattage', soleplate: 'ceramic / non-stick / stainless', steam: 'steam output', safety: 'auto shutoff' },
  promptIntro: 'You are a garment care appliance advisor.',
  searchKeyword: 'best clothes iron',
  budgetUsd: { min: 20, max: 250, step: 10, default: 60 },
  brands: [
    { v: 'philips', label: 'Philips' }, { v: 'black-decker', label: 'Black+Decker' }, { v: 'havells', label: 'Havells' },
    { v: 'bajaj', label: 'Bajaj' }, { v: 'usha', label: 'Usha' }, { v: 'panasonic', label: 'Panasonic' },
  ],
  usage: { id: 'load', overline: '01 - Ironing load', title: ['How much do you ', ['iron', 'em'], '?'], sub: 'Daily shirts or occasional touch-ups?', options: [
    { v: 'light', title: 'Light', sub: 'A few items weekly.', meta: 'LIGHT' },
    { v: 'daily', title: 'Daily', sub: 'Workwear and uniforms.', meta: 'DAILY' },
    { v: 'heavy', title: 'Heavy', sub: 'Family laundry.', meta: 'HEAVY' },
    { v: 'travel', title: 'Travel', sub: 'Portable steamer.', meta: 'TRAVEL' },
  ], cols: 2 },
  typeQuestion: { id: 'type', overline: '03 - Type', title: ['Dry, steam, or ', ['steamer', 'em'], '?'], sub: 'Steam helps cotton and linen.', options: [
    { v: 'dry', title: 'Dry iron', sub: 'Simple, cheap.', meta: 'DRY' },
    { v: 'steam', title: 'Steam iron', sub: 'Better wrinkles.', meta: 'STEAM' },
    { v: 'steamer', title: 'Garment steamer', sub: 'Hanging clothes.', meta: 'VERTICAL' },
  ] },
  priorities: [
    { v: 'steam', title: 'Steam output', sub: 'Wrinkle removal.', meta: 'STEAM' },
    { v: 'soleplate', title: 'Soleplate', sub: 'Smooth glide.', meta: 'GLIDE' },
    { v: 'safety', title: 'Auto shutoff', sub: 'Peace of mind.', meta: 'SAFE' },
    { v: 'light', title: 'Lightweight', sub: 'Easy handling.', meta: 'LIGHT' },
    { v: 'durable', title: 'Durable', sub: 'Long life.', meta: 'BUILD' },
    { v: 'value', title: 'Value', sub: 'Best iron per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'P', color: '#0066cc', name: 'Philips Azur Steam Iron', tag: 'Steam' },
    { initial: 'B', color: '#111827', name: 'Black+Decker EasySteam', tag: 'Value' },
    { initial: 'H', color: '#ea580c', name: 'Havells Fabio', tag: 'Daily' },
    { initial: 'P', color: '#6b7280', name: 'Panasonic Dry Iron', tag: 'Basic' },
  ],
  faqs: [
    { q: 'Dry iron or steam iron?', a: 'Dry iron is fine for basic use. Steam iron is better for cotton, linen and daily workwear.' },
    { q: 'Is auto shutoff important?', a: 'Yes, especially for families and daily ironing. It reduces fire risk if forgotten.' },
  ],
});

export const ceilingFanConfig = product({
  id: 'ceiling-fan',
  label: 'Ceiling Fan',
  pluralLabel: 'Ceiling fans',
  icon: 'N',
  accentColor: '#0ea5e9',
  category: 'climate',
  tagline: 'Efficient everyday cooling.',
  heroSubtitle: 'Find the right ceiling fan in 2 minutes.',
  shortPitch: 'BLDC, decorative and high-speed ceiling fans matched to room size and electricity bill.',
  specFields: { motor: 'BLDC / induction', sweep: 'blade sweep in mm', airflow: 'CMM', power: 'wattage', controls: 'remote / regulator / smart' },
  promptIntro: 'You are a fan and cooling appliance advisor.',
  searchKeyword: 'best ceiling fan',
  budgetUsd: { min: 40, max: 450, step: 20, default: 120 },
  brands: [
    { v: 'atomberg', label: 'Atomberg' }, { v: 'crompton', label: 'Crompton' }, { v: 'havells', label: 'Havells' },
    { v: 'orient', label: 'Orient' }, { v: 'usha', label: 'Usha' }, { v: 'bajaj', label: 'Bajaj' },
    { v: 'hunter', label: 'Hunter' },
  ],
  usage: { id: 'room', overline: '01 - Room', title: ['Which room ', ['needs airflow', 'em'], '?'], sub: 'Room size decides blade sweep and airflow.', options: [
    { v: 'small', title: 'Small bedroom', sub: '900-1050mm sweep.', meta: 'SMALL' },
    { v: 'medium', title: 'Bedroom/living', sub: '1200mm sweep.', meta: 'MID' },
    { v: 'large', title: 'Large hall', sub: '1400mm+ or two fans.', meta: 'LARGE' },
    { v: 'decor', title: 'Decor room', sub: 'Looks matter.', meta: 'STYLE' },
  ], cols: 2 },
  typeQuestion: { id: 'motor', overline: '03 - Motor', title: ['BLDC or ', ['regular', 'em'], '?'], sub: 'BLDC costs more but saves electricity.', options: [
    { v: 'bldc', title: 'BLDC', sub: 'Efficient, remote.', meta: 'ECO' },
    { v: 'regular', title: 'Regular', sub: 'Cheaper upfront.', meta: 'BASIC' },
    { v: 'smart', title: 'Smart', sub: 'App and voice.', meta: 'SMART' },
  ] },
  priorities: [
    { v: 'airflow', title: 'Airflow', sub: 'Strong cooling.', meta: 'CMM' },
    { v: 'energy', title: 'Energy saving', sub: 'BLDC low wattage.', meta: 'ECO' },
    { v: 'quiet', title: 'Quiet', sub: 'Bedroom friendly.', meta: 'SILENT' },
    { v: 'remote', title: 'Remote', sub: 'No wall regulator.', meta: 'REMOTE' },
    { v: 'design', title: 'Design', sub: 'Matches interiors.', meta: 'STYLE' },
    { v: 'value', title: 'Value', sub: 'Best fan per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'A', color: '#16a34a', name: 'Atomberg Renesa', tag: 'BLDC value' },
    { initial: 'C', color: '#0ea5e9', name: 'Crompton Energion', tag: 'Efficient' },
    { initial: 'H', color: '#ea580c', name: 'Havells Stealth', tag: 'Quiet' },
    { initial: 'O', color: '#dc2626', name: 'Orient Aeroquiet', tag: 'Premium' },
  ],
  faqs: [
    { q: 'Is a BLDC fan worth it?', a: 'Yes if used many hours daily. It can use roughly half the power of a regular fan.' },
    { q: 'What sweep size for a bedroom?', a: '1200mm is the common choice for medium bedrooms and living rooms.' },
  ],
});

export const roomHeaterConfig = product({
  id: 'room-heater',
  label: 'Room Heater',
  pluralLabel: 'Room heaters',
  icon: 'T',
  accentColor: '#f43f5e',
  category: 'climate',
  tagline: 'Warm up the right way.',
  heroSubtitle: 'Find the right room heater in 2 minutes.',
  shortPitch: 'Fan, oil-filled, ceramic and infrared heaters matched to room size and safety needs.',
  specFields: { type: 'fan / oil-filled / ceramic / infrared', power: 'wattage', coverage: 'room size', safety: 'tip-over / overheat protection', noise: 'quiet level' },
  promptIntro: 'You are a room heating appliance advisor.',
  searchKeyword: 'best room heater',
  budgetUsd: { min: 30, max: 500, step: 20, default: 120 },
  brands: [
    { v: 'dyson', label: 'Dyson' }, { v: 'delonghi', label: 'DeLonghi' }, { v: 'havells', label: 'Havells' },
    { v: 'bajaj', label: 'Bajaj' }, { v: 'usha', label: 'Usha' }, { v: 'vornado', label: 'Vornado' },
  ],
  usage: { id: 'room', overline: '01 - Room', title: ['Where do you need ', ['heat', 'em'], '?'], sub: 'Bedroom, study or large living area?', options: [
    { v: 'small', title: 'Small room', sub: 'Quick fan heater.', meta: 'SMALL' },
    { v: 'bedroom', title: 'Bedroom', sub: 'Quiet and safe.', meta: 'SLEEP' },
    { v: 'large', title: 'Large room', sub: 'Oil-filled or powerful.', meta: 'LARGE' },
    { v: 'desk', title: 'Desk spot', sub: 'Personal warmth.', meta: 'SPOT' },
  ], cols: 2 },
  typeQuestion: { id: 'type', overline: '03 - Heater type', title: ['What kind of ', ['warmth', 'em'], '?'], sub: 'Fast heat versus steady silent warmth.', options: [
    { v: 'fan', title: 'Fan heater', sub: 'Fast and cheap.', meta: 'FAST' },
    { v: 'oil', title: 'Oil-filled', sub: 'Silent, steady.', meta: 'OFR' },
    { v: 'ceramic', title: 'Ceramic/infrared', sub: 'Efficient spot heat.', meta: 'CERAMIC' },
  ] },
  priorities: [
    { v: 'speed', title: 'Fast heating', sub: 'Warms quickly.', meta: 'FAST' },
    { v: 'quiet', title: 'Quiet', sub: 'Sleep-friendly.', meta: 'QUIET' },
    { v: 'safety', title: 'Safety', sub: 'Tip-over, overheat.', meta: 'SAFE' },
    { v: 'efficiency', title: 'Efficiency', sub: 'Lower power waste.', meta: 'ECO' },
    { v: 'coverage', title: 'Coverage', sub: 'Large-room heating.', meta: 'AREA' },
    { v: 'value', title: 'Value', sub: 'Best warmth per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'D', color: '#111827', name: 'DeLonghi Dragon OFR', tag: 'Silent' },
    { initial: 'V', color: '#dc2626', name: 'Vornado VH200', tag: 'Room heat' },
    { initial: 'H', color: '#ea580c', name: 'Havells OFR', tag: 'India' },
    { initial: 'D', color: '#7c3aed', name: 'Dyson Hot+Cool', tag: 'Premium' },
  ],
  faqs: [
    { q: 'Oil-filled heater or fan heater?', a: 'Fan heaters are quick and cheap. Oil-filled heaters are quieter and better for long bedroom use.' },
    { q: 'Are room heaters safe overnight?', a: 'Use only models with overheat and tip-over protection, keep clear space around them, and follow the manual.' },
  ],
});

export const upsInverterConfig = product({
  id: 'ups-inverter',
  label: 'UPS / Inverter',
  pluralLabel: 'UPS and inverters',
  icon: 'U',
  accentColor: '#475569',
  category: 'office',
  tagline: 'Keep power running.',
  heroSubtitle: 'Find the right UPS or inverter in 2 minutes.',
  shortPitch: 'Computer UPS, home inverter and battery backup systems matched to load and runtime.',
  specFields: { type: 'computer UPS / home inverter', capacity: 'VA / watts', battery: 'battery type and Ah', runtime: 'estimated runtime', wave: 'sine wave / simulated' },
  promptIntro: 'You are a backup power advisor.',
  searchKeyword: 'best UPS inverter',
  budgetUsd: { min: 80, max: 1800, step: 50, default: 400 },
  brands: [
    { v: 'apc', label: 'APC' }, { v: 'cyberpower', label: 'CyberPower' }, { v: 'v-guard', label: 'V-Guard' },
    { v: 'microtek', label: 'Microtek' }, { v: 'luminous', label: 'Luminous' }, { v: 'eaton', label: 'Eaton' },
  ],
  usage: { id: 'load', overline: '01 - What stays on', title: ['What needs ', ['backup power', 'em'], '?'], sub: 'A PC UPS is different from a home inverter.', options: [
    { v: 'pc', title: 'Desktop PC', sub: 'Safe shutdown.', meta: 'PC' },
    { v: 'network', title: 'Router/NAS', sub: 'Keep internet alive.', meta: 'NETWORK' },
    { v: 'home', title: 'Home lights/fans', sub: 'Inverter setup.', meta: 'HOME' },
    { v: 'office', title: 'Small office', sub: 'Multiple devices.', meta: 'OFFICE' },
  ], cols: 2 },
  typeQuestion: { id: 'runtime', overline: '03 - Runtime', title: ['How long should it ', ['last', 'em'], '?'], sub: 'Runtime drives battery size.', options: [
    { v: 'short', title: '5-15 minutes', sub: 'Safe shutdown.', meta: 'SHORT' },
    { v: 'medium', title: '30-90 minutes', sub: 'Internet/work backup.', meta: 'MID' },
    { v: 'long', title: 'Hours', sub: 'Home inverter.', meta: 'LONG' },
  ] },
  contextQuestion: { id: 'wave', overline: '04 - Electronics sensitivity', title: ['Any sensitive ', ['equipment', 'em'], '?'], sub: 'Sine wave is safer for motors and premium electronics.', options: [
    { v: 'basic', title: 'Basic devices', sub: 'Router, monitor.', meta: 'BASIC' },
    { v: 'pc', title: 'Gaming/work PC', sub: 'Pure sine preferred.', meta: 'PC' },
    { v: 'home', title: 'Fans/appliances', sub: 'Sine wave inverter.', meta: 'HOME' },
  ] },
  priorities: [
    { v: 'runtime', title: 'Runtime', sub: 'Longer backup.', meta: 'TIME' },
    { v: 'capacity', title: 'Capacity', sub: 'More load headroom.', meta: 'VA' },
    { v: 'sine', title: 'Pure sine wave', sub: 'Cleaner power.', meta: 'SINE' },
    { v: 'battery', title: 'Battery life', sub: 'Lower replacement cost.', meta: 'BATTERY' },
    { v: 'alerts', title: 'Alerts', sub: 'Display, app, beeps.', meta: 'SMART' },
    { v: 'value', title: 'Value', sub: 'Best backup per dollar.', meta: 'VALUE' },
  ],
  topPicks: [
    { initial: 'A', color: '#111827', name: 'APC Back-UPS Pro', tag: 'PC' },
    { initial: 'C', color: '#2563eb', name: 'CyberPower CP1500', tag: 'Workstation' },
    { initial: 'L', color: '#16a34a', name: 'Luminous Zelio+', tag: 'Home inverter' },
    { initial: 'V', color: '#ea580c', name: 'V-Guard Prime', tag: 'India' },
  ],
  faqs: [
    { q: 'UPS or inverter?', a: 'UPS for computers and quick switchover. Inverter for longer home backup with external batteries.' },
    { q: 'What VA rating do I need?', a: 'Add up device watts and choose at least 25-40% headroom. Gaming PCs need more than office desktops.' },
  ],
});

export const extraProductConfigs = [
  desktopConfig,
  gamingConsoleConfig,
  projectorConfig,
  eReaderConfig,
  powerBankConfig,
  chargerConfig,
  securityCameraConfig,
  airFryerConfig,
  mixerGrinderConfig,
  inductionCooktopConfig,
  waterPurifierConfig,
  waterHeaterConfig,
  electricKettleConfig,
  clothesIronConfig,
  ceilingFanConfig,
  roomHeaterConfig,
  upsInverterConfig,
];
