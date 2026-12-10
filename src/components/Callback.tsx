import { filled, site, whatsappHref } from '../config';
import { Clock, Instagram, Mail, Pin, Telegram, WhatsApp } from './Icons';
import FadeContent from './reactbits/FadeContent';
import CallbackForm from './CallbackForm';

export default function Callback({ interest, setInterest }: { interest: string; setInterest: (s: string) => void }) {
  return (
    <section className="section dark" id="callback" aria-labelledby="cb-title">
      <div className="wrap callback">
        <FadeContent className="callback-copy" duration={0.9}>
          <span className="label"><span className="seed" /> 05 — Talk to us</span>
          <h2 id="cb-title">Started KYC and <em>got stuck?</em> We’ll help you finish.</h2>
          <p>Leave your number and we’ll get back to you within one working day — or message us on WhatsApp any time.</p>
          <div className="contact-list">
            <a href={whatsappHref()} target="_blank" rel="noopener" data-event="whatsapp_click"><WhatsApp /><span><small>WhatsApp</small>{site.whatsappDisplay}</span></a>
            <a href={site.telegram} target="_blank" rel="noopener" data-event="telegram_click"><Telegram /><span><small>Telegram</small>Join the Florivest channel</span></a>
            <a href={site.instagram} target="_blank" rel="noopener" data-event="instagram_click"><Instagram /><span><small>Instagram</small>@florivestt</span></a>
            {filled(site.email) && <a href={`mailto:${site.email}`}><Mail /><span><small>Email</small>{site.email}</span></a>}
            <div><Pin /><span><small>Visit</small>{site.officeAddress}</span></div>
            <div><Clock /><span><small>Hours</small>{site.officeHours}</span></div>
          </div>
        </FadeContent>

        <FadeContent duration={0.9} delay={0.1}>
          <div className="form-card">
            <CallbackForm interest={interest} setInterest={setInterest} />
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
