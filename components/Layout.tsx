'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Locale } from '@/lib/locales';
import { I18nStrings } from '@/lib/i18n';
import type { NavItem, ProductTypeConfig } from '@/lib/products';

const DEFAULT_NAV: NavItem[] = [
  { label: 'Find your match', icon: '◎', active: true },
  { label: 'Compare',         icon: '⊟' },
  { label: 'Browse by brand', icon: '◈' },
  { label: 'Best of 2026',    icon: '★' },
];

function HamburgerDrawer({ open, onClose, onStart, navItems, productLabel }: {
  open: boolean;
  onClose: () => void;
  onStart?: () => void;
  navItems: NavItem[];
  productLabel?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open, onClose]);

  return (
    <>
      <div className={`drawer-backdrop${open ? ' open' : ''}`} onClick={onClose} aria-hidden="true" />
      <nav className={`drawer${open ? ' open' : ''}`} aria-label="Site navigation">
        <div className="drawer-head">
          <div className="drawer-wordmark">What<span> to </span>Buy</div>
          <button className="drawer-close" onClick={onClose} aria-label="Close menu">✕</button>
        </div>

        {productLabel && (
          <Link href="/" className="drawer-product-switcher" onClick={onClose}>
            <span className="dps-current">{productLabel}</span>
            <span className="dps-switch">Switch product →</span>
          </Link>
        )}

        <ul className="drawer-nav">
          {navItems.map((item, i) => (
            <li key={i}>
              {item.active ? (
                <button className="drawer-item active" onClick={() => { onClose(); onStart?.(); }}>
                  <span className="di-icon">{item.icon}</span>
                  <span className="di-label">{item.label}</span>
                  <span className="di-arr">→</span>
                </button>
              ) : (
                <div className="drawer-item disabled">
                  <span className="di-icon">{item.icon}</span>
                  <span className="di-label">{item.label}</span>
                  <span className="di-badge">Coming soon</span>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="drawer-foot">
          <span>© WhatToBuy 2026</span>
          <span>Free · No signup</span>
        </div>
      </nav>
    </>
  );
}

export function Wordmark() {
  return (
    <div className="wordmark">
      <span className="wm-cap">W</span><span className="wm-rest">hat</span><span className="wm-cap">T</span><span className="wm-rest">o</span><span className="wm-cap">B</span><span className="wm-rest">uy</span>
    </div>
  );
}

export function TopBar({ stage, locale, T, onHome, theme, onThemeToggle, topStatus, product }: {
  stage: string;
  locale: Locale;
  T: I18nStrings;
  onHome: () => void;
  theme: string;
  onThemeToggle: () => void;
  topStatus: string | null;
  product?: ProductTypeConfig;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navItems = product?.navItems ?? DEFAULT_NAV;

  return (
    <>
      <HamburgerDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onStart={onHome}
        navItems={navItems}
        productLabel={product?.label}
      />
      <header className="topbar">
        <div className="topbar-left">
          <button
            className={`topbar-hamburger${drawerOpen ? ' active' : ''}`}
            aria-label="Open menu"
            onClick={() => setDrawerOpen(v => !v)}
          >
            <span /><span /><span />
          </button>
          <Link href="/" className="wordmark-btn" aria-label="WhatToBuy — home">
            <Wordmark />
          </Link>
          {product && (
            <span className="product-crumb" style={{ borderColor: product.accentColor }}>
              <span className="product-crumb-icon" style={{ color: product.accentColor }}>{product.icon}</span>
              {product.label}
            </span>
          )}
        </div>

        <div className="meta">
          {topStatus && (
            <span className={`meta-status stage-${stage}`}>
              <span className="dot" />{topStatus}
            </span>
          )}

          <button
            className="theme-toggle"
            onClick={onThemeToggle}
            aria-label={theme === 'midnight' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'midnight' ? '◐' : '◑'}
          </button>

          <span className="locale-badge">
            <span className="locale-dot" />
            <span suppressHydrationWarning>{locale.country} · {locale.currency}</span>
          </span>
        </div>
      </header>
    </>
  );
}

export function RightAd() { return null; }

export function BottomBar() {
  return (
    <footer className="bottombar">
      <div className="credits">
        <span>© WhatToBuy 2026</span>
        <span>Editorial Standards</span>
        <span>Privacy</span>
      </div>
    </footer>
  );
}
