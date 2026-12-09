import { useEffect, useRef } from 'react';

// Refract "glass" light: sun through a studio window, the panes falling at a low
// angle with a warm and a cool edge, and a prism fan crossing the patch.
// All canvases that share one `reference` element draw the same light in the same
// place, so the light on the ground and the light over the photo line up.
// Drifts slowly (one band crosses in about 60 s), pauses off screen, and draws one
// still frame under reduced motion.

const token = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function drawLight(ctx, w, h, ox, oy, refW, refH, t, mode, c) {
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(-ox, -oy);

  if (mode === 'ground') {
    // the room's shade, so the sun has something to fall on
    const g = ctx.createLinearGradient(0, 0, refW, refH);
    g.addColorStop(0, c.paper);
    g.addColorStop(0.45, c.shade);
    g.addColorStop(1, c.shade2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, refW, refH);
  }

  const drift = Math.sin(t / 60000 * Math.PI * 2) * refW * 0.04;
  const skew = refH * 0.55;
  const top = -refH * 0.1;
  const bottom = refH * 1.1;
  const paneW = refW * 0.12;
  const gap = refW * 0.025;
  const startX = refW * 0.3 + drift;

  ctx.filter = `blur(${Math.max(6, refW * 0.012)}px)`;
  for (let i = 0; i < 3; i += 1) {
    const x = startX + i * (paneW + gap);
    const pane = new Path2D();
    pane.moveTo(x + skew, top);
    pane.lineTo(x + skew + paneW, top);
    pane.lineTo(x + paneW, bottom);
    pane.lineTo(x, bottom);
    pane.closePath();
    ctx.globalAlpha = mode === 'ground' ? 0.95 : 0.55;
    ctx.fillStyle = c.light;
    ctx.fill(pane);

    // the warm edge and the cool edge of each pane
    const edge = (dx, color, wide) => {
      const p = new Path2D();
      p.moveTo(x + skew + dx, top);
      p.lineTo(x + skew + dx + wide, top);
      p.lineTo(x + dx + wide, bottom);
      p.lineTo(x + dx, bottom);
      p.closePath();
      ctx.fillStyle = color;
      ctx.fill(p);
    };
    ctx.globalAlpha = mode === 'ground' ? 0.35 : 0.22;
    edge(-paneW * 0.08, c.spec1, paneW * 0.08);
    edge(paneW, c.spec3, paneW * 0.07);
  }

  // the prism fan
  const fx = refW * 0.18 + drift * 1.5;
  const fy = refH * 0.08;
  const colors = [c.spec1, c.spec2, c.spec3, c.spec4];
  ctx.filter = `blur(${Math.max(10, refW * 0.02)}px)`;
  colors.forEach((color, i) => {
    const a0 = 0.62 + i * 0.045 + Math.sin(t / 47000 + i) * 0.01;
    const a1 = a0 + 0.04;
    const r = Math.hypot(refW, refH);
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx + Math.cos(a0) * r, fy + Math.sin(a0) * r);
    ctx.lineTo(fx + Math.cos(a1) * r, fy + Math.sin(a1) * r);
    ctx.closePath();
    ctx.globalAlpha = mode === 'ground' ? 0.3 : 0.18;
    ctx.fillStyle = color;
    ctx.fill();
  });
  ctx.restore();
  ctx.filter = 'none';
  ctx.globalAlpha = 1;
}

export default function Light({ reference, mode = 'ground', className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const refEl = reference?.current || canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const c = {
      paper: token('--color-paper'), shade: token('--color-paper-3'), shade2: token('--color-paper-2'),
      light: token('--color-light'),
      spec1: token('--spec-1'), spec2: token('--spec-2'), spec3: token('--spec-3'), spec4: token('--spec-4'),
    };
    let raf = 0;
    let visible = true;
    let geom = null;

    const measure = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      const r = canvas.getBoundingClientRect();
      const rr = refEl.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      geom = { dpr, w: r.width, h: r.height, ox: r.left - rr.left, oy: r.top - rr.top, refW: rr.width, refH: rr.height };
    };
    const frame = (now) => {
      const g = geom;
      ctx.setTransform(g.dpr, 0, 0, g.dpr, 0, 0);
      drawLight(ctx, g.w, g.h, g.ox, g.oy, g.refW, g.refH, reduce ? 0 : now, mode, c);
      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    measure();
    frame(0);
    const ro = new ResizeObserver(() => { measure(); frame(performance.now()); });
    ro.observe(canvas);
    ro.observe(refEl);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [reference, mode]);

  return <canvas ref={ref} className={`light light--${mode} ${className}`} aria-hidden="true" />;
}
