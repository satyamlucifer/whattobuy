'use client';

import { useRef, useEffect } from 'react';
import type { ProductTypeConfig } from '@/lib/products';

export default function QuizStart({ name, setName, onStart, onBack, product }: {
  name: string;
  setName: (n: string) => void;
  onStart: () => void;
  onBack?: () => void;
  product: ProductTypeConfig;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') onStart();
  };

  const STATS = [
    { num: '20K', label: `${product.pluralLabel} in scope`, desc: `Every current ${product.label.toLowerCase()} — from budget picks to flagships.` },
    { num: '7',   label: 'Questions',                       desc: `No spec-sheet headaches. Just how you'll actually use your ${product.label.toLowerCase()}.` },
    { num: '2',   unit: 'min', label: 'Then your match',    desc: 'One top pick. Two close alternates. Clear reasons for each.' },
  ];

  return (
    <div className="quiz-start reveal">
      <div className="qs-left">
        {onBack && (
          <button className="qs-back-btn" onClick={onBack}>← Back</button>
        )}
        <div className="qs-overline">Your guide to a better {product.label.toLowerCase()}</div>
        <h1 className="qs-heading">
          Don&apos;t pick a {product.label.toLowerCase()}.{' '}
          <span className="qs-accent">Get matched to one.</span>
        </h1>
        <p className="qs-lede">
          A few short questions. Two minutes. One {product.label.toLowerCase()} we&apos;d actually hand you —
          plus two close alternates and the honest reason behind each pick.
        </p>

        <div className="qs-name-block">
          <label className="qs-name-label" htmlFor="qs-name-input">
            Before we begin — what should we call you?
          </label>
          <input
            ref={inputRef}
            id="qs-name-input"
            className="qs-name-input"
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Your name"
            maxLength={32}
            autoComplete="given-name"
          />
          <p className="qs-name-hint">
            We only use this on this page — to make your shortlist feel like yours.
          </p>
        </div>

        <div className="qs-actions">
          <button className="qs-begin-btn" onClick={onStart}>
            Begin the questions <span className="arr">→</span>
          </button>
          <span className="qs-enter-hint"><kbd>ENTER</kbd> to start</span>
        </div>
      </div>

      <div className="qs-right">
        {STATS.map((s, i) => (
          <div className="qs-stat" key={i}>
            <div className="qs-stat-num">
              {s.num}{s.unit && <span className="qs-unit"> {s.unit}</span>}
            </div>
            <div className="qs-stat-label">— {s.label}</div>
            <p className="qs-stat-desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
