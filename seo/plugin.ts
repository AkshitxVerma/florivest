// Build-time SEO: puts readable page content, structured data, sitemap.xml and llms.txt
// into the built site, so every search engine and AI assistant can read it without running JavaScript.
import type { Plugin } from 'vite';
import { site, whatsappHref, filled } from '../src/config.ts';
import { FAQS } from '../src/content.ts';

const URL_ = 'https://www.florivest.com/';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const SERVICES: [string, string][] = [
  ['Stocks & Intraday', 'Buy and hold shares for the long run, or trade within the day on NSE and BSE — all from your Angel One account.'],
  ['Futures & Options (F&O)', 'Equity, index and commodity derivatives. We walk you through margin, lot sizes and the risk disclosures before you start.'],
  ['Mutual Funds & SIPs', 'Start a monthly SIP or invest a lump sum in mutual funds, from the same app you use for shares.'],
  ['IPOs', 'Apply to IPOs with UPI from the app. We’ll sit with you for your first application.'],
  ['The Angel One App', 'One app for stocks, F&O, funds and IPOs. We help you set it up and learn every screen.']
];

const WHY: [string, string][] = [
  ['A desk in Dwarka, Delhi', 'Walk in or message us on WhatsApp. You talk to the same person every time, not a ticket queue.'],
  ['KYC and onboarding help', 'Documents, e-sign, bank linking, the in-person verification step — we make sure your account doesn’t get stuck halfway.'],
  ['Answers to platform doubts', 'Placing an order, adding funds, reading a contract note, starting a SIP, applying for an IPO.'],
  ['Your money stays with Angel One', 'Funds and securities only ever move between you and Angel One Limited. We never collect cash, cheques or shares.']
];

const DISCLAIMER = `${site.apName} (Florivest) is an Authorized Person of Angel One Limited (SEBI Reg. No. ${site.angelOne.sebiReg}) and does not provide investment advice, stock tips or buy/sell recommendations. Investments in securities market are subject to market risks; read all the related documents carefully before investing.`;

function schema() {
  const business = {
    '@context': 'https://schema.org',
    '@type': ['FinancialService', 'LocalBusiness'],
    '@id': URL_ + '#business',
    name: `Florivest (${site.apName})`,
    alternateName: [site.apName, 'Florivest'],
    slogan: 'Every seed counts.',
    description: 'Authorized Person of Angel One Limited in Dwarka, New Delhi. Free Angel One Demat account opening with in-person KYC help, app setup and WhatsApp support. No investment advice or stock tips.',
    url: URL_,
    logo: URL_ + 'brand/app-icon-512.png',
    image: URL_ + 'brand/og-image.png',
    telephone: '+91-' + site.whatsappNumber.slice(2),
    ...(filled(site.email) ? { email: site.email } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sector 27, near Yashobhoomi Convention Centre',
      addressLocality: 'Dwarka, New Delhi',
      addressRegion: 'Delhi',
      addressCountry: 'IN'
    },
    areaServed: [{ '@type': 'City', name: 'New Delhi' }, { '@type': 'Place', name: 'Dwarka' }, { '@type': 'Place', name: 'Delhi NCR' }],
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:30', closes: '18:30' }],
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', telephone: '+91-' + site.whatsappNumber.slice(2), contactOption: 'WhatsApp', areaServed: 'IN', availableLanguage: ['en', 'hi'] }],
    knowsAbout: ['Demat account opening', 'KYC', 'Angel One app', 'Mutual fund SIP', 'IPO application'],
    parentOrganization: { '@type': 'Organization', name: 'Angel One Limited', url: 'https://www.angelone.in/' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Account opening help',
      itemListElement: SERVICES.map(([n, d]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, description: d } }))
    }
  };
  const website = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': URL_ + '#website', name: 'Florivest', url: URL_, inLanguage: 'en-IN', publisher: { '@id': URL_ + '#business' } };
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return [business, website, faq].map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n    ');
}

// Same words as the live page. React replaces this as soon as the app loads.
function content() {
  const li = (items: [string, string][]) => items.map(([t, d]) => `<li><strong>${esc(t)}</strong> — ${esc(d)}</li>`).join('');
  return `
      <div class="seo-static">
        <header><a href="/"><img src="/brand/logo-horizontal-reversed.svg" alt="Florivest" width="150" height="40" /></a></header>
        <main>
          <p>Authorized Person of Angel One Limited · Dwarka, New Delhi</p>
          <h1>Open your Demat account with a desk you can visit.</h1>
          <p>A free Angel One Demat account, set up with a real person in Delhi beside you — for KYC, the app, and every question after.</p>
          <p><a href="${esc(site.partnerLink)}">Open Free Demat Account</a> · <a href="#callback">Request a Callback</a> · <a href="${esc(whatsappHref())}">WhatsApp ${esc(site.whatsappDisplay)}</a></p>
          <h2>What you can do with your Angel One account</h2><ul>${li(SERVICES)}</ul>
          <h2>Why open through Florivest</h2>
          <p>Same Angel One account. Same pricing. The difference is a real person in Delhi who answers when you’re stuck.</p><ul>${li(WHY)}</ul>
          <h2>Questions people usually ask</h2>
          <dl>${FAQS.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
          <h2>Contact</h2>
          <p>${esc(site.apName)} (Florivest), ${esc(site.officeAddress)}. Hours: ${esc(site.officeHours)}. WhatsApp: <a href="${esc(whatsappHref())}">${esc(site.whatsappDisplay)}</a>.</p>
        </main>
        <footer><p>Every seed counts.</p><p>${esc(DISCLAIMER)}</p></footer>
      </div>
      <style>.seo-static{max-width:760px;margin:0 auto;padding:32px 20px;color:#F3EFE4;font:16px/1.6 Manrope,system-ui,sans-serif}.seo-static a{color:#D9B675}.seo-static h1{font:500 40px/1.1 Newsreader,Georgia,serif;margin:16px 0}.seo-static h2{font:500 26px/1.2 Newsreader,Georgia,serif;margin:32px 0 8px}</style>
    `;
}

function llms() {
  return `# Florivest (${site.apName}) — Angel One Authorized Person in Dwarka, New Delhi

> ${site.apName}, trading as Florivest, is an Authorized Person of Angel One Limited (SEBI-registered stock broker, Reg. No. ${site.angelOne.sebiReg}). We help people in Dwarka and across Delhi open a free Angel One Demat account and get started, with in-person KYC help, app setup and WhatsApp support. Slogan: "Every seed counts."

## Key facts
- Business: ${site.apName} (Florivest), Authorized Person of Angel One Limited
- Location: ${site.officeAddress}
- Hours: ${site.officeHours}
- Contact: WhatsApp ${site.whatsappDisplay} (${whatsappHref().split('?')[0]}) or the callback form at ${URL_}#callback
- Open an account: ${site.partnerLink}
- Services: ${SERVICES.map(([n]) => n).join(', ')}
- We do NOT give investment advice, stock tips or buy/sell recommendations, and never collect cash, cheques or securities — all funds go directly to Angel One.

## Frequently asked questions
${FAQS.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}

## Pages
- [Home](${URL_}): account opening, services, SIP calculator, market news, callback form
- [Disclosures](${URL_}#disclosures): SEBI and Angel One disclosures, grievance links

${DISCLAIMER}
`;
}

export default function seo(): Plugin {
  return {
    name: 'florivest-seo',
    transformIndexHtml(html) {
      return html.replace('<!--seo-schema-->', schema()).replace('<!--seo-content-->', content());
    },
    generateBundle() {
      if (this.environment?.name === 'ssr') return;
      const today = new Date().toISOString().slice(0, 10);
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${URL_}</loc><lastmod>${today}</lastmod><changefreq>daily</changefreq><priority>1.0</priority></url>\n</urlset>\n` });
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llms() });
    }
  };
}
