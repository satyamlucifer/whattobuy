import { defineProduct, budgetQuestion, brandQuestion, priorityQuestion, cardsQuestion } from '../define';

const BRANDS = [
  { v: 'asus', label: 'Asus' }, { v: 'tp-link', label: 'TP-Link' }, { v: 'netgear', label: 'Netgear' },
  { v: 'eero', label: 'eero' }, { v: 'google', label: 'Google' }, { v: 'linksys', label: 'Linksys' },
  { v: 'ubiquiti', label: 'Ubiquiti' }, { v: 'mi', label: 'Mi' }, { v: 'huawei', label: 'Huawei' },
  { v: 'mercku', label: 'Mercku' },
];

export const routerConfig = defineProduct({
  id: 'router',
  label: 'Router',
  pluralLabel: 'Wi-Fi routers',
  icon: '◍',
  accentColor: '#14b8a6',
  category: 'network',
  tagline: 'Wi-Fi that just works.',
  heroSubtitle: 'Find the right Wi-Fi router in 2 minutes.',
  shortPitch: 'Wi-Fi 6E, 7, mesh — matched to your home size and ISP speed.',
  specFields: { standard: 'Wi-Fi 6 / 6E / 7', speed: 'AX/BE rating', coverage: 'sq ft / m²', ports: 'WAN/LAN, 2.5G / 10G', features: 'mesh / parental / QoS' },
  promptIntro: 'You are a networking expert.',
  searchKeyword: 'best Wi-Fi router',
  budgetUsd: { min: 50, max: 900, step: 25, default: 220 },
  questions: (loc) => [
    cardsQuestion({
      id: 'home', overline: '01 — Home size',
      title: ['How ', ['big', 'em'], ' is your home?'],
      sub: 'Coverage drives single vs mesh.',
      options: [
        { v: 'small',  title: '< 1500 sq ft', sub: 'Single router.', meta: 'SMALL' },
        { v: 'mid',    title: '1500–3000',    sub: 'Mid mesh or strong router.', meta: 'MID' },
        { v: 'large',  title: '3000+',        sub: 'Mesh, 3+ nodes.', meta: 'LARGE' },
      ],
    }),
    budgetQuestion(loc),
    cardsQuestion({
      id: 'speed', overline: '03 — Internet plan',
      title: ['What\'s your ', ['ISP speed', 'em'], '?'],
      sub: 'Router should keep up with your plan.',
      options: [
        { v: '100',  title: '< 200 Mbps', sub: 'Mid-range router fine.', meta: '<200M' },
        { v: '500',  title: '200–500 Mbps', sub: 'Decent dual-band.', meta: '500M' },
        { v: '1000', title: '1 Gbps+',   sub: 'Wi-Fi 6E or 7 recommended.', meta: '1G+' },
      ],
    }),
    cardsQuestion({
      id: 'standard', overline: '04 — Wi-Fi standard',
      title: ['Which ', ['Wi-Fi standard', 'em'], '?'],
      sub: 'Newer = faster but pricier.',
      options: [
        { v: 'wifi6',  title: 'Wi-Fi 6',  sub: 'Mainstream value.', meta: 'AX' },
        { v: 'wifi6e', title: 'Wi-Fi 6E', sub: '6GHz band.', meta: 'AXE' },
        { v: 'wifi7',  title: 'Wi-Fi 7',  sub: 'Future-proof, fastest.', meta: 'BE' },
      ],
    }),
    priorityQuestion({ options: [
      { v: 'coverage', title: 'Coverage', sub: 'Whole-home Wi-Fi.', meta: 'COVERAGE' },
      { v: 'speed',    title: 'Raw speed',sub: 'Max throughput.', meta: 'SPEED' },
      { v: 'gaming',   title: 'Gaming',   sub: 'Low latency, QoS.', meta: 'GAMING' },
      { v: 'security', title: 'Security', sub: 'WPA3, threat scans.', meta: 'SECURE' },
      { v: 'easy',     title: 'Easy app', sub: 'No setup pain.', meta: 'EASY' },
      { v: 'value',    title: 'Value',    sub: 'Most Wi-Fi per $.', meta: 'VALUE' },
    ] }),
    brandQuestion(BRANDS),
  ],
  topPicks: { default: [
    { initial: 'A', color: '#005bac', name: 'Asus RT-BE96U', tag: 'Wi-Fi 7' },
    { initial: 'E', color: '#000000', name: 'eero Pro 6E', tag: 'Easy mesh' },
    { initial: 'T', color: '#22c55e', name: 'TP-Link Deco BE85', tag: 'Premium mesh' },
    { initial: 'N', color: '#a50034', name: 'Netgear Orbi 970', tag: 'Coverage king' },
  ]},
  faqs: { default: [
    { q: 'Mesh or single router?', a: 'Mesh for homes > 2000 sq ft or with thick walls. Single router otherwise.' },
    { q: 'Wi-Fi 7 worth it now?', a: 'If your plan is 1 Gbps+ and you want 5+ years of headroom — yes. Otherwise Wi-Fi 6E is plenty.' },
  ]},
  navItems: [
    { label: 'Find your router', icon: '◍', active: true },
    { label: 'Mesh systems', icon: '◊' }, { label: 'Browse by brand', icon: '◈' },
  ],
});
