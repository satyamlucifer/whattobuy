'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { listProductTypes } from '@/lib/products';
import type { ProductTypeConfig } from '@/lib/products';

const TRENDING = [
  'Best camera phone under ₹30,000',
  'Phones with longest battery life',
  '5G phones under ₹20,000',
  'Best gaming phone 2026',
];

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
  </svg>
);

const TrendIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
  </svg>
);

export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const products = listProductTypes();

  const filtered: ProductTypeConfig[] = query.length > 0
    ? products.filter(p =>
        p.label.toLowerCase().includes(query.toLowerCase()) ||
        p.shortPitch.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.pluralLabel.toLowerCase().includes(query.toLowerCase())
      )
    : products.slice(0, 6);

  const close = useCallback(() => { setOpen(false); setQuery(''); }, []);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, close]);

  const openSearch = () => {
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 40);
  };

  const navigate = (productId: string) => {
    router.push(`/${productId}`);
    close();
  };

  return (
    <div className="global-search" ref={containerRef}>
      {!open ? (
        <button className="gs-trigger" onClick={openSearch} aria-label="Search products">
          <span className="gs-trigger-icon"><SearchIcon /></span>
          <span className="gs-trigger-placeholder">Search phones, brands, deals…</span>
        </button>
      ) : (
        <div className="gs-input-wrap">
          <span className="gs-icon"><SearchIcon /></span>
          <input
            ref={inputRef}
            className="gs-input"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search phones, brands, deals…"
            autoComplete="off"
          />
          <button className="gs-close" onClick={close} aria-label="Close search">✕</button>
        </div>
      )}

      {open && (
        <div className="gs-dropdown" role="listbox">
          {!query && (
            <>
              <div className="gs-section-label">Trending Searches</div>
              <div className="gs-trends">
                {TRENDING.map((t, i) => (
                  <button key={i} className="gs-trend-chip" onClick={() => setQuery(t)}>
                    <TrendIcon />{t}
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="gs-section-label">{query ? 'Results' : 'Popular Right Now'}</div>

          {filtered.length > 0 ? (
            <div className="gs-list">
              {filtered.map(p => (
                <button key={p.id} className="gs-item" onClick={() => navigate(p.id)} role="option">
                  <span className="gs-item-avatar" style={{ background: p.accentColor }}>{p.icon}</span>
                  <span className="gs-item-body">
                    <span className="gs-item-name">{p.label}</span>
                    <span className="gs-item-sub">{p.shortPitch}</span>
                  </span>
                  <span className="gs-item-arr">→</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="gs-empty">No products found for &ldquo;{query}&rdquo;</div>
          )}

          {!query && (
            <div className="gs-footer">
              See all {products.length} product categories →
            </div>
          )}
        </div>
      )}
    </div>
  );
}
