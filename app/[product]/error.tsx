'use client';

import Link from 'next/link';

export default function ProductError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="shell">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px', padding: '48px 24px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'monospace', fontSize: '13px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-mute)' }}>
          — AI temporarily unavailable
        </div>
        <h2 style={{ fontSize: '40px', fontWeight: 500, letterSpacing: '-0.02em', margin: 0 }}>
          We&apos;re switching providers.
        </h2>
        <p style={{ fontSize: '16px', color: 'var(--ink-soft)', maxWidth: '460px', lineHeight: 1.65, margin: 0 }}>
          Our primary AI is busy. Hit retry — we&apos;ll automatically use a backup and still give you great picks.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={reset}
            style={{ background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: '8px', padding: '13px 28px', fontSize: '15px', fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            Retry →
          </button>
          <Link
            href="/"
            style={{ background: 'var(--paper-deep)', color: 'var(--ink)', border: '1px solid var(--rule)', borderRadius: '8px', padding: '13px 28px', fontSize: '15px', fontWeight: 500, textDecoration: 'none' }}
          >
            ← All products
          </Link>
        </div>
      </div>
    </div>
  );
}
