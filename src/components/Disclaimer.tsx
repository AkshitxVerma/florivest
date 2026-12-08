import { useEffect, useRef, useState } from 'react';
import { site } from '../config';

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
      <div className="dis-card" role="alertdialog" aria-modal="true" aria-labelledby="dis-title" aria-describedby="dis-body">
        <span className="dis-handle" aria-hidden="true" />
        <h3 id="dis-title">Important Risk Disclosures from SEBI</h3>
        <p className="dis-sub">Please read the following pointers before participating in the derivatives segments of the markets</p>
        <div id="dis-body" className="dis-box">
          <p className="dis-box-title">Risk disclosures on Derivatives</p>
          <ol className="dis-list">
            {RISKS.map((r, i) => <li key={i}><span className="dis-num">{i + 1}</span><span>{r}</span></li>)}
          </ol>
        </div>
        <p className="dis-fine">Source: SEBI study dated January 25, 2023 on analysis of profit and loss of individual traders dealing in equity F&amp;O segment. {site.apName} (Florivest) is an Authorized Person of Angel One Limited and does not give investment advice or tips.</p>
        <button ref={ok} type="button" className="dis-ok" onClick={accept}>I Understand</button>
      </div>
    </div>
  );
}

const RISKS = [
  '9 out of 10 individual traders in equity Futures and Options Segment, incurred net losses',
  'On an average, loss makers registered net trading loss close to ₹50,000',
  'Over and above the net trading losses incurred, loss makers expended an additional 28% of net trading losses as transaction costs',
  'Those making net trading profits, incurred between 15% to 50% of such profits as transaction cost'
];
