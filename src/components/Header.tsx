import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { site, whatsappHref } from '../config';
import { Arrow, Close, Instagram, Menu, Telegram, WhatsApp } from './Icons';

const Socials = ({ className }: { className: string }) => (
  <div className={className}>
    <a href={whatsappHref()} target="_blank" rel="noopener" aria-label="Florivest on WhatsApp" data-event="whatsapp_click"><WhatsApp /></a>
    <a href={site.telegram} target="_blank" rel="noopener" aria-label="Florivest Telegram channel" data-event="telegram_click"><Telegram /></a>
    <a href={site.instagram} target="_blank" rel="noopener" aria-label="Florivest on Instagram" data-event="instagram_click"><Instagram /></a>
  </div>
);

const LINKS = [
  ['#services', 'Services'],
  ['#why', 'Why Florivest'],
  ['#sip', 'SIP Calculator'],
  ['#news', 'Market News'],
  ['#callback', 'Contact']
] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const pill = useRef<HTMLElement>(null);
  const [slider, setSlider] = useState({ left: 0, width: 0, on: false });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setPastHero(window.scrollY > window.innerHeight * 0.7);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setCurrent('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    LINKS.forEach(([h]) => { const el = document.querySelector(h); if (el) io.observe(el); });
    const hero = document.getElementById('top');
    const io2 = new IntersectionObserver(([e]) => e.isIntersecting && setCurrent(null), { rootMargin: '-45% 0px -50% 0px' });
    if (hero) io2.observe(hero);
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); io2.disconnect(); };
  }, []);

  const target = hover ?? current;
  useLayoutEffect(() => {
    const el = target ? pill.current?.querySelector<HTMLAnchorElement>(`a[href="${target}"]`) : null;
    setSlider(el ? { left: el.offsetLeft, width: el.offsetWidth, on: true } : (s) => ({ ...s, on: false }));
  }, [target]);

  useEffect(() => { document.body.style.overflow = menu ? 'hidden' : ''; }, [menu]);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap header-in">
        <a href="#top" className="logo" aria-label="Florivest home">
          <img src="/brand/logo-horizontal-reversed.svg" alt="Florivest" width={119} height={40} />
        </a>
        <nav ref={pill} className="navpill" aria-label="Main" onMouseLeave={() => setHover(null)}>
          <span className="slider" style={{ left: slider.left, width: slider.width, opacity: slider.on ? 1 : 0 }} />
          {LINKS.map(([h, t]) => (
            <a key={h} href={h} className={target === h ? 'on' : ''} onMouseEnter={() => setHover(h)} onFocus={() => setHover(h)} onBlur={() => setHover(null)}>
              {t}
            </a>
          ))}
          <a href={site.brochure} target="_blank" rel="noopener" className={target === site.brochure ? 'on' : ''} onMouseEnter={() => setHover(site.brochure)} onFocus={() => setHover(site.brochure)} onBlur={() => setHover(null)} data-event="brochure_view">
            Brochure
          </a>
        </nav>
        <div className="header-cta">
          <a className={`btn btn-sm btn-glow ${pastHero ? 'btn-brass' : 'btn-ghost'}`} href={site.partnerLink} target="_blank" rel="noopener" data-event="cta_open_account_click">
            Open Free Demat Account
          </a>
          <button className="burger" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}><Menu /></button>
        </div>
      </div>
      {/* Rendered on <body>: inside the header it would sit under the ticker and be clipped by the scrolled header's blur. */}
      {menu && createPortal(
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <button className="close" aria-label="Close menu" onClick={() => setMenu(false)} autoFocus><Close /></button>
          <nav>
            {LINKS.map(([h, t]) => <a key={h} href={h} onClick={() => setMenu(false)}>{t}</a>)}
            <a href={site.brochure} target="_blank" rel="noopener" onClick={() => setMenu(false)} data-event="brochure_view">Brochure</a>
          </nav>
          <Socials className="msoc" />
          <a className="btn btn-forest btn-lg btn-glow" href={site.partnerLink} target="_blank" rel="noopener">Open Free Demat Account <Arrow /></a>
        </div>,
        document.body
      )}
    </header>
  );
}
