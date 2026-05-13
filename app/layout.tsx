import type { Metadata } from 'next';
import { Manrope, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

const SITE_URL = 'https://whattobuy.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'WhatToBuy — Find the Best Phone, Laptop & Electronics in 2 Minutes',
    template: '%s | WhatToBuy',
  },
  description: 'WhatToBuy: AI-powered product finder for phones, laptops, TVs & appliances. Answer 7 questions, get matched to the perfect product. Free, no signup. Best picks for India 2026.',
  keywords: [
    'WhatToBuy', 'what to buy', 'best mobile to buy 2026', 'best phone India 2026',
    'best smartphone under 30000', 'best laptop India', 'best gadgets 2026',
    'phone buying guide', 'which mobile should I buy', 'best 5G phone India',
    'AI product recommendation', 'electronics buying guide India',
    'best phone under 15000', 'best phone under 20000', 'best phone under 50000',
    'top 10 mobiles 2026', 'buy mobile online India', 'tech buying guide',
    'best appliances India', 'gadget finder', 'product comparison India',
  ],
  authors: [{ name: 'WhatToBuy' }],
  creator: 'WhatToBuy',
  publisher: 'WhatToBuy',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: 'WhatToBuy — Find the Best Phone & Electronics in 2 Minutes',
    description: 'AI-powered product finder. 7 questions. 1 perfect match + 2 alternates. Free, no signup. Built for Indian buyers.',
    type: 'website',
    url: SITE_URL,
    siteName: 'WhatToBuy',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WhatToBuy — Find the right tech in 2 minutes',
    description: 'AI product finder for phones, laptops, TVs & appliances. Free, no signup.',
    creator: '@whattobuy',
  },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
      {/* Inline script prevents flash of wrong theme before React hydrates */}
      <head>
        {/* Theme: prevent FOUC */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('wtb-theme');if(t==='midnight')document.documentElement.setAttribute('data-theme','midnight')}catch(e){}` }} />
        {/* Google AdSense — replace ca-pub-XXXXXXXXXXXXXXXX with your Publisher ID after approval */}
        {/* <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossOrigin="anonymous" /> */}
        {/* Ad slot configuration — fill in after AdSense approval */}
        {/* <script dangerouslySetInnerHTML={{ __html: `window.WTB_ADS={client:"ca-pub-XXXXXXXXXXXXXXXX",slots:{"home-top":"SLOT_ID_1","home-mid":"SLOT_ID_2","home-footer":"SLOT_ID_3","sidebar-top":"SLOT_ID_4","sidebar-mid":"SLOT_ID_5"}}` }} /> */}
        {/* JSON-LD structured data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'WhatToBuy',
          url: 'https://whattobuy.app',
          description: 'AI-powered product finder for phones, laptops, TVs & appliances. Free, no signup.',
          potentialAction: {
            '@type': 'SearchAction',
            target: { '@type': 'EntryPoint', urlTemplate: 'https://whattobuy.app/{search_term_string}' },
            'query-input': 'required name=search_term_string',
          },
        }) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
