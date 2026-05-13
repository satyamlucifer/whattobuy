import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'WhatToBuy — Find the Best Phone, Laptop & Electronics in 2 Minutes';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OGImage() {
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
        {/* Wordmark */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0px', marginBottom: '28px' }}>
          <span style={{ fontSize: 88, fontWeight: 800, color: '#2153C8', letterSpacing: '-3px' }}>W</span>
          <span style={{ fontSize: 72, fontWeight: 500, color: '#3A3F48', letterSpacing: '-2px' }}>hat</span>
          <span style={{ fontSize: 88, fontWeight: 800, color: '#2153C8', letterSpacing: '-3px' }}>T</span>
          <span style={{ fontSize: 72, fontWeight: 500, color: '#3A3F48', letterSpacing: '-2px' }}>o</span>
          <span style={{ fontSize: 88, fontWeight: 800, color: '#2153C8', letterSpacing: '-3px' }}>B</span>
          <span style={{ fontSize: 72, fontWeight: 500, color: '#3A3F48', letterSpacing: '-2px' }}>uy</span>
        </div>

        {/* Tagline */}
        <div style={{ fontSize: 32, color: '#4B5563', textAlign: 'center', maxWidth: '800px', lineHeight: 1.4, marginBottom: '40px' }}>
          Find the right phone, laptop, TV & more — in 2 minutes. Free, no signup.
        </div>

        {/* Pills */}
        <div style={{ display: 'flex', gap: '16px' }}>
          {['◎ Phones', '⊞ Laptops', '▲ TVs', '♪ Earbuds', '⌗ Appliances'].map(label => (
            <div key={label} style={{
              background: '#EEF2FF', color: '#2153C8', borderRadius: '999px',
              padding: '10px 22px', fontSize: '20px', fontWeight: 500,
            }}>
              {label}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ position: 'absolute', bottom: '36px', fontSize: '18px', color: '#9CA3AF' }}>
          whattobuy.app · AI-powered · Built for India
        </div>
      </div>
    ),
    { ...size }
  );
}
