import { useEffect, useState, useSyncExternalStore } from 'react';

export type Quote = {
  symbol: string; name: string; kind: 'index' | 'stock';
  price: number; change: number; changePct: number;
  open: number | null; high: number | null; low: number | null; prevClose: number;
  high52: number | null; low52: number | null; spark: number[]; time: number;
};

const nf2 = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const fmt = (n: number | null | undefined) => (n == null ? '—' : nf2.format(n));
export const fmtPct = (n: number) => `${n >= 0 ? '+' : '−'}${Math.abs(n).toFixed(2)}%`;
export const fmtChg = (n: number) => `${n >= 0 ? '+' : '−'}${nf2.format(Math.abs(n))}`;

export const inr = (n: number) => '₹' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(n));
export const inrWords = (n: number) => {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} crore`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)} lakh`;
  return inr(n);
};

export const timeAgo = (ms: number) => {
  const s = Math.max(1, Math.round((Date.now() - ms) / 1000));
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hr ago`;
  return new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

export const istTime = (ms: number) =>
  new Date(ms).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });

/** NSE cash market: Mon–Fri 09:15–15:30 IST. Holidays are caught by stale last-trade times. */
export function marketOpen(lastTrade?: number) {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const d = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const inHours = d >= 1 && d <= 5 && mins >= 555 && mins <= 930;
  const fresh = lastTrade ? Date.now() / 1000 - lastTrade < 20 * 60 : true;
  return inHours && fresh;
}

// ── Shared ticker store (one poll for the whole page) ──────────────────────
type TickerState = { quotes: Quote[]; updated: number; status: 'loading' | 'ok' | 'error' };
let state: TickerState = { quotes: [], updated: 0, status: 'loading' };
const subs = new Set<() => void>();
let started = false;

async function poll() {
  try {
    const r = await fetch('/api/ticker');
    if (!r.ok) throw new Error();
    const j = await r.json();
    state = { quotes: j.quotes ?? [], updated: j.updated ?? Date.now(), status: j.quotes?.length ? 'ok' : 'error' };
  } catch {
    state = { ...state, status: state.quotes.length ? 'ok' : 'error' };
  }
  subs.forEach((f) => f());
}

export function useTicker() {
  useEffect(() => {
    if (started) return;
    started = true;
    poll();
    const id = setInterval(() => document.visibilityState === 'visible' && poll(), 30_000);
    return () => { clearInterval(id); started = false; };
  }, []);
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => state);
}

export function useReducedMotion() {
  const [r, set] = useState(() => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const m = matchMedia('(prefers-reduced-motion: reduce)');
    const f = () => set(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return r;
}

export function sparkPath(values: number[], w: number, h: number, pad = 2) {
  if (values.length < 2) return { line: '', area: '' };
  const min = Math.min(...values), max = Math.max(...values), span = max - min || 1;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * w, pad + (1 - (v - min) / span) * (h - pad * 2)]);
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join('');
  return { line, area: `${line}L${w},${h}L0,${h}Z` };
}
