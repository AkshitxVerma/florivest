// Production server for the VPS: serves the built site from dist/ and the /api routes.
// Build: npm run build  ·  Start: npm start  (listens on 127.0.0.1:$PORT, nginx sits in front)
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { getTicker } from './market';
import { getNews } from './news';
import { saveLead, validateLead } from './lead';

try { process.loadEnvFile('.env.local'); } catch { /* no env file: leads go to leads.local.jsonl */ }

const PORT = Number(process.env.PORT ?? 3000);
const HOST = process.env.HOST ?? '127.0.0.1';
const DIST = resolve('dist');

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.woff2': 'font/woff2'
};

function json(res: ServerResponse, status: number, body: unknown, cache = 'no-store') {
  res.writeHead(status, { 'content-type': 'application/json', 'cache-control': cache });
  res.end(JSON.stringify(body));
}

// Simple per-IP limit for the callback form: 5 requests per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

async function readBody(req: IncomingMessage, max = 10_000) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > max) throw new Error('too large');
  }
  return raw;
}

async function api(req: IncomingMessage, res: ServerResponse, path: string) {
  try {
    if (path === '/api/ticker') return json(res, 200, await getTicker(), 'public, max-age=20');
    if (path === '/api/news') return json(res, 200, await getNews(), 'public, max-age=300');
    if (path === '/api/lead') {
      if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
      const ip = String(req.headers['x-real-ip'] ?? req.socket.remoteAddress ?? '');
      if (limited(ip)) return json(res, 429, { error: 'Too many requests. Please message us on WhatsApp instead.' });
      let body: unknown;
      try { body = JSON.parse(await readBody(req)); } catch { return json(res, 400, { error: 'Bad request' }); }
      const v = validateLead(body);
      if (!v.ok) return json(res, v.error === 'spam' ? 200 : 400, v.error === 'spam' ? { ok: true } : { error: v.error });
      await saveLead(v.lead);
      return json(res, 200, { ok: true });
    }
    return json(res, 404, { error: 'Not found' });
  } catch (e) {
    console.error(new Date().toISOString(), path, e);
    return json(res, 502, { error: 'Something went wrong. Please message us on WhatsApp instead.' });
  }
}

async function file(res: ServerResponse, path: string, method: string) {
  let p = normalize(join(DIST, decodeURIComponent(path)));
  if (!p.startsWith(DIST)) return json(res, 400, { error: 'Bad path' });
  try {
    if ((await stat(p)).isDirectory()) p = join(p, 'index.html');
  } catch {
    p = join(DIST, 'index.html'); // single-page site: unknown paths get the home page
  }
  try {
    const data = await readFile(p);
    const immutable = p.startsWith(join(DIST, 'assets'));
    res.writeHead(200, {
      'content-type': TYPES[extname(p)] ?? 'application/octet-stream',
      'cache-control': immutable ? 'public, max-age=31536000, immutable' : 'public, max-age=300'
    });
    res.end(method === 'HEAD' ? undefined : data);
  } catch {
    json(res, 404, { error: 'Not found' });
  }
}

createServer((req, res) => {
  const path = new URL(req.url ?? '/', 'http://x').pathname;
  if (path.startsWith('/api/')) return void api(req, res, path);
  if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Method not allowed' });
  void file(res, path, req.method);
}).listen(PORT, HOST, () => console.log(`Florivest running on http://${HOST}:${PORT}`));
