'use client';

import { useState, useEffect, useCallback } from 'react';
import { TopBar, BottomBar } from '@/components/Layout';
import Welcome from '@/components/Welcome';
import QuizStart from '@/components/QuizStart';
import Quiz from '@/components/Quiz';
import ThinkingScreen from '@/components/ThinkingScreen';
import ResultsScreen from '@/components/ResultsScreen';
import { LOCALES, Locale, detectLocale } from '@/lib/locales';
import { getT } from '@/lib/i18n';
import { getRecommendations, getFallbackRecommendations } from '@/lib/api';
import { getProductType } from '@/lib/products';
import { getStoredTheme, saveTheme, applyTheme, type Theme } from '@/lib/theme';

type Stage = 'welcome' | 'quizstart' | 'quiz' | 'thinking' | 'results';

export default function ProductFlow({ productId }: { productId: string }) {
  const product = getProductType(productId);
  const [locale, setLocale] = useState<Locale>(LOCALES['IN']);
  useEffect(() => { setLocale(LOCALES[detectLocale()]); }, []);
  useEffect(() => {
    const stored = getStoredTheme();
    setTheme(stored);
    applyTheme(stored);
  }, []);
  const [lang] = useState('en');
  const T = getT(lang);

  const [stage, setStage] = useState<Stage>('welcome');
  const [name, setName] = useState('');
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [step, setStep] = useState(0);
  const [phones, setPhones] = useState<any[] | null>(null);
  const [theme, setTheme] = useState<Theme>('light');

  const [phonesReady, setPhonesReady] = useState(false);
  const [thinkingDone, setThinkingDone] = useState(false);

  const questions = product.buildQuestions(locale).filter(q => q.kind !== 'chips-toward-away');

  useEffect(() => {
    if (phonesReady && thinkingDone && stage === 'thinking') setStage('results');
  }, [phonesReady, thinkingDone, stage]);

  const onThemeToggle = () => setTheme(t => {
    const next: Theme = t === 'midnight' ? 'light' : 'midnight';
    saveTheme(next);
    return next;
  });
  const onStart = () => setStage('quizstart');
  const onStartQuiz = () => setStage('quiz');

  const onStartWithBudget = useCallback((budget: number) => {
    setAnswers(a => ({ ...a, budget }));
    setStage('quizstart');
  }, []);

  const onComplete = useCallback(async () => {
    setStage('thinking');
    setPhonesReady(false);
    setThinkingDone(false);
    try {
      const result = await getRecommendations({ answers, name, locale, productType: product.id });
      setPhones(result);
    } catch (err: any) {
      console.warn('AI API failed, using fallback:', err.message);
      const fallback = getFallbackRecommendations({ answers, locale, productType: product.id });
      setPhones(fallback);
    }
    setPhonesReady(true);
  }, [answers, name, locale, product.id]);

  const onThinkingDone = () => setThinkingDone(true);

  const onRestart = () => {
    setStage('welcome');
    setStep(0);
    setAnswers({});
    setPhones(null);
    setPhonesReady(false);
    setThinkingDone(false);
  };

  const onRefine = () => {
    setStage('quizstart');
    setStep(0);
    setPhones(null);
    setPhonesReady(false);
    setThinkingDone(false);
  };

  const topStatus: string | null = ({
    quiz:     `Q${String(step + 1).padStart(2, '0')} · ${String(questions.length).padStart(2, '0')}`,
    thinking: 'Processing',
    results:  'Match ready',
  } as Record<string, string>)[stage] || null;

  let main: React.ReactNode;
  switch (stage) {
    case 'welcome':
      main = <Welcome name={name} setName={setName} onStart={onStart} onStartWithBudget={onStartWithBudget} T={T} locale={locale} product={product} />;
      break;
    case 'quizstart':
      main = <QuizStart name={name} setName={setName} onStart={onStartQuiz} onBack={onRestart} product={product} />;
      break;
    case 'quiz':
      main = (
        <Quiz
          name={name} answers={answers} setAnswers={setAnswers}
          step={step} setStep={setStep} questions={questions}
          onComplete={onComplete} revealStyle="fade"
          T={T} locale={locale}
        />
      );
      break;
    case 'thinking':
      main = <ThinkingScreen name={name} onDone={onThinkingDone} T={T} phonesReady={phonesReady} product={product} />;
      break;
    case 'results':
      main = (
        <ResultsScreen
          name={name} phones={phones || []} locale={locale}
          onRestart={onRestart} onRefine={onRefine} T={T} product={product}
        />
      );
      break;
    default:
      main = null;
  }

  return (
    <div className="shell">
      <TopBar
        stage={stage} locale={locale} T={T} onHome={onRestart}
        theme={theme} onThemeToggle={onThemeToggle}
        topStatus={topStatus} product={product}
      />
      <main className="center">{main}</main>
      <BottomBar />
    </div>
  );
}
