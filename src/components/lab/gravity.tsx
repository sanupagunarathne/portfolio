"use client";

import { sfx } from "@/lib/sfx";
import { useRef, useState } from "react";
import { isLight, PlayToggle } from "./controls";
import { pointer, useStage } from "./stage";

type Body = { x: number; y: number; vx: number; vy: number; m: number; hue: number; trail: { x: number; y: number }[]; star?: boolean };
const G = 2400, SOFT = 60;
const radius = (b: Body) => b.star ? 16 : Math.max(2.5, Math.cbrt(b.m) * 2.2);

function system(width: number, height: number): Body[] {
  const cx = width / 2, cy = height / 2, star: Body = { x: cx, y: cy, vx: 0, vy: 0, m: 900, hue: 45, trail: [], star: true };
  const bodies = [star];
  const max = Math.min(width, height) * .45;
  for (let i = 0; i < 7; i++) {
    const r = 50 + (max - 50) * (i + .5) / 7, a = Math.random() * Math.PI * 2, v = Math.sqrt(G * star.m / r);
    bodies.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, vx: -Math.sin(a) * v, vy: Math.cos(a) * v, m: 1 + Math.random() * 6, hue: (i * 52 + 180) % 360, trail: [] });
  }
  return bodies;
}

/** Every body pulls on every other (softened Newtonian gravity), integrated with a leapfrog step. */
export function GravityLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const bodies = useRef<Body[]>([]);
  const aim = useRef<{ x: number; y: number; tx: number; ty: number } | null>(null);
  const [count, setCount] = useState(0);

  const stage = useStage(canvas, ({ ctx, width, height, dt }) => {
    if (!bodies.current.length) bodies.current = system(width, height);
    let list = bodies.current;
    if (dt > 0) {
      const steps = 4, h = dt / steps;
      for (let s = 0; s < steps; s++) {
        for (const a of list) {
          let ax = 0, ay = 0;
          for (const b of list) { if (a === b) continue; const dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy + SOFT, f = G * b.m / (d2 * Math.sqrt(d2)); ax += dx * f; ay += dy * f; }
          a.vx += ax * h; a.vy += ay * h;
        }
        for (const a of list) { a.x += a.vx * h; a.y += a.vy * h; }
      }
      // Bodies that touch merge, conserving momentum.
      for (const a of list) for (const b of list) {
        if (a === b || !a.m || !b.m || Math.hypot(a.x - b.x, a.y - b.y) > radius(a) + radius(b)) continue;
        const [big, small] = a.m >= b.m ? [a, b] : [b, a], m = big.m + small.m;
        big.vx = (big.vx * big.m + small.vx * small.m) / m; big.vy = (big.vy * big.m + small.vy * small.m) / m; const hit = small.m; big.m = m; small.m = 0;
        // A heavier collision lands lower and louder.
        sfx("thud", { pan: (big.x / width * 2 - 1) * .6, volume: Math.min(1, .35 + hit / 40), pitch: Math.max(.5, 1.4 - m / 400) });
      }
      list = list.filter(b => b.m > 0 && Math.abs(b.x - width / 2) < width * 2 && Math.abs(b.y - height / 2) < height * 2);
      for (const b of list) { b.trail.push({ x: b.x, y: b.y }); if (b.trail.length > 90) b.trail.shift(); }
      bodies.current = list;
    }
    if (list.length !== count) setCount(list.length);
    const light = isLight();
    ctx.fillStyle = light ? "#f7f7ed" : "#03040a"; ctx.fillRect(0, 0, width, height);
    for (const b of list) {
      ctx.lineWidth = 1.5;
      for (let k = 1; k < b.trail.length; k++) { ctx.globalAlpha = k / b.trail.length * .8; ctx.strokeStyle = `hsl(${b.hue} 90% 60%)`; ctx.beginPath(); ctx.moveTo(b.trail[k - 1].x, b.trail[k - 1].y); ctx.lineTo(b.trail[k].x, b.trail[k].y); ctx.stroke(); }
      ctx.globalAlpha = 1;
      if (b.star) { const glow = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, 60); glow.addColorStop(0, "#fff3c4"); glow.addColorStop(.3, "#ffb020aa"); glow.addColorStop(1, "#ff6a0000"); ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(b.x, b.y, 60, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = b.star ? "#fff3c4" : `hsl(${b.hue} 90% ${light ? 45 : 65}%)`;
      ctx.beginPath(); ctx.arc(b.x, b.y, radius(b), 0, Math.PI * 2); ctx.fill();
    }
    const a = aim.current;
    if (a) {
      ctx.strokeStyle = light ? "#353532" : "#f2f0e6"; ctx.setLineDash([5, 6]); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(a.x - (a.tx - a.x), a.y - (a.ty - a.y)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#2ec4b6"; ctx.beginPath(); ctx.arc(a.x, a.y, 5, 0, Math.PI * 2); ctx.fill();
    }
  }, (width, height) => { bodies.current = system(width, height); });

  return <div className="lab-experiment">
    <canvas ref={canvas} className="lab-canvas lab-dark" aria-label="Gravity sandbox. Press, pull back and release to launch a planet."
      onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); const p = pointer(event, event.currentTarget); aim.current = { x: p.x, y: p.y, tx: p.x, ty: p.y }; }}
      onPointerMove={event => { if (!aim.current) return; const p = pointer(event, event.currentTarget); aim.current.tx = p.x; aim.current.ty = p.y; if (!stage.playing) stage.redraw(); }}
      onPointerUp={() => {
        const a = aim.current; aim.current = null; if (!a) return;
        sfx("zap", { pan: (a.x / stage.size.current.width * 2 - 1) * .6, pitch: .7 + Math.min(1, Math.hypot(a.x - a.tx, a.y - a.ty) / 200) });
        bodies.current.push({ x: a.x, y: a.y, vx: (a.x - a.tx) * 1.6, vy: (a.y - a.ty) * 1.6, m: 2 + Math.random() * 4, hue: Math.random() * 360, trail: [] });
        if (!stage.playing) stage.setPlaying(true);
      }} />
    <div className="lab-controls">
      <p className="lab-hint">Press, pull back like a slingshot and let go to launch a planet. Close passes fling it away.</p>
      <div className="lab-buttons">
        <button type="button" onClick={() => { const { width, height } = stage.size.current; bodies.current = system(width, height); sfx("swell"); stage.redraw(); }}>New solar system</button>
        <button type="button" onClick={() => { const { height } = stage.size.current; sfx("whoosh", { pan: -.6, pitch: .7 }); bodies.current.push({ x: -20, y: height * (.2 + Math.random() * .3), vx: 150, vy: 25, m: 350, hue: 320, trail: [] }); if (!stage.playing) stage.setPlaying(true); }}>Send a rogue star</button>
        <PlayToggle stage={stage} />
      </div>
      <dl className="lab-readout"><div><dt>Bodies</dt><dd>{count}</dd></div></dl>
    </div>
  </div>;
}
