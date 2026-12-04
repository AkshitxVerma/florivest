import { useEffect, useMemo, useState } from 'react';
import FadeContent from './reactbits/FadeContent';
import { ArrowUR } from './Icons';
import { istTime, timeAgo } from '../lib';

type Item = { id: string; title: string; snippet: string; url: string; source: string; image: string | null; published: number; category: string };
const CATS = ['All', 'Markets', 'Economy', 'Policy', 'IPOs', 'Mutual Funds'];

function Meta({ n }: { n: Item }) {
  return (
    <div className="meta">
      <span className="cat">{n.category}</span><span className="sep" />
      <span>{n.source}</span><span className="sep" />
      <time dateTime={new Date(n.published).toISOString()}>{n.published ? timeAgo(n.published) : ''}</time>
    </div>
  );
}

function Img({ src, alt }: { src: string | null; alt: string }) {
  const [ok, setOk] = useState(true);
  if (!src || !ok) return null;
  return <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" onError={() => setOk(false)} />;
}

export default function News() {
  const [items, setItems] = useState<Item[] | null>(null);
  const [updated, setUpdated] = useState(0);
  const [err, setErr] = useState(false);
  const [cat, setCat] = useState('All');
  const [shown, setShown] = useState(9);

  useEffect(() => {
    const load = async () => {
      try {
        const r = await fetch('/api/news');
        if (!r.ok) throw new Error();
        const j = await r.json();
        setItems(j.items ?? []);
        setUpdated(j.updated ?? Date.now());
        setErr(false);
      } catch {
        setErr(true);
        setItems((x) => x ?? []);
      }
    };
    load();
    const id = setInterval(load, 10 * 60_000);
    return () => clearInterval(id);
  }, []);

  const list = useMemo(() => (items ?? []).filter((n) => cat === 'All' || n.category === cat), [items, cat]);
  const lead = list.find((n) => n.image) ?? list[0];
  const rest = list.filter((n) => n !== lead);
  const side = rest.slice(0, 4);
  const more = rest.slice(4, shown);

  return (
    <section className="section paper" id="news" aria-labelledby="news-title">
      <div className="wrap">
        <FadeContent className="sec-head" duration={0.9}>
          <div>
            <span className="label"><span className="seed" /> 04 — Market News</span>
            <h2 id="news-title">Today in <em>Indian markets.</em></h2>
          </div>
          <p>Live headlines from India’s business press, refreshed through the day. Read the full story on the publisher’s site.</p>
        </FadeContent>

        <div className="news-top">
          <div className="chips" role="group" aria-label="Filter news by topic">
            {CATS.map((c) => (
              <button key={c} className="chip-btn" aria-pressed={cat === c} onClick={() => { setCat(c); setShown(9); }}>{c}</button>
            ))}
          </div>
          {updated > 0 && <span className="updated num"><span className="dot live" /> Updated {istTime(updated)} IST</span>}
        </div>

        {items === null ? (
          <div className="news-grid" aria-busy="true">
            <div style={{ display: 'grid', gap: 16 }}><div className="skel" style={{ aspectRatio: '16/9' }} /><div className="skel" style={{ height: 32 }} /><div className="skel" style={{ height: 18, width: '70%' }} /></div>
            <div style={{ display: 'grid', gap: 18, alignContent: 'start' }}>{[0, 1, 2, 3].map((i) => <div key={i} className="skel" style={{ height: 72 }} />)}</div>
          </div>
        ) : !list.length ? (
          <div className="empty">{err ? 'News is unavailable right now. Please check back shortly.' : 'No stories in this topic yet today.'}</div>
        ) : (
          <>
            <div className="news-grid">
              {lead && (
                <a className="lead-story" href={lead.url} target="_blank" rel="noopener nofollow">
                  {lead.image && <div className="img"><Img src={lead.image} alt="" /></div>}
                  <Meta n={lead} />
                  <h3>{lead.title}</h3>
                  {lead.snippet && <p>{lead.snippet}</p>}
                  <span className="read-out">Read on {lead.source} <ArrowUR /></span>
                </a>
              )}
              <div className="news-list">
                {side.map((n) => (
                  <a key={n.id} className={`news-row ${n.image ? '' : 'noimg'}`} href={n.url} target="_blank" rel="noopener nofollow">
                    <div><Meta n={n} /><h4>{n.title}</h4></div>
                    {n.image && <div className="thumb"><Img src={n.image} alt="" /></div>}
                  </a>
                ))}
              </div>
            </div>
            {!!more.length && (
              <div className="news-more">
                {more.map((n) => (
                  <a key={n.id} className="news-row noimg" href={n.url} target="_blank" rel="noopener nofollow">
                    <div><Meta n={n} /><h4>{n.title}</h4></div>
                  </a>
                ))}
              </div>
            )}
          </>
        )}

        <div className="news-foot">
          <p>Headlines from third-party publishers (The Economic Times, Mint, BusinessLine). Florivest does not write or endorse them and they are not investment recommendations. Stories that read like tips or buy/sell calls are filtered out.</p>
          {shown < rest.length && (
            <button className="btn btn-outline btn-sm" onClick={() => setShown((s) => s + 9)}>Load more</button>
          )}
        </div>
      </div>
    </section>
  );
}
