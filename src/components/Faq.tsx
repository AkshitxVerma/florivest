import FadeContent from './reactbits/FadeContent';

export const FAQS = [
  ['Is the Demat account really free to open?', 'Angel One does not charge to open the account. Brokerage, statutory charges and any annual maintenance are set by Angel One — we’ll show you the current charges on its official page before you start.'],
  ['What documents do I need for KYC?', 'Your PAN card, Aadhaar linked to your mobile number (for e-sign), a cancelled cheque or bank statement, a photo of your signature, and a selfie taken during the process. For F&O you also need income proof.'],
  ['Who holds my money and shares?', 'Angel One Limited. You add funds directly to your Angel One account from your own bank account, and your shares sit in your own Demat account. We never collect cash, cheques or securities.'],
  ['Is Florivest a SEBI-registered broker?', 'No. Florivest is an Authorized Person of Angel One Limited. Angel One Limited is the SEBI-registered stock broker; we help you open and use your account with them.'],
  ['Do you give stock tips or tell me what to buy?', 'No. We help with account opening, KYC and how to use the platform. We do not give tips, buy/sell calls or investment advice.'],
  ['How do I raise a complaint?', 'Message us on WhatsApp first, or contact Angel One. If it isn’t resolved, you can lodge a complaint on SEBI SCORES (scores.sebi.gov.in) or start online dispute resolution through SMART ODR (smartodr.in).']
];

export default function Faq() {
  return (
    <section className="section paper" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq">
        <FadeContent duration={0.9}>
          <span className="label"><span className="seed" /> Questions</span>
          <h2 id="faq-title">Things people <em>usually ask</em> first.</h2>
        </FadeContent>
        <div>
          {FAQS.map(([q, a]) => (
            <details key={q}>
              <summary>{q}<i aria-hidden="true" /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
