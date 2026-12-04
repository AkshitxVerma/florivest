import { getNews } from '../server/news.js';
export default async function handler(_req: any, res: any) {
  try {
    res.setHeader('cache-control', 's-maxage=600, stale-while-revalidate=1200');
    res.status(200).json(await getNews());
  } catch {
    res.status(502).json({ error: 'News unavailable' });
  }
}
