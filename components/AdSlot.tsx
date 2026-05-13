'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    WTB_ADS?: { client?: string; slots?: Record<string, string> };
    adsbygoogle?: any[];
  }
}

const PUBLISHER_ID = 'ca-pub-9043155853342880';

export default function AdSlot({ slot, className = '', style = {} }: { slot: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const pushed = useRef(false);

  const adConfig = typeof window !== 'undefined' ? window.WTB_ADS : undefined;
  const adClient = adConfig?.client ?? PUBLISHER_ID;
  const adSlotId  = adConfig?.slots?.[slot];

  useEffect(() => {
    if (!ref.current || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (_) {}
  }, []);

  return (
    <div
      ref={ref}
      className={`ad-slot ad-slot-${slot} ${className}`}
      style={style}
      aria-label="Advertisement"
    >
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={adClient}
        {...(adSlotId ? { 'data-ad-slot': adSlotId } : { 'data-ad-format': 'auto', 'data-full-width-responsive': 'true' })}
      />
    </div>
  );
}
