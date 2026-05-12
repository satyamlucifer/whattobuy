import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'sony', label: 'Sony' }, { v: 'canon', label: 'Canon' }, { v: 'nikon', label: 'Nikon' },
  { v: 'fujifilm', label: 'Fujifilm' }, { v: 'panasonic', label: 'Panasonic' }, { v: 'leica', label: 'Leica' },
  { v: 'olympus', label: 'OM System' }, { v: 'gopro', label: 'GoPro' }, { v: 'dji', label: 'DJI' },
];

export const cameraConfig = defineProduct({
  id: 'camera',
  label: 'Camera',
  pluralLabel: 'Cameras',
  icon: '◎',
  accentColor: '#0891b2',
  category: 'imaging',
  tagline: 'Photos worth keeping.',
  heroSubtitle: 'Find the right camera in 2 minutes.',
  shortPitch: 'Mirrorless, action, vlogging — matched to your subject and skill.',
  specFields: { sensor: 'sensor size & MP', mount: 'lens mount / fixed', video: 'max video resolution / framerate', stabilisation: 'IBIS / digital', features: 'AF system, weather sealing' },
  promptIntro: 'You are a photography expert.',
  searchKeyword: 'best camera',
  budgetUsd: { min: 250, max: 4500, step: 100, default: 1200 },
  questions: (loc) => [
    cardsQuestion({
      id: 'usage', overline: '01 — What will you shoot?',
      title: ['What do you ', ['mostly shoot', 'em'], '?'],
      sub: 'Different subjects favour different sensors and lenses.',
      options: [
        { v: 'travel',    title: 'Travel & street', sub: 'Compact, capable.', meta: 'TRAVEL' },
        { v: 'portrait',  title: 'Portraits',       sub: 'Skin tones, bokeh.', meta: 'PORTRAIT' },
        { v: 'sport',     title: 'Sports / wildlife', sub: 'Fast AF, long lens.', meta: 'ACTION' },
        { v: 'video',     title: 'Video / vlog',    sub: '4K, log profiles.', meta: 'VIDEO' },
        { v: 'family',    title: 'Family',          sub: 'Easy, quick AF.', meta: 'FAMILY' },
        { v: 'pro',       title: 'Pro work',        sub: 'Reliability, RAW.', meta: 'PRO' },
      ], cols: 3,
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'level', overline: '03 — Skill level',
      title: ['How ', ['experienced', 'em'], ' are you?'],
      sub: 'Beginner-friendly auto vs full manual control.',
      options: [
        { v: 'beginner',     title: 'Beginner',     sub: 'Auto mode, learning.', meta: 'NEW' },
        { v: 'enthusiast',   title: 'Enthusiast',   sub: 'Manual control, RAW.', meta: 'ENTHUSIAST' },
        { v: 'pro',          title: 'Pro / serious', sub: 'Full control, reliability.', meta: 'PRO' },
      ],
    }),
    cardsQuestion({
      id: 'type', overline: '04 — Form factor',
      title: ['What ', ['kind', 'em'], '?'],
      sub: 'Interchangeable-lens or pocket compact?',
      options: [
        { v: 'mirrorless', title: 'Mirrorless', sub: 'Interchangeable lens.', meta: 'ILC' },
        { v: 'compact',    title: 'Compact',    sub: 'Fixed lens, pocketable.', meta: 'COMPACT' },
        { v: 'action',     title: 'Action',     sub: 'GoPro / Insta360.', meta: 'ACTION' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'iq',       title: 'Image quality',  sub: 'Large sensor, dynamic range.', meta: 'IQ' },
      { v: 'af',       title: 'Autofocus',      sub: 'Subject-tracking AF.', meta: 'AF' },
      { v: 'video',    title: 'Video',          sub: '4K60+ log, slow-mo.', meta: 'VIDEO' },
      { v: 'size',     title: 'Compact',        sub: 'Easy to carry.', meta: 'PORTABLE' },
      { v: 'lenses',   title: 'Lens ecosystem', sub: 'Wide native lens range.', meta: 'LENSES' },
      { v: 'value',    title: 'Value',          sub: 'Most camera per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'S', color: '#000000', name: 'Sony A7C II', tag: 'Travel' },
    { initial: 'F', color: '#16a34a', name: 'Fujifilm X-T5', tag: 'Enthusiast' },
    { initial: 'C', color: '#dc2626', name: 'Canon EOS R5 II', tag: 'Pro' },
    { initial: 'G', color: '#facc15', name: 'GoPro HERO 13', tag: 'Action' },
  ]},
  faqs: { default: [
    { q: 'Mirrorless or DSLR in 2026?', a: 'Mirrorless. DSLRs are no longer being actively developed.' },
    { q: 'Phone camera vs real camera?', a: 'Phones are great for daylight & casual. Cameras win for low light, telephoto, video control.' },
  ]},
  navItems: [
    { label: 'Find your camera', icon: '◎', active: true },
    { label: 'Mirrorless guide', icon: '◊' }, { label: 'For YouTubers', icon: '▶' },
    { label: 'Browse by brand', icon: '◈' },
  ],
});
