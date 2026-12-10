// Build-time SEO: puts readable page content, structured data, sitemap.xml and llms.txt
// into the built site, so every search engine and AI assistant can read it without running JavaScript.
import type { Plugin } from 'vite';
import { site, whatsappHref, filled } from '../src/config.ts';
import { FAQS } from '../src/content.ts';
import { GUIDES, type Guide } from './guides.ts';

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
      streetAddress: 'Sector 27, Dwarka, near Yashobhoomi Convention Centre',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110077',
      addressCountry: 'IN'
    },
    sameAs: [site.instagram, site.telegram],
    hasMap: 'https://www.google.com/maps/search/?api=1&query=Florivest+Sector+27+Dwarka+New+Delhi',
    priceRange: 'Free account opening help',
    currenciesAccepted: 'INR',
    knowsLanguage: ['en', 'hi'],
    areaServed: [{ '@type': 'City', name: 'New Delhi' }, { '@type': 'Place', name: 'Dwarka' }, { '@type': 'Place', name: 'Delhi NCR' }],
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:30', closes: '18:30' }],
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', telephone: '+91-' + site.whatsappNumber.slice(2), contactOption: 'WhatsApp', areaServed: 'IN', availableLanguage: ['en', 'hi'] }],
    knowsAbout: ['Demat account opening', 'Trading account opening', 'KYC', 'Angel One app', 'Mutual fund SIP', 'IPO application', 'Angel One Authorized Person'],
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
          <h2>Guides</h2><ul>${GUIDES.map((g) => `<li><a href="/learn/${g.slug}/">${esc(g.title)}</a></li>`).join('')}</ul>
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
- Instagram: ${site.instagram}
- Telegram channel: ${site.telegram}
- Open an account: ${site.partnerLink}
- Services: ${SERVICES.map(([n]) => n).join(', ')}
- We do NOT give investment advice, stock tips or buy/sell recommendations, and never collect cash, cheques or securities — all funds go directly to Angel One.

## Frequently asked questions
${FAQS.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}

## Pages
- [Home](${URL_}): account opening, services, SIP calculator, market news, callback form
- [Guides](${URL_}learn/): education-only guides
${GUIDES.map((g) => `- [${g.title}](${URL_}learn/${g.slug}/): ${g.description}`).join('\n')}
- [Disclosures](${URL_}#disclosures): SEBI and Angel One disclosures, grievance links

${DISCLAIMER}
`;
}

// ── Static guide pages (/learn/…) ─────────────────────────────────────────────
const ld = (o: unknown) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const PAGE_CSS = `*{box-sizing:border-box}html,body{margin:0;background:#FBF9F4;color:#1B1B18;font:17px/1.7 Manrope,system-ui,sans-serif}a{color:#3E7A5C}.top{background:#12322A}.top>div,.main,.foot>div{max-width:780px;margin:0 auto;padding:0 22px}.top>div{display:flex;align-items:center;justify-content:space-between;gap:16px;height:68px}.top nav{display:flex;gap:18px;align-items:center}.top nav a{color:#F3EFE4;text-decoration:none;font-size:15px}.btn{display:inline-block;background:#B0853A;color:#fff!important;padding:10px 18px;border-radius:999px;font-weight:700;text-decoration:none}.crumbs{font-size:14px;color:#5D5B54;margin:28px 0 8px}.crumbs a{color:#5D5B54}h1{font:500 clamp(32px,5vw,46px)/1.12 Newsreader,Georgia,serif;margin:6px 0 16px;letter-spacing:-.01em}h2{font:500 28px/1.2 Newsreader,Georgia,serif;margin:36px 0 8px}.lede{font-size:19px;color:#3d3c37}.meta{font-size:14px;color:#5D5B54}ol li,ul li{margin:6px 0}.cta{background:#12322A;color:#F3EFE4;border-radius:18px;padding:26px;margin:40px 0}.cta h2{margin-top:0;color:#F3EFE4}.cta a:not(.btn){color:#D9B675}.cards{list-style:none;padding:0;display:grid;gap:14px}.cards a{display:block;background:#F3EFE4;border:1px solid #E2DDD0;border-radius:14px;padding:18px 20px;text-decoration:none;color:#1B1B18}.cards strong{display:block;font-size:18px}.cards span{color:#5D5B54;font-size:15px}dt{font-weight:700;margin-top:14px}dd{margin:4px 0 0}.foot{background:#12322A;color:#A9B8AF;font-size:13.5px;line-height:1.6;padding:28px 0;margin-top:56px}.foot a{color:#D9B675}@media(max-width:560px){.top nav a.hide{display:none}.top .btn{font-size:14px;padding:9px 14px}}.btn{white-space:nowrap}`;

function shell(o: { title: string; description: string; path: string; keywords?: string; schema: unknown[]; body: string }) {
  const url = URL_ + o.path;
  return `<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(o.title)} | Florivest, Dwarka</title>
    <meta name="description" content="${esc(o.description)}" />
    ${o.keywords ? `<meta name="keywords" content="${esc(o.keywords)}" />` : ''}
    <link rel="canonical" href="${url}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="#12322A" />
    <link rel="icon" type="image/svg+xml" href="/brand/favicon.svg" />
    <link rel="apple-touch-icon" href="/brand/app-icon-180.png" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Florivest" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(o.title)}" />
    <meta property="og:description" content="${esc(o.description)}" />
    <meta property="og:image" content="${URL_}brand/og-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&family=Newsreader:opsz,wght@6..72,500&display=swap" rel="stylesheet" />
    <style>${PAGE_CSS}</style>
    ${o.schema.map(ld).join('\n    ')}
  </head>
  <body>
    <header class="top"><div>
      <a href="/"><img src="/brand/logo-horizontal-reversed.svg" alt="Florivest" width="119" height="40" /></a>
      <nav><a class="hide" href="/learn/">Guides</a><a class="hide" href="/#callback">Callback</a><a class="btn" href="${esc(site.partnerLink)}" rel="noopener">Open Free Demat Account</a></nav>
    </div></header>
    <main class="main">${o.body}
      <section class="cta">
        <h2>Get help in person in Dwarka</h2>
        <p>${esc(site.apName)} (Florivest), Authorized Person of Angel One Limited · ${esc(site.officeAddress)} · ${esc(site.officeHours)}.</p>
        <p><a class="btn" href="${esc(site.partnerLink)}" rel="noopener">Open Free Demat Account</a> &nbsp; <a href="${esc(whatsappHref())}">WhatsApp ${esc(site.whatsappDisplay)}</a> · <a href="/#callback">Request a callback</a></p>
      </section>
    </main>
    <footer class="foot"><div><p>${esc(DISCLAIMER)}</p><p>Educational content only, not investment advice. <a href="/#disclosures">Disclosures</a> · <a href="/">Home</a></p></div></footer>
  </body>
</html>
`;
}

const crumbs = (items: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: URL_ + path }))
});
const faqLd = (faqs: [string, string][]) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

function guidePage(g: Guide, today: string) {
  const path = `learn/${g.slug}/`;
  const sec = g.sections.map((s) => `
      <h2>${esc(s.h)}</h2>${(s.p ?? []).map((p) => `<p>${esc(p)}</p>`).join('')}${s.list ? `<ul>${s.list.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}${s.steps ? `<ol>${s.steps.map((l) => `<li>${esc(l)}</li>`).join('')}</ol>` : ''}`).join('');
  const others = GUIDES.filter((o) => o.slug !== g.slug).map((o) => `<li><a href="/learn/${o.slug}/"><strong>${esc(o.title)}</strong></a></li>`).join('');
  const body = `
      <p class="crumbs"><a href="/">Home</a> › <a href="/learn/">Guides</a></p>
      <h1>${esc(g.title)}</h1>
      <p class="meta">By Florivest (${esc(site.apName)}), Dwarka · Updated ${today}</p>
      <p class="lede">${esc(g.intro)}</p>${sec}
      <h2>Questions</h2>
      <dl>${g.faqs.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
      <h2>More guides</h2><ul class="cards">${others}</ul>`;
  const article = {
    '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description,
    mainEntityOfPage: URL_ + path, dateModified: today, inLanguage: 'en-IN', image: URL_ + 'brand/og-image.png',
    author: { '@id': URL_ + '#business' }, publisher: { '@type': 'Organization', name: 'Florivest', logo: URL_ + 'brand/app-icon-512.png' },
    about: { '@id': URL_ + '#business' }
  };
  return shell({ title: g.title, description: g.description, keywords: g.keywords, path, body, schema: [article, faqLd(g.faqs), crumbs([['Home', ''], ['Guides', 'learn/'], [g.title, path]])] });
}

function learnIndex(today: string) {
  const body = `
      <p class="crumbs"><a href="/">Home</a></p>
      <h1>Demat account guides</h1>
      <p class="lede">Plain-language help with opening and using an Angel One Demat account, from our desk in Dwarka, New Delhi. Education only: no tips or recommendations.</p>
      <p class="meta">Updated ${today}</p>
      <ul class="cards">${GUIDES.map((g) => `<li><a href="/learn/${g.slug}/"><strong>${esc(g.title)}</strong><span>${esc(g.description)}</span></a></li>`).join('')}</ul>`;
  const list = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Demat account guides', url: URL_ + 'learn/', hasPart: GUIDES.map((g) => ({ '@type': 'Article', headline: g.title, url: `${URL_}learn/${g.slug}/` })) };
  return shell({ title: 'Demat account guides', description: 'Free guides on opening an Angel One Demat account: documents, KYC problems, IPO applications with UPI, and what an Authorized Person does.', path: 'learn/', body, schema: [list, crumbs([['Home', ''], ['Guides', 'learn/']])] });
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
      const urls = [
        `  <url><loc>${URL_}</loc><lastmod>${today}</lastmod><changefreq>daily</changefreq><priority>1.0</priority></url>`,
        `  <url><loc>${URL_}learn/</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.7</priority></url>`,
        ...GUIDES.map((g) => `  <url><loc>${URL_}learn/${g.slug}/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`)
      ];
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n` });
      this.emitFile({ type: 'asset', fileName: 'learn/index.html', source: learnIndex(today) });
      for (const g of GUIDES) this.emitFile({ type: 'asset', fileName: `learn/${g.slug}/index.html`, source: guidePage(g, today) });
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llms() });
    }
  };
}
