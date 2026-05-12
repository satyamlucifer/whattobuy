'use client';

import React, { useEffect, useRef, useState } from 'react';
import QuestionRenderer from './QuestionRenderer';
import { isAnswered, Question } from '@/lib/questions';
import { Locale } from '@/lib/locales';
import { I18nStrings } from '@/lib/i18n';

function useAnimatedNumber(target: number, duration = 900) {
  const [display, setDisplay] = useState(target);
  const prevRef = useRef(target);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const from = prevRef.current;
    if (from === target) return;
    prevRef.current = target;
    const start = performance.now();
    cancelAnimationFrame(rafRef.current);
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(from + (target - from) * ease));
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return display;
}

function renderTitle(parts: any): React.ReactNode {
  if (typeof parts === 'string') return parts;
  if (!Array.isArray(parts)) return parts;
  return parts.map((part: any, i: number) => {
    if (typeof part === 'string') return <React.Fragment key={i}>{part}</React.Fragment>;
    if (Array.isArray(part)) {
      const [text, tag] = part;
      if (tag === 'em') return <em key={i}>{text}</em>;
      if (tag === 'bold') return <b key={i}>{text}</b>;
      return text;
    }
    return null;
  });
}

export default function Quiz({ name, answers, setAnswers, step, setStep, questions, onComplete, revealStyle, T, locale }: {
  name: string;
  answers: any;
  setAnswers: (a: any) => void;
  step: number;
  setStep: (s: number) => void;
  questions: Question[];
  onComplete: () => void;
  revealStyle?: string;
  T: I18nStrings;
  locale: Locale;
}) {
  const q = questions[step];
  const val = answers[q.id];
  const setValue = (v: any) => setAnswers({ ...answers, [q.id]: v });
  const done = isAnswered(q, val);
  const currentN = step === 0 ? (q.narrowFrom || 17420) : questions[step - 1].narrowTo!;
  const animatedN = useAnimatedNumber(currentN);

  const advance = () => {
    if (!done) return;
    if (step < questions.length - 1) setStep(step + 1);
    else onComplete();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && done) advance();
      if (e.key === 'Backspace' && document.activeElement === document.body && step > 0) setStep(step - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const revealClass = revealStyle === 'slide' ? 'reveal-slide' : revealStyle === 'drift' ? 'reveal-drift' : 'reveal';

  return (
    <div className="canvas" key={step}>
      <div className="quiz-meta">
        <div className="step-tag">Q<b>{String(step + 1).padStart(2, '0')}</b> / {String(questions.length).padStart(2, '0')}</div>
        <div className="progress-pips">
          {questions.map((_, i) => (
            <div key={i} className={`pip ${i < step ? 'done' : i === step ? 'current' : ''}`} />
          ))}
        </div>
        <div className="progress-rail" style={{ maxWidth: 200 }}>
          <div className="fill" style={{ width: (step / questions.length * 100) + '%' }} />
        </div>
        <div className="narrowing">
          Narrowing<span className="num">{animatedN.toLocaleString()}</span>matches
        </div>
      </div>

      <div className="qarea" key={q.id}>
        <div className="greeting reveal">— {name ? `${name},` : ''} {T.question} {String(step + 1).padStart(2, '0')} of {String(questions.length).padStart(2, '0')}</div>
        <div className={`q-overline ${revealClass}`}>{q.overline}</div>
        <h1 className={`q-title ${revealClass}`} style={{ animationDelay: '40ms' }}>
          {renderTitle(q.title)}
        </h1>
        <p className={`q-sub ${revealClass}`} style={{ animationDelay: '80ms' }}>
          {typeof q.sub === 'string' ? q.sub : renderTitle(q.sub)}
        </p>

        <QuestionRenderer question={q} value={val} answers={answers} onChange={setValue} locale={locale} />

        <div className="actions">
          {step > 0 ? (
            <button className="btn" onClick={() => setStep(step - 1)}>← {T.back}</button>
          ) : <span style={{ width: 60 }} />}
          <button className="btn primary" disabled={!done} onClick={advance}>
            {step === questions.length - 1 ? T.seeMatch : T.continue}
            <span className="arr">→</span>
          </button>
          <span className="keyboard-hint">
            <kbd>↵</kbd> {T.keyContinue} · <kbd>⌫</kbd> {T.keyBack}
          </span>
        </div>
      </div>
    </div>
  );
}
