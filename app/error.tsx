'use client';

import Link from 'next/link';

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="shell">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px', padding: '48px 24px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'monospace', fontSize: '13px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-mute)' }}>
          Something went wrong
        </div>
        <h1 style={{ fontSize: '48px', fontWeight: 500, letterSpacing: '-0.02em', margin: 0 }}>
          We hit a snag.
        </h1>
        <p style={{ fontSize: '16px', color: 'var(--ink-soft)', maxWidth: '480px', lineHeight: 1.6, margin: 0 }}>
          Our AI had a moment. Your answers are safe — click retry and we&apos;ll try a different provider.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={reset}
            style={{ background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: '8px', padding: '13px 28px', fontSize: '15px', fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            Try again →
          </button>
          <Link
            href="/"
            style={{ background: 'var(--paper-deep)', color: 'var(--ink)', border: '1px solid var(--rule)', borderRadius: '8px', padding: '13px 28px', fontSize: '15px', fontWeight: 500, textDecoration: 'none' }}
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
