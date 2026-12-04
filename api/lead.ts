import { saveLead, validateLead } from '../server/lead.js';
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const v = validateLead(req.body);
  if (!v.ok) return res.status(v.error === 'spam' ? 200 : 400).json(v.error === 'spam' ? { ok: true } : { error: v.error });
  try {
    await saveLead(v.lead);
    res.status(200).json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Could not save your request. Please call or WhatsApp us.' });
  }
}
