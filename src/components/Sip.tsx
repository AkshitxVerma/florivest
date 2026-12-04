import { useMemo, useState } from 'react';
import FadeContent from './reactbits/FadeContent';
import { inr, inrWords } from '../lib';

type RangeProps = { id: string; label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; display: React.ReactNode; scale: [string, string] };

function Range({ id, label, value, min, max, step, onChange, display, scale }: RangeProps) {
  const p = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="field-top">
        <label htmlFor={id}>{label}</label>
        <div className="val num">{display}</div>
      </div>
      <input id={id} className="range-input" type="range" min={min} max={max} step={step} value={value}
        style={{ '--p': `${p}%` } as React.CSSProperties} onChange={(e) => onChange(Number(e.target.value))} />
      <div className="range-scale num"><span>{scale[0]}</span><span>{scale[1]}</span></div>
    </div>
  );
}

function sipValue(monthly: number, years: number, rate: number) {
  const i = rate / 12 / 100, n = years * 12;
  return i === 0 ? monthly * n : monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
}

export default function Sip({ onAskHelp }: { onAskHelp: () => void }) {
  const [monthly, setMonthly] = useState(5000);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(12);

  const { invested, total, series } = useMemo(() => {
    const series = Array.from({ length: years + 1 }, (_, y) => ({ y, inv: monthly * 12 * y, val: sipValue(monthly, y, rate) }));
    return { invested: monthly * 12 * years, total: sipValue(monthly, years, rate), series };
  }, [monthly, years, rate]);
  const gains = total - invested;

  // chart geometry
  const W = 560, H = 220, max = Math.max(1, ...series.map((s) => s.val));
  const X = (y: number) => (y / years) * W, Y = (v: number) => H - (v / max) * (H - 10);
  const valLine = series.map((s, i) => `${i ? 'L' : 'M'}${X(s.y).toFixed(1)},${Y(s.val).toFixed(1)}`).join('');
  const invLine = series.map((s, i) => `${i ? 'L' : 'M'}${X(s.y).toFixed(1)},${Y(s.inv).toFixed(1)}`).join('');
  const ticks = [0, Math.round(years / 2), years].filter((v, i, a) => a.indexOf(v) === i);

  return (
    <section className="section cream" id="sip" aria-labelledby="sip-title">
      <div className="wrap">
        <FadeContent className="sec-head" duration={0.9}>
          <div>
            <span className="label"><span className="seed" /> 03 — Plan</span>
            <h2 id="sip-title">See how a SIP <em>adds up</em> over time.</h2>
          </div>
          <p>Move the sliders to see how regular monthly investing compounds. You choose the return rate — this is a what-if, not a forecast.</p>
        </FadeContent>

        <div className="sip">
          <div className="sip-controls">
            <Range id="sip-amt" label="Monthly investment" value={monthly} min={500} max={100000} step={500} onChange={setMonthly}
              scale={['₹500', '₹1,00,000']}
              display={<>₹<input aria-label="Monthly investment in rupees" inputMode="numeric" value={monthly.toLocaleString('en-IN')}
                onChange={(e) => { const n = Number(e.target.value.replace(/\D/g, '')); setMonthly(Math.min(1000000, n)); }}
                onBlur={() => setMonthly((m) => Math.max(500, m))} /></>} />
            <Range id="sip-years" label="Time period" value={years} min={1} max={30} step={1} onChange={setYears}
              scale={['1 yr', '30 yrs']} display={<>{years} {years === 1 ? 'year' : 'years'}</>} />
            <Range id="sip-rate" label="Assumed annual return (you choose)" value={rate} min={1} max={20} step={0.5} onChange={setRate}
              scale={['1%', '20%']} display={<>{rate}%</>} />
          </div>

          <div className="sip-result" aria-live="polite">
            <div className="sip-totals num">
              <div><span><i style={{ background: 'var(--forest)' }} /> Invested</span><strong>{inr(invested)}</strong><small>{inrWords(invested)}</small></div>
              <div><span><i style={{ background: 'var(--brass)' }} /> Estimated gains</span><strong>{inr(gains)}</strong><small>{inrWords(gains)}</small></div>
              <div className="total"><span>Total value</span><strong>{inr(total)}</strong><small>{inrWords(total)}</small></div>
            </div>
            <div className="sip-chart">
              <svg viewBox={`-4 -4 ${W + 8} ${H + 26}`} role="img" aria-label={`Illustration: ${inr(monthly)} a month for ${years} years at an assumed ${rate}% grows to about ${inrWords(total)}`}>
                <defs>
                  <linearGradient id="gv" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#B0853A" stopOpacity=".45" /><stop offset="1" stopColor="#B0853A" stopOpacity=".05" /></linearGradient>
                  <linearGradient id="gi" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#12322A" stopOpacity=".9" /><stop offset="1" stopColor="#12322A" stopOpacity=".75" /></linearGradient>
                </defs>
                {[0.25, 0.5, 0.75, 1].map((f) => <line key={f} x1="0" x2={W} y1={H - f * (H - 10)} y2={H - f * (H - 10)} stroke="#E2DDD0" strokeDasharray="2 4" />)}
                <path d={`${valLine}L${W},${H}L0,${H}Z`} fill="url(#gv)" style={{ transition: 'd .4s' }} />
                <path d={`${invLine}L${W},${H}L0,${H}Z`} fill="url(#gi)" style={{ transition: 'd .4s' }} />
                <path d={valLine} fill="none" stroke="#B0853A" strokeWidth="2.2" style={{ transition: 'd .4s' }} />
                <circle cx={X(years)} cy={Y(total)} r="6" fill="#B0853A" stroke="#fff" strokeWidth="3" />
                {ticks.map((t) => <text key={t} x={X(t)} y={H + 18} textAnchor={t === 0 ? 'start' : t === years ? 'end' : 'middle'}>{t === 0 ? 'Today' : `Year ${t}`}</text>)}
              </svg>
            </div>
            <p className="disclaimer">
              This is an illustration using the return rate you chose. It is not a promise or a guarantee of returns.
              Mutual fund investments are subject to market risks; read all scheme-related documents carefully. Past performance does not indicate future returns.
            </p>
            <div className="sip-cta">
              <p>Want help starting a SIP on the app?</p>
              <a className="btn btn-forest" href="#callback" onClick={(e) => { e.preventDefault(); onAskHelp(); }}>Request a callback</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
