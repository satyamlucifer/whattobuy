import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'sonos', label: 'Sonos' }, { v: 'bose', label: 'Bose' }, { v: 'jbl', label: 'JBL' },
  { v: 'sony', label: 'Sony' }, { v: 'apple', label: 'Apple' }, { v: 'amazon', label: 'Amazon' },
  { v: 'google', label: 'Google' }, { v: 'marshall', label: 'Marshall' }, { v: 'bang-olufsen', label: 'B&O' },
  { v: 'klipsch', label: 'Klipsch' }, { v: 'kef', label: 'KEF' },
];

export const speakerConfig = defineProduct({
  id: 'speaker',
  label: 'Speaker',
  pluralLabel: 'Speakers',
  icon: '◉',
  accentColor: '#facc15',
  category: 'audio',
  tagline: 'Fill the room.',
  heroSubtitle: 'Find the right speaker in 2 minutes.',
  shortPitch: 'Sonos, Bose, JBL — portable, smart, or bookshelf, matched to your space.',
  specFields: { type: 'portable / smart / bookshelf', power: 'output wattage', battery: 'battery hours or wired', connectivity: 'Wi-Fi / BT / AirPlay / Chromecast', water: 'IP rating' },
  promptIntro: 'You are an audio system expert.',
  searchKeyword: 'best speaker',
  budgetUsd: { min: 40, max: 1200, step: 25, default: 250 },
  questions: (loc) => [
    cardsQuestion({
      id: 'type', overline: '01 — Speaker type',
      title: ['What ', ['kind', 'em'], ' of speaker?'],
      sub: 'Portable battery, smart home, or fixed bookshelf?',
      options: [
        { v: 'portable',   title: 'Portable',    sub: 'Battery, splash-proof.', meta: 'PORTABLE' },
        { v: 'smart',      title: 'Smart',       sub: 'Wi-Fi, voice assistant.', meta: 'SMART' },
        { v: 'bookshelf',  title: 'Bookshelf',   sub: 'Wired, hi-fi.', meta: 'HI-FI' },
        { v: 'party',      title: 'Party',       sub: 'Big, loud, lights.', meta: 'PARTY' },
      ], cols: 2,
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'room', overline: '03 — Room size',
      title: ['How ', ['big', 'em'], ' is the space?'],
      sub: 'Bigger rooms need more power.',
      options: [
        { v: 'small',  title: 'Small',  sub: 'Bedroom, desk.', meta: 'SMALL' },
        { v: 'medium', title: 'Medium', sub: 'Living room.', meta: 'MEDIUM' },
        { v: 'large',  title: 'Large',  sub: 'Open-plan, party.', meta: 'LARGE' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'sound',   title: 'Sound quality',  sub: 'Clarity, soundstage.', meta: 'AUDIO' },
      { v: 'bass',    title: 'Bass',           sub: 'Punchy low-end.', meta: 'BASS' },
      { v: 'multi',   title: 'Multi-room',     sub: 'Sync across rooms.', meta: 'WHOLE-HOME' },
      { v: 'voice',   title: 'Voice assistant',sub: 'Alexa / Google / Siri.', meta: 'VOICE' },
      { v: 'design',  title: 'Design',         sub: 'Looks good in the room.', meta: 'DESIGN' },
      { v: 'value',   title: 'Value',          sub: 'Most speaker per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'S', color: '#000000', name: 'Sonos Era 300', tag: 'Spatial audio' },
    { initial: 'A', color: '#1d1d1f', name: 'Apple HomePod 2', tag: 'Apple' },
    { initial: 'J', color: '#ff4500', name: 'JBL Charge 6', tag: 'Portable' },
    { initial: 'B', color: '#dc2626', name: 'Bose SoundLink Max', tag: 'Premium portable' },
  ]},
  faqs: { default: [
    { q: 'Sonos vs HomePod?', a: 'Sonos is cross-platform. HomePod is best on Apple ecosystem.' },
    { q: 'Smart speaker without a subscription?', a: 'Most work with free streaming. Some features (multi-room, hi-res) need subscriptions.' },
  ]},
  navItems: [
    { label: 'Find your speaker', icon: '◉', active: true },
    { label: 'Portable', icon: '◊' }, { label: 'Smart home', icon: '⚡' },
    { label: 'Browse by brand', icon: '◈' },
  ],
});
