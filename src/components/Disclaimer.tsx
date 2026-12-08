import { useEffect, useRef, useState } from 'react';
import { site } from '../config';
import { Shield } from './Icons';

// Regulatory disclaimer shown when someone opens the site. The visitor continues
// only after pressing OK. Shown once per browser session.
export const DISCLAIMER_KEY = 'fv_disclaimer_ok';

function accepted() {
  try { return !!sessionStorage.getItem(DISCLAIMER_KEY); } catch { return false; }
}

export default function Disclaimer() {
  const [open, setOpen] = useState(false);
  const ok = useRef<HTMLButtonElement>(null);

  useEffect(() => { if (!accepted()) setOpen(true); }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => ok.current?.focus(), 50);
    // Keep keyboard focus on the dialog: OK is its only control.
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Tab') { e.preventDefault(); ok.current?.focus(); } };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; clearTimeout(t); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const accept = () => {
    try { sessionStorage.setItem(DISCLAIMER_KEY, String(Date.now())); } catch { /* ignore */ }
    setOpen(false);
  };

  if (!open) return null;
  return (
    <div className="popup disclaimer">
      <div className="popup-card form-card" role="alertdialog" aria-modal="true" aria-labelledby="dis-title" aria-describedby="dis-body">
        <p className="popup-kicker"><Shield /> Please read before you continue</p>
        <h3 id="dis-title">Disclaimer</h3>
        <div id="dis-body" className="dis-body">
          <p>{site.apName} (Florivest) is an <strong>Authorized Person of Angel One Limited</strong> (SEBI Reg. No. {site.angelOne.sebiReg}). Accounts are opened and held with Angel One Limited.</p>
          <p>We <strong>do not</strong> provide investment advice, stock tips, buy/sell recommendations or assured/guaranteed returns. Anyone offering these in our name is not from us.</p>
          <p>We never collect cash, cheques or securities. All funds go directly from your bank account to Angel One.</p>
          <p>Investments in securities market are subject to market risks; read all the related documents carefully before investing. Market data on this site may be delayed and is for information only.</p>
        </div>
        <button ref={ok} type="button" className="btn btn-brass btn-lg dis-ok" onClick={accept}>OK, I understand</button>
      </div>
    </div>
  );
}
