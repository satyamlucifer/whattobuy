'use client';

import React, { useRef, useState, useEffect } from 'react';
import AdSlot from './AdSlot';
import { Locale } from '@/lib/locales';
import { I18nStrings } from '@/lib/i18n';
import type { ProductTypeConfig, EditorPick, FAQ } from '@/lib/products';

const HOW_STEPS = [
  { n: '1', title: 'Tell us how you use it', body: 'We ask in normal words — not RAM and refresh-rates.' },
  { n: '2', title: 'We do the heavy lifting', body: 'We cross-check thousands of options against trusted reviews and your priorities.' },
  { n: '3', title: 'Get your match in seconds', body: '1 hero pick, 2 backups, where to buy, and the honest reasoning behind every choice.' },
];

const TRUST_ITEMS = [
  { icon: '✓', title: 'Plain language', body: 'No jargon — just "good for X" or "lasts all day". Honest trade-offs, always.' },
  { icon: '⚑', title: 'No paid rankings', body: "Ads are clearly labelled. Recommendations aren't sorted by who paid us." },
  { icon: '⚡', title: 'Fast, even on slow data', body: 'Light pages, no heavy videos. Answers save automatically as you go.' },
  { icon: '₹', title: 'Local prices & retailers', body: 'In your currency, with retailers that ship to your country.' },
];

function fmtBudget(v: number, locale: Locale): string {
  const sym = locale.symbol;
  if (locale.code === 'IN') {
    if (v >= 100000) return sym + (v / 100000).toFixed(v % 100000 === 0 ? 0 : 1) + 'L';
    if (v >= 1000) return sym + Math.round(v / 1000) + 'k';
    return sym + v;
  }
  if (v >= 1000) {
    const k = v / 1000;
    return sym + (Number.isInteger(k) ? k : k.toFixed(1)) + 'k';
  }
  return sym + v;
}

function buildBudgetTiers(locale: Locale) {
  const tiers = locale?.tiers;
  if (!tiers) return [];
  const { min, max, step } = locale.budget;
  return tiers.map((tier: any, i: number) => {
    const nextAt = tiers[i + 1]?.at ?? max;
    const low = Math.max(tier.at, min);
    const high = Math.min(nextAt, max);
    const mid = Math.round(Math.round((low + high) / 2) / step) * step;
    const rangeStr = i === tiers.length - 1
      ? `${fmtBudget(low, locale)}+`
      : `${fmtBudget(low, locale)}–${fmtBudget(high, locale)}`;
    return { label: tier.name, range: rangeStr, desc: tier.sub || '', value: Math.min(max, Math.max(min, mid)) };
  });
}

function HeroPreview({ product }: { product: ProductTypeConfig }) {
  return (
    <div className="home-preview-wrap">
      <div className="hpw-header">
        <span className="hpw-dot" /><span className="hpw-dot" /><span className="hpw-dot" />
        <span className="hpw-title">WhatToBuy · {product.label} Quiz</span>
      </div>
      <div className="hpw-chat">
        <div className="hpw-bubble hpw-user">
          <div className="hpv-overline">Question 3 of 7</div>
          <div className="hpv-question">What matters most about your <em>{product.label.toLowerCase()}</em>?</div>
          <div className="hpv-chips">
            <span className="hpv-chip selected">Top quality</span>
            <span className="hpv-chip">Value</span>
            <span className="hpv-chip">Design</span>
          </div>
        </div>
        <div className="hpw-bubble hpw-ai">
          <div className="hpw-ai-label"><span className="hpw-ai-dot" />Your match</div>
          <div className="hpr-phone-row">
            <div className="hpr-avatar" style={{ background: product.accentColor }}>{product.icon}</div>
            <div className="hpr-info">
              <div className="hpr-result-label">Your perfect match</div>
              <div className="hpr-result-sub">Tailored to you</div>
              <div className="hpr-meter-row">
                <div className="hpr-bar"><div style={{ width: '94%' }} /></div>
                <span className="hpr-pct">94%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Welcome({ name, setName, onStart, onStartWithBudget, T, locale, product }: {
  name: string;
  setName: (n: string) => void;
  onStart: () => void;
  onStartWithBudget: (value: number) => void;
  T: I18nStrings;
  locale: Locale;
  product: ProductTypeConfig;
}) {
  const inp = useRef<HTMLInputElement>(null);
  const fallbackFaqs = product.faqs?.[locale?.code] ?? product.faqs?.default ?? [];
  const [faqs, setFaqs] = useState<FAQ[]>(fallbackFaqs);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    if (!locale?.code) return;
    fetch(`/api/faq?locale=${locale.code}&product=${product.id}`)
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data?.faqs?.length) setFaqs(data.faqs); })
      .catch(() => { });
  }, [locale?.code, product.id]);

  const budgetTiers = buildBudgetTiers(locale);
  const country = locale?.country || 'your country';
  const editorPicks: EditorPick[] = product.topPicks?.[locale?.code] ?? product.topPicks?.default ?? [];

  return (
    <div className="welcome-layout">
    <main className="home">

      <section className="home-hero reveal" aria-labelledby="hero-heading">
        <div className="home-hero-text">
          <div className="home-pill">Free · 2 minutes · No sign-up</div>
          <h1 id="hero-heading" className="home-h1">
            {product.tagline}{' '}
            <span className="home-h1-accent">{product.heroSubtitle}</span>
          </h1>
          <p className="home-lede">
            Answer a few simple questions. We match you with <strong>1 perfect {product.label.toLowerCase()}</strong> plus
            2 close alternates — with clear, honest reasons.
            Built for {country} buyers, in your budget and language.
          </p>
          <div className="home-cta-row">
            <button className="btn primary" onClick={onStart}>
              {product.ctaLabel} <span className="arr">→</span>
            </button>
            <a className="btn home-how-link" href="#how-it-works">See how it works</a>
          </div>

          <div className="home-stats-strip">
            <div className="hss-item"><div className="hss-num">20K+</div><div className="hss-bold">products tracked</div><div className="hss-sub">Updated weekly.</div></div>
            <div className="hss-item"><div className="hss-num">7</div><div className="hss-bold">simple questions</div><div className="hss-sub">No tech jargon.</div></div>
            <div className="hss-item"><div className="hss-num">2<span className="hss-unit"> min</span></div><div className="hss-bold">to your match</div><div className="hss-sub">Skip hours of research.</div></div>
            <div className="hss-item"><div className="hss-num">{locale.symbol}0</div><div className="hss-bold">hidden costs</div><div className="hss-sub">100% free, no signup.</div></div>
          </div>
        </div>
        <div className="home-hero-right">
          <HeroPreview product={product} />
        </div>
      </section>

      <AdSlot slot="home-top" style={{ marginTop: 0 }} />

      <section id="how-it-works" className="home-section reveal" style={{ animationDelay: '80ms' }}>
        <h2 className="home-section-h2">How it works</h2>
        <p className="home-section-sub">Three steps. Plain English. No spec-sheet headaches.</p>
        <div className="home-steps-grid">
          {HOW_STEPS.map((s, i) => (
            <div className="home-step-card" key={i}>
              <div className="home-step-badge">{s.n}</div>
              <h3 className="home-step-title">{s.title}</h3>
              <p className="home-step-body">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {budgetTiers.length > 0 && (
        <section className="home-section reveal" style={{ animationDelay: '100ms' }}>
          <h2 className="home-section-h2">
            Best {product.pluralLabel.toLowerCase()} at every price in {country}
          </h2>
          <p className="home-section-sub">Tap your budget to start the quiz pre-set — or browse our editors&apos; top picks right now.</p>
          <div className="home-budget-grid">
            {budgetTiers.map((t, i) => {
              const pick = editorPicks[i];
              return (
                <button className="home-budget-card" key={i} onClick={() => onStartWithBudget(t.value)}>
                  <div className="btc-header">
                    <span className="btc-pill">{t.label.toUpperCase()}</span>
                  </div>
                  <div className="btc-range">{t.range}</div>
                  <div className="btc-desc">{t.desc}</div>
                  {pick && (
                    <div className="btc-pick">
                      <div className="btc-pick-avatar" style={{ background: pick.color }}>{pick.initial}</div>
                      <div className="btc-pick-info">
                        <span className="btc-pick-label">Editor&apos;s Pick</span>
                        <span className="btc-pick-name">{pick.name}</span>
                      </div>
                    </div>
                  )}
                  <div className="btc-cta">Start with this budget →</div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {editorPicks.length > 0 && (
        <section className="home-section reveal" style={{ animationDelay: '110ms' }}>
          <div className="ep-section-head">
            <div>
              <h2 className="home-section-h2">Best {product.pluralLabel.toLowerCase()} to buy in 2026</h2>
              <p className="home-section-sub">Hand-picked by our editors — updated for today&apos;s market.</p>
            </div>
            <button className="ep-start-cta" onClick={onStart}>
              Get my match <span className="arr">→</span>
            </button>
          </div>
          <div className="ep-list">
            {editorPicks.map((pick, i) => (
              <button className="ep-item" key={i} onClick={onStart}>
                <span className="ep-rank">{String(i + 1).padStart(2, '0')}</span>
                <span className="ep-avatar" style={{ background: pick.color }}>{pick.initial}</span>
                <span className="ep-body">
                  <span className="ep-name">{pick.name}</span>
                  {pick.why && <span className="ep-why">{pick.why}</span>}
                </span>
                <span className="ep-right">
                  {pick.tag && <span className="ep-tag">{pick.tag}</span>}
                  {pick.price && <span className="ep-price">{pick.price}</span>}
                </span>
                <span className="ep-arr">→</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <AdSlot slot="home-mid" />

      <section className="home-section reveal" style={{ animationDelay: '120ms' }}>
        <h2 className="home-section-h2">Why people trust us</h2>
        <p className="home-section-sub">Honest, free, fast — for everyone shopping for a {product.label.toLowerCase()}.</p>
        <div className="home-trust-grid">
          {TRUST_ITEMS.map((t, i) => (
            <div className="home-trust-card" key={i}>
              <div className="trust-icon">{t.icon}</div>
              <div>
                <div className="trust-title">{t.title}</div>
                <div className="trust-body">{t.body}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="home-section home-faq reveal" style={{ animationDelay: '140ms' }} aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="home-section-h2">{product.label} buying guide</h2>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <div
                className={`faq-item${openFaq === i ? ' open' : ''}`}
                key={i}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div className="faq-q">
                  <span>{f.q}</span>
                  <span className="faq-chevron">{openFaq === i ? '▴' : '▾'}</span>
                </div>
                {openFaq === i && <p className="faq-a">{f.a}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="home-cta-banner reveal" style={{ animationDelay: '160ms' }}>
        <h2 className="banner-h">Ready to find your {product.label.toLowerCase()}?</h2>
        <p className="banner-sub">2 minutes. A few questions. 1 honest recommendation.</p>
        <button className="btn primary banner-quiz-btn" onClick={onStart}>
          {product.ctaLabel} <span className="arr">→</span>
        </button>
      </section>

      <AdSlot slot="home-footer" />

    </main>

    <aside className="welcome-sidebar" aria-label="Sponsored">
      <div className="welcome-sidebar-inner">
        <AdSlot slot="sidebar-top" />
        <AdSlot slot="sidebar-mid" style={{ marginTop: 24 }} />
      </div>
    </aside>
    </div>
  );
}
