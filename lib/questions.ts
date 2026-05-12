// Question types and the answered-state helper. Product-specific question
// sets live in each lib/products/configs/<id>.ts config.

export interface QuestionOption {
  v: string;
  label?: string;
  glyph?: string;
  title?: string;
  sub?: string;
  meta?: string;
  visual?: string;
}

export interface Question {
  id: string;
  overline: string;
  title: any;
  sub: any;
  kind: string;
  options?: QuestionOption[];
  cols?: number;
  max?: number;
  min?: number;
  maxVal?: number;
  step?: number;
  default?: number;
  tiers?: any[];
  ticks?: string[];
  symbol?: string;
  labels?: string[];
  narrowFrom?: number;
  narrowTo?: number;
  required?: boolean;
}

export function isAnswered(q: Question, v: any): boolean {
  if (q.required === false) return true;
  if (q.kind === 'chips-multi' || q.kind === 'cards-multi') return Array.isArray(v) && v.length > 0;
  if (q.kind === 'slider') return true;
  if (q.kind === 'cards') return !!v;
  if (q.kind === 'rating') return typeof v === 'number' && v >= 1;
  if (q.kind === 'chips-toward-away') return true;
  return false;
}
