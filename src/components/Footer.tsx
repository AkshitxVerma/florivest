import { useEffect, useState } from 'react';
import { filled, site, whatsappHref } from '../config';
import { Alert, Arrow, Instagram, Telegram, WhatsApp } from './Icons';

export default function Footer() {
  const year = new Date().getFullYear();
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const on = () => setPastHero(window.scrollY > window.innerHeight * 0.75);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <>
      <footer className="footer" id="disclosures">
        <div className="wrap">
          <div className="footer-top">
            <div className="footer-brand">
              <img src="/brand/logo-stacked-reversed.svg" alt="Florivest" width={150} />
              <p>Every seed counts.</p>
              <div className="socials">
                <a href={whatsappHref()} target="_blank" rel="noopener" aria-label="Florivest on WhatsApp" data-event="whatsapp_click"><WhatsApp /></a>
                <a href={site.telegram} target="_blank" rel="noopener" aria-label="Florivest Telegram channel" data-event="telegram_click"><Telegram /></a>
                <a href={site.instagram} target="_blank" rel="noopener" aria-label="Florivest on Instagram" data-event="instagram_click"><Instagram /></a>
              </div>
            </div>
            <div className="footer-cols">
              <div>
                <h4>About us</h4>
                <p>
                  <strong>{site.apName}</strong> (Florivest) — Authorized Person of Angel One Limited.<br />
                  AP code: {site.apCode}<br />
                  {filled(site.apRegistration) && <>AP Registration No.: {site.apRegistration}<br /></>}
                  {site.officeAddress}<br />
                  WhatsApp: <a href={whatsappHref()} target="_blank" rel="noopener">{site.whatsappDisplay}</a>
                  {filled(site.email) && <> · <a href={`mailto:${site.email}`}>{site.email}</a></>}
                </p>
              </div>
              <div>
                <h4>Stock broker</h4>
                <p>
                  <strong>Angel One Limited</strong><br />
                  SEBI Registration No.: {site.angelOne.sebiReg}<br />
                  Registered Office: {site.angelOne.registeredOffice}<br />
                  {filled(site.angelOne.otherRegs) && site.angelOne.otherRegs}
                </p>
              </div>
              <div>
                <h4>Grievances</h4>
                <ul>
                  <li><a href="https://scores.sebi.gov.in" target="_blank" rel="noopener">SEBI SCORES</a></li>
                  <li><a href="https://smartodr.in" target="_blank" rel="noopener">SMART ODR (Online Dispute Resolution)</a></li>
                  <li><a href={site.angelOne.grievanceLink} target="_blank" rel="noopener">Angel One investor charter &amp; grievances</a></li>
                </ul>
                <p style={{ marginTop: 10, fontSize: 13.5 }}>For complaints, message us on WhatsApp or contact Angel One first. If unresolved, you may lodge a complaint on SEBI SCORES or use SMART ODR.</p>
              </div>
              <div>
                <h4>Explore</h4>
                <ul>
                  <li><a href="#services">Services</a></li>
                  <li><a href="#sip">SIP calculator</a></li>
                  <li><a href="#news">Market news</a></li>
                  <li><a href={site.brochure} target="_blank" rel="noopener" data-event="brochure_view">Client brochure (PDF)</a></li>
                  <li><a href="/learn/">Demat account guides</a></li>
                  <li><a href="#callback">Request a callback</a></li>
                  <li><a href={whatsappHref()} target="_blank" rel="noopener">Chat on WhatsApp</a></li>
                  <li><a href={site.telegram} target="_blank" rel="noopener">Join our Telegram</a></li>
                  <li><a href={site.instagram} target="_blank" rel="noopener">Follow on Instagram</a></li>
                  <li><a href={site.partnerLink} target="_blank" rel="noopener">Open free Demat account</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="notice" role="note">
            <Alert />
            <strong>We do not accept cash, cheques, or securities in our personal/firm name—all funds go directly to Angel One.</strong>
          </div>

          <div className="risk-block">
            <h4>Disclaimer</h4>
            <p>Investments in securities market are subject to market risks, read all the related documents carefully before investing.</p>
            <p>Mutual fund investments are subject to market risks, read all scheme related documents carefully. Past performance is not indicative of future returns.</p>
            <p>{site.apName} (Florivest) is an Authorized Person of Angel One Limited and does not provide investment advice, stock tips or buy/sell recommendations. Brokerage will not exceed SEBI-prescribed limits. Market prices on this site may be delayed and are for information only. News headlines belong to their publishers.</p>
            <p id="privacy"><strong>Privacy:</strong> details you send through the callback form are used only to contact you about your request, are not sold or shared for marketing, and are deleted on request — message us on WhatsApp to ask.</p>
            <p>Prevent unauthorised transactions in your account — update your mobile number and email with your broker and depository participant, and receive transaction alerts directly from the exchange and depository. KYC is a one-time exercise. No need to issue cheques for IPO subscriptions — apply using UPI/ASBA.</p>
          </div>

          <div className="footer-bottom">
            <span>© {year} {site.apName} (Florivest). Authorized Person of Angel One Limited.</span>
            <nav aria-label="Legal">
              <a href="#disclosures">Disclosures</a>
              <a href={site.angelOne.grievanceLink} target="_blank" rel="noopener">Investor charter</a>
              <a href="#privacy">Privacy</a>
            </nav>
          </div>
        </div>
      </footer>

      <div className={`fsoc ${pastHero ? '' : 'early'}`} aria-label="Follow Florivest">
        <a href={site.instagram} target="_blank" rel="noopener" aria-label="Florivest on Instagram" data-event="instagram_click"><Instagram /><span className="tip">Follow on Instagram</span></a>
        <a href={site.telegram} target="_blank" rel="noopener" aria-label="Florivest Telegram channel" data-event="telegram_click"><Telegram /><span className="tip">Join our Telegram</span></a>
      </div>
      <a className="wa ping" href={whatsappHref()} target="_blank" rel="noopener" aria-label="Chat with Florivest on WhatsApp" data-event="whatsapp_click">
        <WhatsApp />
        <span className="tip">Chat with us</span>
      </a>
      <div className="mbar">
        <a className="btn btn-brass btn-glow" href={site.partnerLink} target="_blank" rel="noopener" data-event="cta_open_account_click">Open Free Demat Account <Arrow /></a>
        <a className="btn btn-ghost" href="#callback">Callback</a>
      </div>
    </>
  );
}
