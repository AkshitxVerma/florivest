import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../lib';

/**
 * The Florivest sunflower, drawn live from the brand rule:
 * seed n sits at angle n × 137.5° and radius √n; dots grow outward like compounding.
 * Seeds bloom from the centre on load, the head turns very slowly,
 * and seeds near the cursor drift away and spring back.
 */
const GA = Math.PI * (3 - Math.sqrt(5));

type Props = { seeds?: number; principal?: number; ink?: string; gold?: string; className?: string; label?: string };

export default function Bloom({ seeds = 377, principal = 89, ink = '#F3EFE4', gold = '#B0853A', className, label }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext('2d')!;
    let w = 0, dpr = 1, raf = 0, visible = true;
    const start = performance.now();
    const pointer = { x: -9999, y: -9999 };
    const off = new Float32Array(seeds * 2);
    const vel = new Float32Array(seeds * 2);

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = cv.clientWidth;
      cv.width = w * dpr;
      cv.height = w * dpr;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(draw); });
    io.observe(cv);

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => { pointer.x = pointer.y = -9999; };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    function draw(now: number) {
      raf = 0;
      const t = reduced ? 1e9 : now - start;
      const R = w * 0.46, cx = w / 2, cy = w / 2;
      const rot = reduced ? 0 : t * 0.000035;
      const mn = w * 0.0042, mx = w * 0.0125;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, w);
      let settling = false;
      for (let k = 0; k < seeds; k++) {
        const i = k + 1, f = i / seeds;
        const appear = Math.min(1, Math.max(0, (t - 200 - k * 4.2) / 700));
        if (appear < 1) settling = true;
        const e = 1 - Math.pow(1 - appear, 3);
        const r = R * Math.sqrt((i - 0.5) / seeds) * (0.6 + 0.4 * e);
        const a = i * GA + rot;
        let x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        // cursor push with a spring back
        const dx = x - pointer.x, dy = y - pointer.y, d2 = dx * dx + dy * dy, rad = w * 0.16;
        let fx = 0, fy = 0;
        if (!reduced && d2 < rad * rad) {
          const d = Math.sqrt(d2) || 1, p = (1 - d / rad) ** 2 * w * 0.05;
          fx = (dx / d) * p; fy = (dy / d) * p;
        }
        const j = k * 2;
        vel[j] = (vel[j] + (fx - off[j]) * 0.08) * 0.82;
        vel[j + 1] = (vel[j + 1] + (fy - off[j + 1]) * 0.08) * 0.82;
        off[j] += vel[j]; off[j + 1] += vel[j + 1];
        if (Math.abs(vel[j]) + Math.abs(vel[j + 1]) > 0.01) settling = true;
        x += off[j]; y += off[j + 1];
        const isGold = k < principal;
        const breathe = isGold && !reduced ? 1 + 0.12 * Math.sin(t * 0.0016 - k * 0.15) : 1;
        const size = mn * Math.pow(mx / mn, f) * e * breathe;
        ctx.globalAlpha = isGold ? 1 : 0.35 + 0.65 * f;
        ctx.fillStyle = isGold ? gold : ink;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0, size), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (visible && (!reduced || settling)) raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [seeds, principal, ink, gold, reduced]);

  return <canvas ref={ref} className={className} role="img" aria-label={label ?? 'Florivest sunflower mark: brass seeds of principal surrounded by green rings of growth'} />;
}
