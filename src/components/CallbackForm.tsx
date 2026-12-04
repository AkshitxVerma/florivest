import { useState } from 'react';
import { INTERESTS, site, whatsappHref } from '../config';
import { Arrow, WhatsApp } from './Icons';
import Bloom from './Bloom';

export const LEAD_SENT_KEY = 'fv_lead_sent';

type Props = {
  interest: string;
  setInterest: (s: string) => void;
  idPrefix?: string;
  title?: string;
  titleId?: string;
  onDone?: () => void;
};

/** The callback request form, used in the Talk-to-us section and in the popup. */
export default function CallbackForm({ interest, setInterest, idPrefix = 'cb', title = 'Request a callback', titleId, onDone }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');
  const id = (s: string) => `${idPrefix}-${s}`;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) return setError('Please enter your name.');
    if (!/^[6-9]\d{9}$/.test(phone)) return setError('Please enter a valid 10-digit Indian mobile number.');
    if (!interest) return setError('Please choose what you want to invest in.');
    if (!consent) return setError('Please tick the consent box so we can contact you.');
    setState('sending');
    try {
      const r = await fetch('/api/lead', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name, phone, interest, consent, website: hp })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Something went wrong.');
      try { localStorage.setItem(LEAD_SENT_KEY, String(Date.now())); } catch { /* private mode */ }
      setState('done');
      onDone?.();
    } catch (err) {
      setError((err as Error).message || 'Could not send. Please message us on WhatsApp.');
      setState('idle');
    }
  };

  if (state === 'done') {
    return (
      <div className="success" role="status">
        <div style={{ width: 72, height: 72 }}><Bloom seeds={89} principal={21} ink="#12322A" label="" /></div>
        <h3>Thanks, {name.trim().split(' ')[0]}.</h3>
        <p>We’ll get back to you on +91 {phone} within one working day. Meanwhile, you can carry on with your account.</p>
        <a className="btn btn-brass" href={site.partnerLink} target="_blank" rel="noopener">Continue opening account <Arrow /></a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div style={{ display: 'grid', gap: 18 }}>
        <h3 id={titleId}>{title}</h3>
        <div className="fld">
          <label htmlFor={id('name')}>Your name</label>
          <input id={id('name')} autoComplete="name" required minLength={2} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="fld">
          <label htmlFor={id('phone')}>Mobile number</label>
          <div className="phone">
            <span>+91</span>
            <input id={id('phone')} type="tel" inputMode="numeric" autoComplete="tel-national" required maxLength={10}
              value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} />
          </div>
        </div>
        <div className="fld">
          <label htmlFor={id('interest')}>What do you want to invest in?</label>
          <select id={id('interest')} required value={interest} onChange={(e) => setInterest(e.target.value)}>
            <option value="" disabled>Choose one</option>
            {INTERESTS.map((i) => <option key={i}>{i}</option>)}
          </select>
        </div>
        <label className="hp" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
        <label className="consent">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>I agree that {site.apName} (Florivest), an Authorized Person of Angel One Limited, may call or WhatsApp me about opening an account and using the platform. This overrides my DND registration for this purpose. I can withdraw consent at any time.</span>
        </label>
        {error && <p className="form-err" role="alert">{error}</p>}
        <button className="btn btn-forest btn-lg" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : <>Request a Callback <Arrow /></>}
        </button>
        <p className="form-fine">
          Prefer chat? <a href={whatsappHref()} target="_blank" rel="noopener"><WhatsApp /> WhatsApp us</a>. We use your details only to contact you about this request.
        </p>
      </div>
    </form>
  );
}
