import { useEffect, useRef, useState } from 'react';
import CallbackForm, { LEAD_SENT_KEY } from './CallbackForm';
import { Close } from './Icons';
import { DISCLAIMER_KEY } from './Disclaimer';

// Shows the callback form once per visit, ~12 seconds after the visitor accepts the
// disclaimer (counted only while the tab is visible).
// Never shown again in the same browser session after closing, or for 30 days after sending.
const DELAY_MS = 12_000;
const DISMISS_KEY = 'fv_popup_closed';

function suppressed() {
  try {
    if (sessionStorage.getItem(DISMISS_KEY)) return true;
    const sent = Number(localStorage.getItem(LEAD_SENT_KEY) || 0);
    return Date.now() - sent < 30 * 864e5;
  } catch { return false; }
}

export default function LeadPopup() {
  const [open, setOpen] = useState(false);
  const [interest, setInterest] = useState('');
  const card = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  // Decide when to open.
  useEffect(() => {
    if (suppressed()) return;
    let visibleMs = 0;
    let last = Date.now();
    const tick = setInterval(() => {
      const now = Date.now();
      // The clock starts only once the disclaimer has been accepted.
      let accepted = false;
      try { accepted = !!sessionStorage.getItem(DISCLAIMER_KEY); } catch { accepted = true; }
      if (accepted && document.visibilityState === 'visible') visibleMs += now - last;
      last = now;
      if (visibleMs < (location.search.includes('popup=test') ? 2000 : DELAY_MS)) return;
      // Don't interrupt someone already at the form or using the mobile menu.
      const cb = document.getElementById('callback')?.getBoundingClientRect();
      const atForm = cb && cb.top < window.innerHeight && cb.bottom > 0;
      if (atForm || document.querySelector('.mobile-menu') || suppressed()) return;
      clearInterval(tick);
      lastFocus.current = document.activeElement as HTMLElement;
      setOpen(true);
    }, 1000);
    return () => clearInterval(tick);
  }, []);

  const close = () => {
    try { sessionStorage.setItem(DISMISS_KEY, '1'); } catch { /* ignore */ }
    setOpen(false);
    lastFocus.current?.focus?.();
  };

  // While open: lock page scroll, Esc closes, keep Tab inside the dialog.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => card.current?.querySelector<HTMLElement>('input')?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return close();
      if (e.key !== 'Tab' || !card.current) return;
      const f = [...card.current.querySelectorAll<HTMLElement>('a[href],button,input:not([tabindex="-1"]),select,textarea')].filter((el) => !el.hasAttribute('disabled'));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; clearTimeout(t); document.removeEventListener('keydown', onKey); };
  }, [open]);

  if (!open) return null;
  return (
    <div className="popup" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="popup-card form-card" ref={card} role="dialog" aria-modal="true" aria-labelledby="pop-title">
        <button className="popup-close" type="button" aria-label="Close" onClick={close}><Close /></button>
        <p className="popup-kicker">Free help · No obligation</p>
        <CallbackForm
          idPrefix="pop"
          titleId="pop-title"
          title="Want help opening your Demat account?"
          interest={interest}
          setInterest={setInterest}
        />
      </div>
    </div>
  );
}
