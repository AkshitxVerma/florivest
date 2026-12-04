// Market data for the ticker strip.
//
// Source today: Yahoo Finance's public chart endpoint (unofficial, may be ~delayed,
// fine for development and as a fallback). For production, swap `fetchQuote` for
// Angel One SmartAPI's LTP/quote endpoint (needs API key + client code + TOTP in env
// vars) once Angel One confirms you may display its data on a public website.

export type Quote = {
  symbol: string;
  name: string;
  kind: 'index' | 'stock';
  price: number;
  change: number;
  changePct: number;
  open: number | null;
  high: number | null;
  low: number | null;
  prevClose: number;
  high52: number | null;
  low52: number | null;
  spark: number[];
  time: number; // unix seconds of last trade
};

export type TickerPayload = { quotes: Quote[]; updated: number; source: string };

const SYMBOLS: { y: string; symbol: string; name: string; kind: Quote['kind'] }[] = [
  { y: '^NSEI', symbol: 'NIFTY 50', name: 'Nifty 50 Index', kind: 'index' },
  { y: '^BSESN', symbol: 'SENSEX', name: 'S&P BSE Sensex', kind: 'index' },
  { y: '^NSEBANK', symbol: 'NIFTY BANK', name: 'Nifty Bank Index', kind: 'index' },
  { y: '^INDIAVIX', symbol: 'INDIA VIX', name: 'India Volatility Index', kind: 'index' },
  { y: 'RELIANCE.NS', symbol: 'RELIANCE', name: 'Reliance Industries', kind: 'stock' },
  { y: 'HDFCBANK.NS', symbol: 'HDFCBANK', name: 'HDFC Bank', kind: 'stock' },
  { y: 'ICICIBANK.NS', symbol: 'ICICIBANK', name: 'ICICI Bank', kind: 'stock' },
  { y: 'INFY.NS', symbol: 'INFY', name: 'Infosys', kind: 'stock' },
  { y: 'TCS.NS', symbol: 'TCS', name: 'Tata Consultancy Services', kind: 'stock' },
  { y: 'SBIN.NS', symbol: 'SBIN', name: 'State Bank of India', kind: 'stock' },
  { y: 'BHARTIARTL.NS', symbol: 'BHARTIARTL', name: 'Bharti Airtel', kind: 'stock' },
  { y: 'ITC.NS', symbol: 'ITC', name: 'ITC', kind: 'stock' },
  { y: 'LT.NS', symbol: 'LT', name: 'Larsen & Toubro', kind: 'stock' },
  { y: 'AXISBANK.NS', symbol: 'AXISBANK', name: 'Axis Bank', kind: 'stock' },
  { y: 'KOTAKBANK.NS', symbol: 'KOTAKBANK', name: 'Kotak Mahindra Bank', kind: 'stock' },
  { y: 'HINDUNILVR.NS', symbol: 'HINDUNILVR', name: 'Hindustan Unilever', kind: 'stock' },
  { y: 'MARUTI.NS', symbol: 'MARUTI', name: 'Maruti Suzuki', kind: 'stock' },
  { y: 'SUNPHARMA.NS', symbol: 'SUNPHARMA', name: 'Sun Pharmaceutical', kind: 'stock' },
  { y: 'TATASTEEL.NS', symbol: 'TATASTEEL', name: 'Tata Steel', kind: 'stock' }
];

const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);

async function fetchQuote(s: (typeof SYMBOLS)[number]): Promise<Quote | null> {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s.y)}?range=1d&interval=5m`;
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; FlorivestTicker/1.0)' } });
  if (!res.ok) return null;
  const json = (await res.json()) as any;
  const r = json?.chart?.result?.[0];
  const m = r?.meta;
  if (!m) return null;
  const price = num(m.regularMarketPrice);
  const prev = num(m.chartPreviousClose) ?? num(m.previousClose);
  if (price == null || prev == null) return null;
  const q = r.indicators?.quote?.[0] ?? {};
  const closes: number[] = (q.close ?? []).filter((v: unknown) => num(v) != null);
  const opens: number[] = (q.open ?? []).filter((v: unknown) => num(v) != null);
  const step = Math.max(1, Math.floor(closes.length / 40));
  return {
    symbol: s.symbol,
    name: s.name,
    kind: s.kind,
    price,
    change: price - prev,
    changePct: ((price - prev) / prev) * 100,
    open: opens[0] ?? null,
    high: num(m.regularMarketDayHigh),
    low: num(m.regularMarketDayLow),
    prevClose: prev,
    high52: num(m.fiftyTwoWeekHigh),
    low52: num(m.fiftyTwoWeekLow),
    spark: closes.filter((_, i) => i % step === 0 || i === closes.length - 1),
    time: num(m.regularMarketTime) ?? 0
  };
}

let cache: { at: number; data: TickerPayload } | null = null;
const TTL = 30_000;

export async function getTicker(): Promise<TickerPayload> {
  if (cache && Date.now() - cache.at < TTL) return cache.data;
  const settled = await Promise.allSettled(SYMBOLS.map(fetchQuote));
  const quotes = settled.flatMap((r) => (r.status === 'fulfilled' && r.value ? [r.value] : []));
  if (!quotes.length && cache) return cache.data; // keep last good data on a bad fetch
  const data: TickerPayload = { quotes, updated: Date.now(), source: 'Yahoo Finance (delayed)' };
  cache = { at: Date.now(), data };
  return data;
}
