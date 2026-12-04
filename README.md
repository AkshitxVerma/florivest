# Florivest website

Lead-generation site for Florivest, an Authorized Person of Angel One Limited (Delhi).
React + Vite + TypeScript, with React Bits components (SplitText, ScrollReveal, SpotlightCard, FadeContent, Magnet, CountUp).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173 — includes the /api routes
npm run build      # production build in dist/
```

## Before going live — fill these in

All in `src/config.ts`:

- `partnerLink` — your Angel One partner / referral link
- `apName`, `apRegistration` — exactly as registered with the exchanges
- `officeAddress`, `phoneDisplay`, `phoneHref`, `whatsappNumber`, `email`
- `angelOne.*` — verify SEBI reg. no., registered office, other registrations and the grievance link against Angel One's current AP compliance kit

## Live data

| Feature | File | Source |
|---|---|---|
| Ticker + hover cards | `server/market.ts` | Yahoo Finance chart endpoint (unofficial, delayed). Swap `fetchQuote` for Angel One SmartAPI for production. |
| Market news | `server/news.ts` | RSS: Economic Times, Mint, BusinessLine. Tip-style headlines are filtered out (`TIP_PATTERN`). |
| Callback leads | `server/lead.ts` | Google Sheet via `google-sheet/Code.gs` — see `google-sheet/SETUP.md`. Needs `LEAD_WEBHOOK_URL` + `LEAD_WEBHOOK_SECRET`. Without a URL, local dev writes to `leads.local.jsonl`; the live site refuses to drop leads silently. |

The same server code runs in dev (via the plugin in `vite.config.ts`) and on Vercel (`api/*.ts`).

## Deploy (Vercel)

1. Push this folder to a GitHub repo and import it in Vercel (framework: Vite).
2. Add the env vars `LEAD_WEBHOOK_URL` and `LEAD_WEBHOOK_SECRET` (values in `.env.local`).
3. Deploy. `/api/ticker`, `/api/news` and `/api/lead` become serverless functions automatically.

## Compliance notes

- Never add stock tips, buy/sell calls, target prices or return promises.
- Don't use "Advisor", "Wealth Management" or "Portfolio Management" anywhere — "Authorized Person" or "Partner" only.
- The mandatory SEBI footer lives in `src/components/Footer.tsx`.
