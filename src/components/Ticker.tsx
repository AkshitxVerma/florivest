import { useEffect, useRef, useState } from 'react';
import { fmt, fmtChg, fmtPct, istTime, marketOpen, sparkPath, useTicker, type Quote } from '../lib';

function QuoteCard({ q, x, y, id }: { q: Quote; x: number; y: number; id: string }) {
  const up = q.change >= 0;
  const { line, area } = sparkPath(q.spark, 264, 56);
  const pos = q.high52 != null && q.low52 != null && q.high52 > q.low52 ? ((q.price - q.low52) / (q.high52 - q.low52)) * 100 : null;
  const left = Math.min(Math.max(12, x - 150), window.innerWidth - 312);
  return (
    <div className="quote-card num" id={id} role="tooltip" style={{ left, top: y }}>
      <h4>{q.symbol}</h4>
      <div className="qname">{q.name} · {q.kind === 'index' ? 'Index' : 'NSE'}</div>
      <div className="qprice">
        <strong>{fmt(q.price)}</strong>
        <span className={up ? 'up' : 'down'}>{up ? '▲' : '▼'} {fmtChg(q.change)} ({fmtPct(q.changePct)})</span>
      </div>
      {line && (
        <svg className="spark" viewBox="0 0 264 56" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={`g-${id}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={up ? '#3E7A5C' : '#B4483C'} stopOpacity=".22" />
              <stop offset="1" stopColor={up ? '#3E7A5C' : '#B4483C'} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill={`url(#g-${id})`} />
          <path d={line} fill="none" stroke={up ? '#3E7A5C' : '#B4483C'} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
      <div className="qgrid">
        <div><span>Open</span><b>{fmt(q.open)}</b></div>
        <div><span>Prev close</span><b>{fmt(q.prevClose)}</b></div>
        <div><span>Day high</span><b>{fmt(q.high)}</b></div>
        <div><span>Day low</span><b>{fmt(q.low)}</b></div>
      </div>
      {pos != null && (
        <div className="range">
          52-week range
          <div className="range-bar"><i style={{ left: `${Math.min(100, Math.max(0, pos))}%` }} /></div>
          <div className="range-ends"><span>{fmt(q.low52)}</span><span>{fmt(q.high52)}</span></div>
        </div>
      )}
      <p className="qnote">Last trade {q.time ? istTime(q.time * 1000) : '—'} IST. Prices may be delayed. For information only. Not a recommendation.</p>
    </div>
  );
}

export default function Ticker() {
  const { quotes, status, updated } = useTicker();
  const [active, setActive] = useState<{ q: Quote; x: number; y: number; key: string } | null>(null);
  const hideT = useRef<number>(0);
  const open = marketOpen(quotes[0]?.time);

  const show = (q: Quote, el: HTMLElement, key: string) => {
    clearTimeout(hideT.current);
    const r = el.getBoundingClientRect();
    setActive({ q, x: r.left + r.width / 2, y: r.bottom + 8, key });
  };
  const hide = () => { hideT.current = window.setTimeout(() => setActive(null), 120); };

  useEffect(() => {
    if (!active) return;
    const close = (e: Event) => { if (!(e.target as HTMLElement).closest?.('.tick, .quote-card')) setActive(null); };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null);
    window.addEventListener('scroll', () => setActive(null), { once: true, passive: true });
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, [active]);

  // keep hover card in sync with fresh prices
  const live = active ? quotes.find((q) => q.symbol === active.q.symbol) ?? active.q : null;
  const items = quotes.length ? [...quotes, ...quotes] : [];

  return (
    <div className="ticker" aria-label="Indian market prices">
      <div className="ticker-status">
        <span className={`dot ${open ? 'live' : ''}`} />
        <span>{open ? 'Market open' : 'Market closed'}</span>
      </div>
      <div className="ticker-viewport">
        {status === 'loading' && <div className="ticker-msg">Loading market prices…</div>}
        {status === 'error' && <div className="ticker-msg">Market prices are unavailable right now.</div>}
        {!!items.length && (
          <div className={`ticker-track ${active ? 'paused' : ''}`}>
            {items.map((q, i) => {
              const key = `${q.symbol}-${i}`;
              const up = q.change >= 0;
              const dup = i >= quotes.length;
              return (
                <button
                  key={key}
                  type="button"
                  className="tick num"
                  tabIndex={dup ? -1 : 0}
                  aria-hidden={dup || undefined}
                  aria-expanded={active?.key === key}
                  aria-describedby={active?.key === key ? 'quote-card' : undefined}
                  onMouseEnter={(e) => show(q, e.currentTarget, key)}
                  onMouseLeave={hide}
                  onFocus={(e) => show(q, e.currentTarget, key)}
                  onBlur={hide}
                  onClick={(e) => (active?.key === key ? setActive(null) : show(q, e.currentTarget, key))}
                >
                  <b>{q.symbol}</b>
                  <span>{fmt(q.price)}</span>
                  <span className={up ? 'up' : 'down'}>{up ? '▲' : '▼'} {fmtPct(q.changePct)}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
      <div className="ticker-info num" title="Prices may be delayed. For information only. Not a recommendation.">
        {updated ? `Delayed · ${istTime(updated)} IST` : 'Delayed data'}
      </div>
      {active && live && (
        <div onMouseEnter={() => clearTimeout(hideT.current)} onMouseLeave={hide}>
          <QuoteCard q={live} x={active.x} y={active.y} id="quote-card" />
        </div>
      )}
    </div>
  );
}
