// Callback leads. Validates input, then forwards to LEAD_WEBHOOK_URL
// (e.g. a Google Apps Script web app that appends to a Sheet, or a Zapier/Make hook).
// Without a webhook (local dev) leads are written to leads.local.jsonl.

export type Lead = { name: string; phone: string; interest: string; consent: boolean; website?: string };

const INTERESTS = [
  'Stocks & Intraday',
  'Futures & Options',
  'Mutual Funds & SIPs',
  'IPOs',
  'Not sure yet — need guidance on the app'
];

export function validateLead(body: unknown): { ok: true; lead: Lead } | { ok: false; error: string } {
  const b = (body ?? {}) as Partial<Lead>;
  if (b.website) return { ok: false, error: 'spam' }; // honeypot
  const name = String(b.name ?? '').trim().slice(0, 80);
  const phone = String(b.phone ?? '').replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
  const interest = String(b.interest ?? '');
  if (name.length < 2) return { ok: false, error: 'Please enter your name.' };
  if (!/^[6-9]\d{9}$/.test(phone)) return { ok: false, error: 'Please enter a valid 10-digit Indian mobile number.' };
  if (!INTERESTS.includes(interest)) return { ok: false, error: 'Please choose what you want to invest in.' };
  if (b.consent !== true) return { ok: false, error: 'Please tick the consent box so we can call you.' };
  return { ok: true, lead: { name, phone, interest, consent: true } };
}

export async function saveLead(lead: Lead): Promise<void> {
  const record = { ...lead, at: new Date().toISOString() };
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    // Google Apps Script answers with a redirect; fetch follows it and returns the script's JSON.
    const r = await fetch(hook, {
      method: 'POST',
      headers: { 'content-type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...record, secret: process.env.LEAD_WEBHOOK_SECRET ?? '' }),
      redirect: 'follow'
    });
    const j = (await r.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!r.ok || !j?.ok) throw new Error(`Lead sheet rejected the request: ${j?.error ?? r.status}`);
    return;
  }
  if (process.env.VERCEL) throw new Error('LEAD_WEBHOOK_URL is not set');
  const { appendFile } = await import('node:fs/promises');
  await appendFile('leads.local.jsonl', JSON.stringify(record) + '\n');
}
