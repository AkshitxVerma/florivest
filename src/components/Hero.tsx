import { site } from '../config';
import { fmt, fmtPct, useTicker } from '../lib';
import Bloom from './Bloom';
import { Arrow, Person, Shield, Doc, Check } from './Icons';
import SplitText from './reactbits/SplitText';
import Magnet from './reactbits/Magnet';
import FadeContent from './reactbits/FadeContent';

function IndexPlate() {
  const { quotes } = useTicker();
  const pick = ['NIFTY 50', 'SENSEX'].map((s) => quotes.find((q) => q.symbol === s)).filter(Boolean);
  if (!pick.length) return null;
  return (
    <div className="plate num" aria-label="Index levels (may be delayed)">
      {pick.map((q, i) => (
        <div key={q!.symbol} style={{ display: 'contents' }}>
          {i > 0 && <span className="sep" />}
          <div>
            <small>{q!.symbol}</small>
            <strong>{fmt(q!.price)}</strong>
          </div>
          <span className={`chip ${q!.change >= 0 ? 'up' : 'down'}`}>{fmtPct(q!.changePct)}</span>
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  const scrollToForm = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('callback')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('cb-name')?.focus({ preventScroll: true }), 700);
  };

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <FadeContent trigger="mount" duration={0.8} delay={0.1}>
              <span className="label"><span className="seed" /> Authorized Person of Angel One Limited · Dwarka, New Delhi</span>
            </FadeContent>
            <h1 id="hero-title" aria-label="Open your Demat account with a desk you can visit.">
              <span className="l1" aria-hidden="true">
                <SplitText text="Open your Demat account" tag="span" splitType="words" effect="rise" mask trigger="load" delay={70} duration={1} textAlign="left" />
              </span>
              <span className="l2" aria-hidden="true">
                <SplitText text="with a desk you can visit." tag="span" splitType="words" effect="rise" mask trigger="load" delay={70} duration={1.1} textAlign="left" />
              </span>
            </h1>
            <FadeContent trigger="mount" duration={0.9} delay={0.55}>
              <p className="hero-sub">
                A free Angel One Demat account, set up with a real person in Delhi beside you — for KYC, the app, and every question after.
              </p>
            </FadeContent>
            <FadeContent trigger="mount" duration={0.9} delay={0.75}>
              <div className="hero-ctas">
                <Magnet padding={40} magnetStrength={4}>
                  <a className="btn btn-brass btn-lg btn-glow" href={site.partnerLink} target="_blank" rel="noopener" data-event="cta_open_account_click">
                    Open Free Demat Account <Arrow />
                  </a>
                </Magnet>
                <a className="btn btn-ghost btn-lg" href="#callback" onClick={scrollToForm}>Request a Callback</a>
              </div>
            </FadeContent>
            <FadeContent trigger="mount" duration={0.9} delay={0.9}>
              <p className="hero-note"><Check /> Opens Angel One’s official sign-up page. Your money goes only to Angel One.</p>
            </FadeContent>
          </div>
          <div className="hero-art">
            <Bloom />
            <IndexPlate />
          </div>
        </div>
        <div className="hero-facts">
          <div><Person /> In-person help at our Delhi desk</div>
          <div><Doc /> KYC and onboarding, step by step</div>
          <div><Shield /> SEBI-registered broker: Angel One Ltd</div>
        </div>
      </div>
    </section>
  );
}
