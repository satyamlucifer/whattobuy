'use client';

import { useRef } from 'react';
import React from 'react';
import { Locale } from '@/lib/locales';
import { Question, QuestionOption } from '@/lib/questions';

function PhoneGlyph({ kind }: { kind: string }) {
  const sizes: any = { compact: { w: 38, h: 76 }, balanced: { w: 48, h: 90 }, large: { w: 56, h: 104 } };
  const s = sizes[kind] || sizes.balanced;
  return (
    <svg width={s.w} height={s.h} viewBox={`0 0 ${s.w} ${s.h}`} fill="none">
      <rect x="1.5" y="1.5" width={s.w - 3} height={s.h - 3} rx="7" stroke="currentColor" strokeWidth="1.5" />
      <rect x="7" y="10" width={s.w - 14} height={s.h - 20} rx="2" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
      <rect x={s.w / 2 - 8} y="5" width="16" height="2.5" rx="1.25" fill="currentColor" opacity="0.35" />
      <circle cx={s.w / 2} cy={s.h - 5.5} r="2" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function ChipsMulti({ question, value, onChange }: { question: Question; value: any; onChange: (v: any) => void }) {
  const arr: string[] = value || [];
  const toggle = (v: string) => {
    if (arr.includes(v)) onChange(arr.filter((x) => x !== v));
    else onChange([...arr, v]);
  };
  const isAll = arr.length === (question.options?.length ?? 0);
  const toggleAll = () => {
    if (isAll) onChange([]);
    else onChange((question.options || []).map((o: QuestionOption) => o.v));
  };
  return (
    <div className="reveal" style={{ animationDelay: '80ms' }}>
      <button onClick={toggleAll} className={`select-all-btn${isAll ? ' all-selected' : ''}`}>
        {isAll ? '✕ Deselect all' : '✓ Select all'}
      </button>
      <div className="chip-grid">
        {(question.options || []).map((o: QuestionOption) => (
          <button
            key={o.v}
            className={`chip${arr.includes(o.v) ? ' selected' : ''}`}
            onClick={() => toggle(o.v)}
          >
            {o.glyph && <span className="glyph">{o.glyph}</span>}
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function SliderInput({ question, value, onChange, locale }: { question: Question; value: any; onChange: (v: any) => void; locale?: Locale }) {
  const v = value == null ? question.default : value;
  const min = question.min ?? 0;
  const max = question.maxVal ?? 100;
  const pct = ((v - min) / (max - min)) * 100;
  const tier = [...(question.tiers || [])].reverse().find((t: any) => v >= t.at) || question.tiers?.[0];
  const display = locale?.code === 'IN'
    ? new Intl.NumberFormat('en-IN').format(v)
    : (v as number).toLocaleString();
  return (
    <div className="slider-wrap reveal" style={{ animationDelay: '80ms' }}>
      <div className="slider-readout">
        <span className="currency">{question.symbol}</span>
        <span className="big"><em>{display}</em></span>
        {tier && <span className="tier">Range<b>{tier.name} · {tier.sub}</b></span>}
      </div>
      <div className="slider-track">
        <div className="rail"><div className="rail-fill" style={{ width: pct + '%' }} /></div>
        <div className="thumb" style={{ left: pct + '%' }} />
        <input
          type="range"
          min={min} max={max} step={question.step}
          value={v}
          onChange={(e) => onChange(parseInt(e.target.value, 10))}
        />
      </div>
      <div className="slider-ticks">
        {(question.ticks || []).map((t: string, i: number) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}

function CardsInput({ question, value, onChange, multi }: { question: Question; value: any; onChange: (v: any) => void; multi: boolean }) {
  const selected = multi ? (value || []) : value;
  const isSel = (v: string) => multi ? selected.includes(v) : selected === v;
  const max = question.max;
  const onClick = (v: string) => {
    if (multi) {
      if (selected.includes(v)) onChange(selected.filter((x: string) => x !== v));
      else {
        let next = [...selected, v];
        if (max && next.length > max) next = next.slice(-max);
        onChange(next);
      }
    } else onChange(v);
  };
  return (
    <>
      {multi && max && (
        <div className="pick-counter reveal">
          — Pick up to <b>{max}</b> · {(selected || []).length} of {max} chosen
        </div>
      )}
      <div
        className="card-grid reveal"
        style={{ animationDelay: '80ms', gridTemplateColumns: `repeat(${question.cols}, 1fr)` }}
      >
        {(question.options || []).map((o: QuestionOption, i: number) => (
          <button
            key={o.v}
            className={`v-card${isSel(o.v) ? ' selected' : ''}${o.visual ? ' has-phone' : ''}`}
            onClick={() => onClick(o.v)}
            style={{ animationDelay: (120 + i * 60) + 'ms' }}
          >
            <div className="v-icon">
              {o.visual ? (
                <PhoneGlyph kind={o.visual} />
              ) : (
                <span className="v-icon-num">
                  {String(i + 1).padStart(2, '0')}
                </span>
              )}
            </div>
            <div className="v-card-body">
              <div className="v-title">{o.title}</div>
              <div className="v-sub">{o.sub}</div>
              <div className="v-meta">
                <span>{o.meta}</span>
                <b>{isSel(o.v) ? (multi ? 'Picked' : 'Selected') : 'Choose'}</b>
              </div>
            </div>
          </button>
        ))}
      </div>
    </>
  );
}

function RatingInput({ question, value, onChange }: { question: Question; value: any; onChange: (v: any) => void }) {
  return (
    <div className="rate-row reveal" style={{ animationDelay: '80ms' }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          className={`rate-pill${value === n ? ' selected' : ''}`}
          onClick={() => onChange(n)}
        >
          <span className="n">{n}</span>
          <span className="l">{(question.labels || [])[n - 1]}</span>
        </button>
      ))}
    </div>
  );
}

function TowardAwayChips({ question, value, onChange, answers }: { question: Question; value: any; onChange: (v: any) => void; answers: any }) {
  React.useEffect(() => {
    if (answers?.os === 'ios' && !value) {
      onChange({ apple: 1 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const state: Record<string, number> = value || {};
  const setState = (v: string, dir: number) => {
    const next: Record<string, number> = { ...state };
    if (next[v] === dir) delete next[v];
    else next[v] = dir;
    onChange(next);
  };
  const toward = (question.options || []).filter((o: QuestionOption) => state[o.v] === 1);
  const away   = (question.options || []).filter((o: QuestionOption) => state[o.v] === -1);
  const neutral = (question.options || []).filter((o: QuestionOption) => !state[o.v]);
  return (
    <div className="reveal" style={{ animationDelay: '80ms', maxWidth: 880 }}>
      <div className="ta-grid">
        <div className="ta-col toward">
          <h5>✓ <b>Lean toward →</b> · gets a boost ({toward.length})</h5>
          {toward.length === 0 ? (
            <div style={{ fontSize: 12, color: 'var(--ink-mute)', fontStyle: 'italic', padding: '8px 0' }}>
              Tap ✓ on any brand to lean toward it
            </div>
          ) : toward.map((o: QuestionOption) => (
            <div className="ta-chip toward" key={o.v}>
              <span>{o.label}</span>
              <span className="icons">
                <span className="on-toward" onClick={() => setState(o.v, 0)}>✓</span>
                <span onClick={() => setState(o.v, -1)}>✗</span>
              </span>
            </div>
          ))}
        </div>
        <div className="ta-divider" />
        <div className="ta-col away">
          <h5>✗ <b>Lean away →</b> · won&apos;t recommend ({away.length})</h5>
          {away.length === 0 ? (
            <div style={{ fontSize: 12, color: 'var(--ink-mute)', fontStyle: 'italic', padding: '8px 0' }}>
              Tap ✗ on any brand to skip it
            </div>
          ) : away.map((o: QuestionOption) => (
            <div className="ta-chip away" key={o.v}>
              <span>{o.label}</span>
              <span className="icons">
                <span onClick={() => setState(o.v, 1)}>✓</span>
                <span className="on-away" onClick={() => setState(o.v, 0)}>✗</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 24, paddingTop: 18, borderTop: '1px solid var(--rule)' }}>
        <div style={{ fontFamily: "var(--font-jetbrains-mono), monospace", fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--ink-mute)', marginBottom: 12 }}>
          — Neutral · we&apos;ll consider these on merit
        </div>
        <div className="chip-grid">
          {neutral.map((o: QuestionOption) => (
            <div className="ta-chip" key={o.v} style={{ paddingRight: 8 }}>
              <span style={{ marginRight: 10 }}>{o.label}</span>
              <span className="icons">
                <span onClick={() => setState(o.v, 1)} title="Lean toward">✓</span>
                <span onClick={() => setState(o.v, -1)} title="Lean away">✗</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function QuestionRenderer({ question, value, answers, onChange, locale }: {
  question: Question;
  value: any;
  answers: any;
  onChange: (v: any) => void;
  locale?: Locale;
}) {
  switch (question.kind) {
    case 'chips-multi':      return <ChipsMulti question={question} value={value} onChange={onChange} />;
    case 'slider':           return <SliderInput question={question} value={value} onChange={onChange} locale={locale} />;
    case 'cards':            return <CardsInput question={question} value={value} onChange={onChange} multi={false} />;
    case 'cards-multi':      return <CardsInput question={question} value={value} onChange={onChange} multi={true} />;
    case 'rating':           return <RatingInput question={question} value={value} onChange={onChange} />;
    case 'chips-toward-away': return <TowardAwayChips question={question} value={value} answers={answers} onChange={onChange} />;
    default:                 return null;
  }
}
