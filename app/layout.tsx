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

export const metadata: Metadata = {
  title: 'WhatToBuy — Find the right tech in 2 minutes',
  description: 'Answer a few simple questions. Get matched to one perfect product plus two close alternates, with honest reasons. Free, no signup.',
  keywords: ['product recommendation', 'tech buying guide', 'electronics finder', 'appliance buying guide', 'best products 2026'],
  openGraph: {
    title: 'WhatToBuy — Find the right tech in 2 minutes',
    description: 'Personalised electronics and appliance recommendations. Free, quick, no signup.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
      {/* Inline script prevents flash of wrong theme before React hydrates */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('wtb-theme');if(t==='midnight')document.documentElement.setAttribute('data-theme','midnight')}catch(e){}` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
