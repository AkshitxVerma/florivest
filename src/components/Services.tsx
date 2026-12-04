import SpotlightCard from './reactbits/SpotlightCard';
import FadeContent from './reactbits/FadeContent';
import { Candles, Layers, Sprout, Bell, Mobile } from './Icons';
import { fmt, fmtPct, sparkPath, useTicker } from '../lib';

function NiftyArt() {
  const { quotes } = useTicker();
  const q = quotes.find((x) => x.symbol === 'NIFTY 50');
  const { line, area } = sparkPath(q?.spark ?? [], 400, 120, 8);
  return (
    <div className="big-art num" aria-hidden="true">
      <div className="row"><span>NIFTY 50 · today</span>{q && <b>{fmt(q.price)} <span className={q.change >= 0 ? 'up' : 'down'}>{fmtPct(q.changePct)}</span></b>}</div>
      <svg viewBox="0 0 400 120" preserveAspectRatio="none">
        <defs>
          <linearGradient id="nfill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#B0853A" stopOpacity=".35" />
            <stop offset="1" stopColor="#B0853A" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 60, 90].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="rgba(243,239,228,.08)" />)}
        {line ? (
          <>
            <path d={area} fill="url(#nfill)" />
            <path d={line} fill="none" stroke="#D9B675" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </>
        ) : (
          <path d="M0,90 C60,80 90,95 140,70 S230,60 270,50 340,40 400,30" fill="none" stroke="#D9B675" strokeWidth="2" opacity=".5" />
        )}
      </svg>
      <div className="row"><span>Shown for context only — not a view on any stock or index.</span></div>
    </div>
  );
}

const CARDS = [
  {
    cls: 'big', icon: <Candles />, title: 'Stocks & Intraday',
    text: 'Buy and hold shares for the long run, or trade within the day on NSE and BSE — all from your Angel One account.',
    extra: <NiftyArt />
  },
  {
    cls: '', icon: <Layers />, title: 'Futures & Options (F&O)',
    text: 'Equity, index and commodity derivatives. We walk you through margin, lot sizes and the risk disclosures before you start.',
    extra: (
      <p className="risk">
        9 out of 10 individual traders in equity F&amp;O incurred net losses, as per a{' '}
        <a href="https://www.sebi.gov.in/reports-and-statistics/research.html" target="_blank" rel="noopener">SEBI study</a>.
      </p>
    )
  },
  { cls: '', icon: <Sprout />, title: 'Mutual Funds & SIPs', text: 'Start a monthly SIP or invest a lump sum in mutual funds, from the same app you use for shares.' },
  { cls: 'third', icon: <Bell />, title: 'IPOs', text: 'Apply to IPOs with UPI from the app. We’ll sit with you for your first application.' },
  { cls: 'third', icon: <Mobile />, title: 'The Angel One App', text: 'One app for stocks, F&O, funds and IPOs. We help you set it up and learn every screen.' },
  {
    cls: 'third', icon: null, title: 'Not sure where to start?', text: 'Tell us what you want to do. We’ll explain how it works on the platform — no tips, no pressure.',
    link: true
  }
];

export default function Services() {
  return (
    <section className="section paper" id="services" aria-labelledby="svc-title">
      <div className="wrap">
        <FadeContent className="sec-head" duration={0.9}>
          <div>
            <span className="label"><span className="seed" /> 01 — What we offer</span>
            <h2 id="svc-title">One account. <em>Every way</em> to invest.</h2>
          </div>
          <p>Everything runs on Angel One’s platform. Our job is to make sure you can use it with confidence from day one.</p>
        </FadeContent>
        <div className="bento">
          {CARDS.map((c, i) => (
            <FadeContent key={c.title} className={c.cls} duration={0.8} delay={i * 0.06}>
              <SpotlightCard className={`svc ${c.cls}`} theme="light" spotlightColor="#B0853A" intensity={0.5} spotlightSize={320}>
                <div className="svc-in">
                  <span className="seed-c" />
                  {c.icon && <span className="ico">{c.icon}</span>}
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  {c.extra}
                  {c.link && <a className="btn btn-outline btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start' }} href="#callback">Ask us</a>}
                </div>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
