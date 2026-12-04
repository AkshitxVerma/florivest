// Market news from publisher RSS feeds (free, no API key).
// Only headline, source, short snippet, image and a link out are kept — never full articles.
import { XMLParser } from 'fast-xml-parser';

export type NewsItem = {
  id: string;
  title: string;
  snippet: string;
  url: string;
  source: string;
  image: string | null;
  published: number;
  category: 'Markets' | 'Economy' | 'IPOs' | 'Mutual Funds' | 'Policy';
};

export type NewsPayload = { items: NewsItem[]; updated: number };

const FEEDS = [
  { source: 'The Economic Times', url: 'https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms' },
  { source: 'Mint', url: 'https://www.livemint.com/rss/markets' },
  { source: 'BusinessLine', url: 'https://www.thehindubusinessline.com/markets/feeder/default.rss' }
];

// Compliance: drop anything that reads like a tip, call or promise.
const TIP_PATTERN =
  /\b(buy|sell|target price|targets?|stop ?loss|stocks? to (buy|watch|pick)|top picks?|multibagger|tips?|recommend(ation|s|ed)?|calls?|guaranteed|assured|sure.?shot|jackpot|should you|accumulate|book profits?|upside|downside|to watch|key levels?|levels? to|analysts? (see|says?|expects?|likes?|bullish|bearish)|bullish|bearish|breakout|technical view|brokerages? (see|says?|recommends?))\b/i;

const parser = new XMLParser({ ignoreAttributes: false });

const strip = (s: unknown) =>
  String(s ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&[a-z]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, s.lastIndexOf(' ', n)) + '…' : s);

function categorise(text: string): NewsItem['category'] {
  const t = text.toLowerCase();
  if (/\bipo|listing|grey market|gmp\b/.test(t)) return 'IPOs';
  if (/mutual fund|\bsip\b|\bamfi\b|\bnav\b|\bamc\b/.test(t)) return 'Mutual Funds';
  if (/\brbi\b|\bsebi\b|repo|policy|regulator|circular|budget|government/.test(t)) return 'Policy';
  if (/gdp|inflation|cpi|economy|rupee|fiscal|trade deficit|bond|yield/.test(t)) return 'Economy';
  return 'Markets';
}

function imageOf(it: any): string | null {
  const enc = it.enclosure?.['@_url'];
  const media = it['media:content']?.['@_url'] ?? it['media:thumbnail']?.['@_url'];
  const fromHtml = String(it.description ?? '').match(/<img[^>]+src="([^"]+)"/)?.[1];
  const url = enc || media || fromHtml || null;
  return url && /^https:\/\//.test(url) ? url : null;
}

async function readFeed(f: (typeof FEEDS)[number]): Promise<NewsItem[]> {
  const res = await fetch(f.url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; FlorivestNews/1.0)' } });
  if (!res.ok) return [];
  const doc = parser.parse(await res.text());
  const raw = doc?.rss?.channel?.item;
  const items: any[] = Array.isArray(raw) ? raw : raw ? [raw] : [];
  return items.flatMap((it) => {
    const title = strip(it.title);
    const snippet = clip(strip(it.description), 200);
    const url = typeof it.link === 'string' ? it.link.trim() : '';
    if (!title || !/^https:\/\//.test(url)) return [];
    if (TIP_PATTERN.test(title) || TIP_PATTERN.test(snippet)) return [];
    const published = Date.parse(it.pubDate ?? '') || 0;
    return [{ id: url, title, snippet, url, source: f.source, image: imageOf(it), published, category: categorise(`${title} ${snippet}`) }];
  });
}

let cache: { at: number; data: NewsPayload } | null = null;
const TTL = 10 * 60_000;

export async function getNews(): Promise<NewsPayload> {
  if (cache && Date.now() - cache.at < TTL) return cache.data;
  const settled = await Promise.allSettled(FEEDS.map(readFeed));
  const seen = new Set<string>();
  const items = settled
    .flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
    .filter((n) => {
      const k = n.title.toLowerCase().slice(0, 60);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .sort((a, b) => b.published - a.published)
    .slice(0, 40);
  if (!items.length && cache) return cache.data;
  const data = { items, updated: Date.now() };
  cache = { at: Date.now(), data };
  return data;
}
