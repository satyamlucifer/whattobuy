import { ImageResponse } from 'next/og';
import { PRODUCT_TYPES } from '@/lib/products';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OGImage({ params }: { params: Promise<{ product: string }> }) {
  const { product } = await params;
  const cfg = PRODUCT_TYPES[product];
  if (!cfg) return new Response('Not found', { status: 404 });

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          background: 'linear-gradient(135deg, #ffffff 0%, #f0f4ff 100%)',
          fontFamily: 'system-ui, sans-serif',
          padding: '60px',
        }}
      >
        {/* Product icon */}
        <div style={{
          width: '120px', height: '120px', borderRadius: '28px',
          background: cfg.accentColor, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          fontSize: '60px', marginBottom: '32px',
          boxShadow: `0 20px 60px -10px ${cfg.accentColor}66`,
        }}>
          {cfg.icon}
        </div>

        {/* Headline */}
        <div style={{ fontSize: 60, fontWeight: 800, color: '#111827', textAlign: 'center', letterSpacing: '-2px', lineHeight: 1.1, marginBottom: '20px' }}>
          Best {cfg.label} to Buy
        </div>
        <div style={{ fontSize: 36, fontWeight: 500, color: cfg.accentColor, marginBottom: '28px' }}>
          India 2026 — Personalised in 2 minutes
        </div>

        {/* Sub */}
        <div style={{ fontSize: 24, color: '#6B7280', textAlign: 'center', maxWidth: '700px', lineHeight: 1.4 }}>
          {cfg.shortPitch}
        </div>

        {/* Footer */}
        <div style={{ position: 'absolute', bottom: '36px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '20px', color: '#9CA3AF' }}>
          <span style={{ fontWeight: 700, color: '#2153C8' }}>WhatToBuy</span>
          <span>·</span>
          <span>Free · AI-powered · No signup</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
