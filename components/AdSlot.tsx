'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    WTB_ADS?: { client?: string; slots?: Record<string, string> };
    adsbygoogle?: any[];
  }
}

export default function AdSlot({ slot, className = '', style = {} }: { slot: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);

  const adConfig = typeof window !== 'undefined' ? window.WTB_ADS : undefined;
  const adClient = adConfig?.client;
  const adSlotId  = adConfig?.slots?.[slot];

  useEffect(() => {
    if (!adClient || !adSlotId || !ref.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (_) {}
  }, [adClient, adSlotId]);

  if (!adClient || !adSlotId) return null;

  return (
    <div
      ref={ref}
      className={`ad-slot ad-slot-${slot} ${className}`}
      style={style}
      aria-label="Advertisement"
    >
      <div className="ad-slot-label">Advertisement</div>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={adClient}
        data-ad-slot={adSlotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
