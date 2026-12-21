import ScrollReveal from './reactbits/ScrollReveal';
import FadeContent from './reactbits/FadeContent';
import { site } from '../config';
import { Arrow } from './Icons';

const POINTS = [
  ['A desk in Delhi', 'Walk in or message us on WhatsApp. You talk to the same person every time, not a ticket queue.'],
  ['KYC and onboarding help', 'Documents, e-sign, bank linking, the in-person verification step — we make sure your account doesn’t get stuck halfway.'],
  ['Answers to platform doubts', 'Placing an order, adding funds, reading a contract note, starting a SIP, applying for an IPO. Ask us anything about how the app works.'],
  ['Your money stays with Angel One', 'Funds and securities only ever move between you and Angel One Limited. We never collect cash, cheques or shares.']
];

const STEPS = [
  ['Step 1', 'Tap “Open account”', 'You land on Angel One’s official sign-up page.'],
  ['Step 2', 'Complete KYC online', 'PAN, Aadhaar-linked mobile, bank details, a selfie and e-sign.'],
  ['Step 3', 'Stuck? We call you', 'Request a callback and we’ll help you finish.'],
  ['Step 4', 'Start in the app', 'We’ll show you around before your first order.']
];

export default function WhyUs() {
  return (
    <section className="section dark" id="why" aria-label="Why open through Florivest">
      <div className="wrap">
        <span className="label" style={{ marginBottom: 28 }}><span className="seed" /> 02 — Why open through us</span>
        <div className="manifesto" style={{ marginTop: 28 }}>
          <ScrollReveal effect="fade" mode="scrub" baseOpacity={0.16} enableBlur={false} baseRotation={0} highlightColor="#D9B675" textClassName="">
            Same Angel One account. Same pricing. The difference is a real person in Delhi who answers when you’re stuck.
          </ScrollReveal>
        </div>
        <div className="why-grid">
          <FadeContent className="why-aside" duration={0.9}>
            <p>Opening online is quick — until a document is rejected or the verification step stalls. That’s where most people give up. We make sure you don’t.</p>
            <a className="btn btn-brass btn-glow" href={site.partnerLink} target="_blank" rel="noopener">Open Free Demat Account <Arrow /></a>
          </FadeContent>
          <ol className="why-list">
            {POINTS.map(([t, d], i) => (
              <li key={t}>
                <span className="n">0{i + 1}</span>
                <FadeContent duration={0.8} delay={i * 0.05}><h3>{t}</h3><p>{d}</p></FadeContent>
              </li>
            ))}
          </ol>
        </div>
        <div className="steps">
          {STEPS.map(([s, t, d], i) => (
            <FadeContent key={s} className="step" duration={0.8} delay={i * 0.12}>
              <i />
              <small>{s}</small>
              <h4>{t}</h4>
              <p>{d}</p>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
