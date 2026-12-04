import { useState } from 'react';
import { INTERESTS, site, whatsappHref } from '../config';
import { Arrow, Clock, Mail, Phone, Pin, WhatsApp } from './Icons';
import FadeContent from './reactbits/FadeContent';
import Bloom from './Bloom';

export default function Callback({ interest, setInterest }: { interest: string; setInterest: (s: string) => void }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!/^[6-9]\d{9}$/.test(phone)) return setError('Please enter a valid 10-digit Indian mobile number.');
    if (!interest) return setError('Please choose what you want to invest in.');
    if (!consent) return setError('Please tick the consent box so we can call you.');
    setState('sending');
    try {
      const r = await fetch('/api/lead', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name, phone, interest, consent, website: hp })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Something went wrong.');
      setState('done');
    } catch (err) {
      setError((err as Error).message || 'Could not send. Please call or WhatsApp us.');
      setState('idle');
    }
  };

  return (
    <section className="section dark" id="callback" aria-labelledby="cb-title">
      <div className="wrap callback">
        <FadeContent className="callback-copy" duration={0.9}>
          <span className="label"><span className="seed" /> 05 — Talk to us</span>
          <h2 id="cb-title">Started KYC and <em>got stuck?</em> We’ll call you.</h2>
          <p>Leave your number and we’ll call within one working day to help you finish — or to answer anything about the platform.</p>
          <div className="contact-list">
            <a href={site.phoneHref}><Phone /><span><small>Call</small>{site.phoneDisplay}</span></a>
            <a href={whatsappHref()} target="_blank" rel="noopener"><WhatsApp /><span><small>WhatsApp</small>Chat with us</span></a>
            <a href={`mailto:${site.email}`}><Mail /><span><small>Email</small>{site.email}</span></a>
            <div><Pin /><span><small>Visit</small>{site.officeAddress}</span></div>
            <div><Clock /><span><small>Hours</small>{site.officeHours}</span></div>
          </div>
        </FadeContent>

        <FadeContent duration={0.9} delay={0.1}>
          <div className="form-card">
            {state === 'done' ? (
              <div className="success" role="status">
                <div style={{ width: 72, height: 72 }}><Bloom seeds={89} principal={21} ink="#12322A" label="" /></div>
                <h3>Thanks, {name.split(' ')[0]}.</h3>
                <p>We’ll call you on +91 {phone} within one working day. Meanwhile, you can carry on with your account.</p>
                <a className="btn btn-brass" href={site.partnerLink} target="_blank" rel="noopener">Continue opening account <Arrow /></a>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div style={{ display: 'grid', gap: 18 }}>
                  <h3>Request a callback</h3>
                  <div className="fld">
                    <label htmlFor="cb-name">Your name</label>
                    <input id="cb-name" autoComplete="name" required minLength={2} value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="fld">
                    <label htmlFor="cb-phone">Phone number</label>
                    <div className="phone">
                      <span>+91</span>
                      <input id="cb-phone" type="tel" inputMode="numeric" autoComplete="tel-national" required maxLength={10}
                        value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} />
                    </div>
                  </div>
                  <div className="fld">
                    <label htmlFor="cb-interest">What do you want to invest in?</label>
                    <select id="cb-interest" required value={interest} onChange={(e) => setInterest(e.target.value)}>
                      <option value="" disabled>Choose one</option>
                      {INTERESTS.map((i) => <option key={i}>{i}</option>)}
                    </select>
                  </div>
                  <label className="hp" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
                  <label className="consent">
                    <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                    <span>I agree that Florivest, an Authorized Person of Angel One Limited, may call or WhatsApp me about opening an account and using the platform. This overrides my DND registration for this purpose. I can withdraw consent at any time.</span>
                  </label>
                  {error && <p className="form-err" role="alert">{error}</p>}
                  <button className="btn btn-forest btn-lg" type="submit" disabled={state === 'sending'}>
                    {state === 'sending' ? 'Sending…' : <>Request a Callback <Arrow /></>}
                  </button>
                  <p className="form-fine">We use your details only to contact you about this request and keep them for no longer than needed. Ask us any time to delete them.</p>
                </div>
              </form>
            )}
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
