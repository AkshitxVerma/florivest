import { getTicker } from '../server/market.js';
export default async function handler(_req: any, res: any) {
  try {
    res.setHeader('cache-control', 's-maxage=30, stale-while-revalidate=60');
    res.status(200).json(await getTicker());
  } catch {
    res.status(502).json({ error: 'Market data unavailable' });
  }
}
