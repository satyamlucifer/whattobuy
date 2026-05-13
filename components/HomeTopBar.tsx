'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { productsByCategory } from '@/lib/products';
import { getStoredTheme, saveTheme, applyTheme, type Theme } from '@/lib/theme';
import GlobalSearch from './GlobalSearch';

function HomeDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const groups = productsByCategory();

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open, onClose]);

  return (
    <>
      <div className={`drawer-backdrop${open ? ' open' : ''}`} onClick={onClose} aria-hidden="true" />
      <nav className={`drawer${open ? ' open' : ''}`} aria-label="Product directory">
        <div className="drawer-head">
          <div className="drawer-wordmark">What<span> to </span>Buy</div>
          <button className="drawer-close" onClick={onClose} aria-label="Close menu">✕</button>
        </div>

        <div className="drawer-home-scroll">
          {groups.map((group) => (
            <div key={group.category} className="drawer-category">
              <div className="drawer-category-label">{group.label}</div>
              <ul className="drawer-nav">
                {group.products.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/${p.id}`}
                      className="drawer-item"
                      onClick={onClose}
                    >
                      <span className="di-icon" style={{ color: p.accentColor }}>{p.icon}</span>
                      <span className="di-label">{p.label}</span>
                      <span className="di-arr">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="drawer-foot">
          <span>© WhatToBuy 2026</span>
          <span>Free · No signup</span>
        </div>
      </nav>
    </>
  );
}

export default function HomeTopBar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const stored = getStoredTheme();
    setTheme(stored);
    applyTheme(stored);
  }, []);

  return (
    <>
      <HomeDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <header className="topbar">
        <div className="topbar-left">
          <button
            className={`topbar-hamburger${drawerOpen ? ' active' : ''}`}
            aria-label="Open menu"
            onClick={() => setDrawerOpen(v => !v)}
          >
            <span /><span /><span />
          </button>
          <Link href="/" className="wordmark-btn" aria-label="WhatToBuy home">
            <div className="wordmark">
              <span className="wm-cap">W</span><span className="wm-rest">hat</span><span className="wm-cap">T</span><span className="wm-rest">o</span><span className="wm-cap">B</span><span className="wm-rest">uy</span>
            </div>
          </Link>
          <span className="home-topbar-pill">Product finder</span>
        </div>

        <GlobalSearch />

        <div className="meta">
          <button
            className="theme-toggle"
            onClick={() => setTheme(t => {
              const next: Theme = t === 'midnight' ? 'light' : 'midnight';
              saveTheme(next);
              return next;
            })}
            aria-label={theme === 'midnight' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'midnight' ? '◐' : '◑'}
          </button>

          <nav className="home-topbar-nav" aria-label="Quick links">
            <Link href="/mobile">Mobile</Link>
            <Link href="/laptop">Laptop</Link>
            <Link href="/tv">TV</Link>
            <Link href="/refrigerator">Fridge</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
