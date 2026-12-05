import FadeContent from './reactbits/FadeContent';
import { FAQS } from '../content';

export { FAQS } from '../content';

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
