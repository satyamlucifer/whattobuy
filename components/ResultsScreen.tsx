'use client';

import React, { useState, useEffect } from 'react';
import { Locale } from '@/lib/locales';
import { I18nStrings } from '@/lib/i18n';
import type { ProductTypeConfig } from '@/lib/products';
import AdSlot from './AdSlot';

interface ProductResult {
  id?: string;
  name: string;
  brand: string;
  match: number;
  reasoning: string;
  price_usd?: number;
  price_local?: number;
  image_url?: string;
  amazon_url?: string;
  brand_url?: string;
  specs?: Record<string, string>;
  strengths?: string[];
  tradeoffs?: string[];
}

function ResultsShimmer() {
  return (
    <div className="results-shimmer">
      <div className="shimmer-head">
        <div className="shimmer-block shimmer" style={{ width: 180, height: 13 }} />
        <div className="shimmer-block shimmer" style={{ width: 320, height: 44, marginTop: 8 }} />
      </div>
      <div className="shimmer-hero">
        <div className="shimmer-block shimmer" style={{ width: 220, height: 320, flexShrink: 0 }} />
        <div className="shimmer-hero-info">
          <div className="shimmer-block shimmer" style={{ width: 80, height: 22 }} />
          <div className="shimmer-block shimmer" style={{ width: 260, height: 36, marginTop: 10 }} />
          <div className="shimmer-block shimmer" style={{ width: 100, height: 14, marginTop: 6 }} />
          <div className="shimmer-block shimmer" style={{ width: '100%', height: 72, marginTop: 14 }} />
          <div className="shimmer-block shimmer" style={{ width: 120, height: 32, marginTop: 14, borderRadius: 999 }} />
        </div>
      </div>
      <div className="shimmer-alts">
        <div className="shimmer-block shimmer" style={{ flex: 1, height: 200 }} />
        <div className="shimmer-block shimmer" style={{ flex: 1, height: 200 }} />
      </div>
    </div>
  );
}

function localPrice(p: ProductResult, locale: Locale): string {
  const amount = p.price_local || Math.round((p.price_usd || 0) * (locale.rate || 1));
  if (locale.code === 'IN') {
    const s = Math.round(amount).toString();
    if (s.length <= 3) return locale.symbol + s;
    const last3 = s.slice(-3);
    const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    return locale.symbol + rest + ',' + last3;
  }
  return locale.symbol + Math.round(amount).toLocaleString();
}

const BRAND_COLORS: Record<string, [string, string]> = {
  APPLE:    ['#1d1d1f', '#3a3a3c'],
  SAMSUNG:  ['#1428a0', '#1e40af'],
  GOOGLE:   ['#1a73e8', '#1558d6'],
  ONEPLUS:  ['#cc0000', '#991111'],
  XIAOMI:   ['#ff6900', '#cc5500'],
  REALME:   ['#e8a000', '#b87a00'],
  POCO:     ['#c9a227', '#a07800'],
  NOTHING:  ['#1a1a1a', '#2e2e2e'],
  MOTOROLA: ['#004b97', '#003570'],
  SONY:     ['#003087', '#002060'],
  ASUS:     ['#005aff', '#003fcc'],
  VIVO:     ['#415fff', '#2030cc'],
  OPPO:     ['#1e2a4a', '#151e38'],
  NOKIA:    ['#005aff', '#0043cc'],
  IQOO:     ['#0a0a2e', '#1a1a5e'],
  HONOR:    ['#cc0033', '#990022'],
  TECNO:    ['#006699', '#004d77'],
  INFINIX:  ['#cc3300', '#992200'],
};

function PhonePlaceholder({ phone, size }: { phone: ProductResult; size: string }) {
  const brand = (phone.brand || '').toUpperCase();
  const [c1, c2] = BRAND_COLORS[brand] || ['#1e293b', '#0f172a'];
  return (
    <div
      className={`phone-placeholder ${size}`}
      style={{ background: `linear-gradient(150deg, ${c1} 0%, ${c2} 100%)` }}
    >
      <div className="pp-circle">
        <span className="pp-letter">{brand.charAt(0) || '?'}</span>
      </div>
      <span className="pp-brand">{brand}</span>
      <span className="pp-name">{phone.name}</span>
    </div>
  );
}

function PhoneImage({ phone, rank, size = 'hero' }: { phone: ProductResult; rank: number; size?: string }) {
  const [imageUrl, setImageUrl] = useState(phone.image_url || '');
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (imageUrl || !phone.name) return;
    const q = encodeURIComponent(`${phone.brand} ${phone.name}`);
    fetch(`/api/product-image?q=${q}`)
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d?.url) { setImageUrl(d.url); setFailed(false); } })
      .catch(() => {});
  }, [phone.name, phone.brand, imageUrl]);

  const showImg = imageUrl && !failed;

  return (
    <div className={`phone-img-wrap ${size}`} data-rank={String(rank).padStart(2, '0')}>
      {showImg ? (
        <img
          src={imageUrl}
          alt={phone.name}
          className={loaded ? 'loaded' : ''}
          onLoad={() => setLoaded(true)}
          onError={() => { setFailed(true); setImageUrl(''); }}
        />
      ) : (
        <PhonePlaceholder phone={phone} size={size} />
      )}
    </div>
  );
}

function amazonSearchUrl(name: string, locale: Locale): string {
  const host = ({
    IN: 'www.amazon.in',
    GB: 'www.amazon.co.uk',
    AU: 'www.amazon.com.au',
    EU: 'www.amazon.de',
    US: 'www.amazon.com',
  } as Record<string, string>)[locale.code] || 'www.amazon.com';
  return `https://${host}/s?k=${encodeURIComponent(name)}`;
}

function formatSpecLabel(key: string): string {
  return key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function SpecGrid({ specs }: { specs?: Record<string, string> }) {
  const entries = Object.entries(specs || {}).filter(([, value]) => value).slice(0, 6);
  if (!entries.length) return null;
  return (
    <div className="quick-specs">
      {entries.map(([key, value]) => (
        <span key={key}><b>{formatSpecLabel(key)}</b>{value}</span>
      ))}
    </div>
  );
}

function BuyButtons({ phone, locale }: { phone: ProductResult; locale: Locale }) {
  const amazon = phone.amazon_url || amazonSearchUrl(phone.name, locale);
  const brand  = phone.brand_url || null;
  return (
    <div className="buy-buttons">
      <a href={amazon} target="_blank" rel="noopener noreferrer" className="buy-btn amazon">
        Amazon
      </a>
      {brand && (
        <a href={brand} target="_blank" rel="noopener noreferrer" className="buy-btn brand">
          Official Store
        </a>
      )}
    </div>
  );
}

function PhoneModal({ phone, rank, locale, onClose }: { phone: ProductResult; rank: number; locale: Locale; onClose: () => void }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        <div className="modal-inner">
          <div className="modal-img-col">
            <PhoneImage phone={phone} rank={rank} size="modal" />
            <div className="modal-rank-badge">#{String(rank).padStart(2, '0')}</div>
          </div>
          <div className="modal-info">
            <div className="modal-header-row">
              <div className="modal-match-group">
                <span className="modal-tag">Match</span>
                <span className="modal-match-pct">{phone.match}%</span>
                <div className="modal-match-bar">
                  <div style={{ width: `${phone.match}%` }} />
                </div>
              </div>
            </div>
            <h2 className="modal-name">{phone.name}</h2>
            <div className="modal-brand-price-row">
              <span className="modal-brand">{phone.brand}</span>
              <span className="modal-price">{localPrice(phone, locale)}</span>
            </div>
            <p className="modal-reasoning">{phone.reasoning}</p>

            <SpecGrid specs={phone.specs} />

            <div className="modal-proscons">
              <div>
                <h5>+ Strengths</h5>
                <ul>{(phone.strengths || []).map((s, i) => <li key={i}>{s}</li>)}</ul>
              </div>
              <div>
                <h5>— Trade-offs</h5>
                <ul>{(phone.tradeoffs || []).map((t, i) => <li key={i}>{t}</li>)}</ul>
              </div>
            </div>

            <BuyButtons phone={phone} locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ResultsScreen({ name, phones, locale, onRestart, onRefine, T, product }: {
  name: string;
  phones: ProductResult[];
  locale: Locale;
  onRestart: () => void;
  onRefine: () => void;
  T: I18nStrings;
  product: ProductTypeConfig;
}) {
  const [expandedAlts, setExpandedAlts] = useState<Set<number>>(new Set());
  const [modal, setModal] = useState<{ phone: ProductResult; rank: number } | null>(null);
  const [shimmer, setShimmer] = useState(true);
  const [shared, setShared] = useState(false);

  const toggleAlt = (i: number) => setExpandedAlts(prev => {
    const next = new Set(prev);
    if (next.has(i)) next.delete(i); else next.add(i);
    return next;
  });

  useEffect(() => {
    const t = setTimeout(() => setShimmer(false), 500);
    return () => clearTimeout(t);
  }, []);

  const shareResult = async (hero: ProductResult) => {
    const url = `https://whattobuy.app/${product.id}`;
    const text = `I found my perfect ${product.label.toLowerCase()} with WhatToBuy: ${hero.name} (${hero.match}% match)!\n\nTry it free →`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `My ${product.label} Match — WhatToBuy`, text, url });
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setShared(true);
        setTimeout(() => setShared(false), 2500);
      }
    } catch { /* user cancelled */ }
  };

  if (shimmer) return <div className="canvas results-canvas"><ResultsShimmer /></div>;

  if (!phones || phones.length === 0) {
    return (
      <div className="canvas">
        <div className="results-head reveal">
          <div>
            <div className="pre">— Let&apos;s adjust</div>
            <h2>Nothing quite matched.</h2>
          </div>
          <div className="restart" onClick={onRestart}>← Start over</div>
        </div>
        <p style={{ fontSize: 15, color: 'var(--ink-soft)', maxWidth: 540, lineHeight: 1.6 }}>
          Your brand exclusions, budget, or OS filter left nothing standing.
          Try loosening one constraint — or start fresh and we&apos;ll find something.
        </p>
        <button className="btn primary" style={{ marginTop: 8 }} onClick={onRestart}>
          Try again →
        </button>
      </div>
    );
  }

  const hero = phones[0];
  const alts = phones.slice(1, 3);

  return (
    <div className="results-with-sidebar">
    <div className="canvas results-canvas">
      {modal && (
        <PhoneModal
          phone={modal.phone}
          rank={modal.rank}
          locale={locale}
          onClose={() => setModal(null)}
        />
      )}

      {/* ── Header ── */}
      <div className="results-head reveal">
          <div>
            <div className="pre">— For {name || 'you'} · prices in {locale.currency}</div>
          <h2>The {product.label.toLowerCase()} we&apos;d <em>hand you</em>.</h2>
        </div>
        <div className="restart" onClick={onRefine}>← Refine</div>
      </div>

      {/* ── Hero phone ── */}
      <div className="hero-card reveal" style={{ animationDelay: '100ms' }}>
        <div
          className="hero-img-col"
          title="Click for full details"
          onClick={() => setModal({ phone: hero, rank: 1 })}
        >
          <PhoneImage phone={hero} rank={1} size="hero" />
          <div className="img-hint">Full details →</div>
        </div>

        <div className="hero-info">
          <div className="hero-tag-row">
            <span className="match-badge">{hero.match}% match</span>
            <span className="tag-label">Top Pick</span>
          </div>
          <h3 className="hero-name">{hero.name}</h3>
          <div className="hero-brand">{hero.brand}</div>
          <p className="hero-reasoning">{hero.reasoning}</p>

          <div className="hero-price-row">
            <span className="hero-price">{localPrice(hero, locale)}</span>
            <div className="match-meter">
              <div className="bar"><div style={{ width: hero.match + '%' }} /></div>
              <b>{hero.match}%</b>
            </div>
          </div>

          <SpecGrid specs={hero.specs} />

          <div className="proscons-compact">
            <div className="pc-col">
              <h5>+ {T?.strengths || 'Strengths'}</h5>
              <ul>{(hero.strengths || []).map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
            <div className="pc-col">
              <h5>— {T?.tradeoffs || 'Trade-offs'}</h5>
              <ul>{(hero.tradeoffs || []).map((c, i) => <li key={i}>{c}</li>)}</ul>
            </div>
          </div>

          <div className="hero-actions-row">
            <BuyButtons phone={hero} locale={locale} />
            <button className="btn-detail" onClick={() => setModal({ phone: hero, rank: 1 })}>
              Full details →
            </button>
            <button className="btn-share" onClick={() => shareResult(hero)} title="Share your match">
              {shared ? '✓ Copied!' : '↗ Share'}
            </button>
          </div>
        </div>
      </div>

      {/* ── Also consider ── */}
      {alts.length > 0 && (
        <div className="alts-section reveal" style={{ animationDelay: '200ms' }}>
          <h4 className="alts-head">— Also consider</h4>
          <div className="alts-grid">
            {alts.map((p, i) => {
              const rank = i + 2;
              const open = expandedAlts.has(i);
              return (
                <div className={`alt-card${open ? ' expanded' : ''}`} key={p.id || i}>

                  <div
                    className="alt-img-area"
                    onClick={() => setModal({ phone: p, rank })}
                    title="Click for full details"
                  >
                    <PhoneImage phone={p} rank={rank} size="alt" />
                    <div className="alt-img-hint">Full details →</div>
                  </div>

                  <div className="alt-body">
                    <div className="alt-rank-num">{String(rank).padStart(2, '0')}</div>
                    <div className="alt-name-row">
                      <span className="alt-name">{p.name}</span>
                      <span className="alt-match-pct">{p.match}%</span>
                    </div>
                    <div className="alt-meta-row">
                      <span className="alt-brand">{p.brand}</span>
                      <span className="alt-price">{localPrice(p, locale)}</span>
                    </div>
                    <p className="alt-reasoning">{p.reasoning}</p>
                  </div>

                  <button
                    className="alt-expand-row"
                    onClick={() => toggleAlt(i)}
                    aria-expanded={open}
                  >
                    <span>{open ? 'Hide details' : 'See specs & more'}</span>
                    <span>{open ? '▴' : '▾'}</span>
                  </button>

                  {open && (
                    <div className="alt-expanded">
                      <SpecGrid specs={p.specs} />
                      <div className="proscons-compact">
                        <div className="pc-col">
                          <h5>+ Strengths</h5>
                          <ul>{(p.strengths || []).map((s, idx) => <li key={idx}>{s}</li>)}</ul>
                        </div>
                        <div className="pc-col">
                          <h5>— Trade-offs</h5>
                          <ul>{(p.tradeoffs || []).map((t, idx) => <li key={idx}>{t}</li>)}</ul>
                        </div>
                      </div>
                      <div className="alt-expanded-foot">
                        <BuyButtons phone={p} locale={locale} />
                        <button className="btn-detail" onClick={() => setModal({ phone: p, rank })}>
                          Full details →
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>

    <aside className="page-sidebar">
      <div className="page-sidebar-inner">
        <AdSlot slot="sidebar-top" />
        <AdSlot slot="sidebar-mid" style={{ marginTop: 24 }} />
      </div>
    </aside>
    </div>
  );
}
