import Link from 'next/link';
import { productsByCategory } from '@/lib/products';
import { BottomBar } from '@/components/Layout';
import HomeTopBar from '@/components/HomeTopBar';
import AdSlot from '@/components/AdSlot';

export const metadata = {
  title: 'WhatToBuy — Find the right tech in 2 minutes',
  description: 'Personalised, AI-powered shopping guides for phones, laptops, TVs, headphones, appliances and more. Free, no signup.',
};

export default function Home() {
  const groups = productsByCategory();

  return (
    <div className="shell">
      <HomeTopBar />

      <main className="center">
        <div className="page-sidebar-layout">
          <div className="page-sidebar-main">
            <section className="home-directory-hero reveal">
              <div className="home-pill">Free · 2 minutes · No sign-up</div>
              <h1 className="home-h1">
                Stop guessing.{' '}
                <span className="home-h1-accent">Get matched to the right tech.</span>
              </h1>
              <p className="home-lede">
                Pick a category below. Answer a few questions. We&apos;ll match you with one perfect product
                — plus two close alternates and the honest reason behind every pick.
              </p>
            </section>

            {groups.map((group) => (
              <section key={group.category} className="home-section reveal">
                <h2 className="home-section-h2">{group.label}</h2>
                <div className="product-grid">
                  {group.products.map((p) => (
                    <Link key={p.id} href={`/${p.id}`} className="product-card" style={{ ['--accent' as any]: p.accentColor }}>
                      <div className="product-card-icon" style={{ background: p.accentColor }}>{p.icon}</div>
                      <div className="product-card-body">
                        <h3 className="product-card-title">{p.label}</h3>
                        <p className="product-card-pitch">{p.shortPitch}</p>
                      </div>
                      <span className="product-card-arr">→</span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <aside className="page-sidebar">
            <div className="page-sidebar-inner">
              <AdSlot slot="sidebar-top" />
              <AdSlot slot="sidebar-mid" style={{ marginTop: 24 }} />
            </div>
          </aside>
        </div>
      </main>

      <BottomBar />
    </div>
  );
}
