'use client';

import { useState, useEffect } from 'react';
import { I18nStrings } from '@/lib/i18n';
import type { ProductTypeConfig } from '@/lib/products';

export default function ThinkingScreen({ name, onDone, T, phonesReady, product, durationMs = 6000 }: {
  name: string;
  onDone?: () => void;
  T: I18nStrings;
  phonesReady: boolean;
  product?: ProductTypeConfig;
  durationMs?: number;
}) {
  const productPlural = product?.pluralLabel.toLowerCase() || 'products';
  const steps = (T?.thinkSteps || [
    'Reading your priorities',
    `Searching current ${productPlural}`,
    'Cross-checking reviews',
    'Scoring against your weights',
    'Writing up your shortlist',
  ]).map((label, i) => ({
    label: label.replace(/\bphones\b/gi, productPlural),
    code: (['PARSE', 'SEARCH', 'WEIGH', 'RANK', 'WRITE'] as any)[i] || '·',
  }));

  const [active, setActive] = useState(0);
  const [animDone, setAnimDone] = useState(false);

  useEffect(() => {
    const per = durationMs / steps.length;
    const ids: ReturnType<typeof setTimeout>[] = [];
    for (let i = 1; i < steps.length; i++) {
      ids.push(setTimeout(() => setActive(i), i * per));
    }
    ids.push(setTimeout(() => {
      setAnimDone(true);
      onDone?.();
    }, durationMs));
    return () => ids.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="thinking reveal">
      <div className="overline">{T?.thinkOver || 'Working on it'}</div>
      <h2>
        {T?.thinkH || 'Putting together your shortlist'}
        {name ? <>, <em>{name}</em></> : null}.
      </h2>
      <div className="steps">
        {steps.map((s, i) => (
          <div key={i} className={`think-step ${i < active ? 'done' : i === active ? 'active' : ''}`}>
            <span className="idx">{String(i + 1).padStart(2, '0')}</span>
            <span className="label">{s.label}</span>
            <span className="status">
              {i < active ? '✓ done' : i === active ? '· · ·' : s.code}
            </span>
          </div>
        ))}
      </div>

      {animDone && !phonesReady && (
        <div className="thinking-wait">
          <span className="thinking-wait-dot" />
          Finalising your match — almost there
        </div>
      )}
    </div>
  );
}
