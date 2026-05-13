export type Theme = 'light' | 'midnight';
const KEY = 'wtb-theme';

export function getStoredTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  try { return (localStorage.getItem(KEY) as Theme) || 'light'; } catch { return 'light'; }
}

export function applyTheme(t: Theme): void {
  if (typeof window === 'undefined') return;
  if (t === 'midnight') document.documentElement.setAttribute('data-theme', 'midnight');
  else document.documentElement.removeAttribute('data-theme');
}

export function saveTheme(t: Theme): void {
  if (typeof window === 'undefined') return;
  try { localStorage.setItem(KEY, t); } catch { /* */ }
  applyTheme(t);
}
