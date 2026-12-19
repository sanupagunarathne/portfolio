"use client";

import { sfx } from "@/lib/sfx";
import { useEffect, useRef, useState } from "react";
import { isLight, PlayToggle } from "./controls";
import { pointer, useStage } from "./stage";

type Boid = { x: number; y: number; vx: number; vy: number };
const RADIUS = 46, PERSONAL = 18, MAX = 150, MIN = 60;

function spawn(width: number, height: number) {
  const count = width < 600 ? 130 : 230;
  return Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    return { x: Math.random() * width, y: Math.random() * height, vx: Math.cos(angle) * 90, vy: Math.sin(angle) * 90 };
  });
}

/** Reynolds' boids: each bird only looks at neighbours within 46 px, yet the flock moves as one. */
export function FlockLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const boids = useRef<Boid[]>([]);
  const predator = useRef<Boid | null>(null);
  const target = useRef<{ x: number; y: number } | null>(null);
  const [mode, setMode] = useState<"attract" | "scatter">("scatter");
  const [weights, setWeights] = useState({ align: 1, cohere: 1, separate: 1.4 });
  const [hawk, setHawk] = useState(false);
  const settings = useRef({ mode, weights });
  useEffect(() => { settings.current = { mode, weights }; }, [mode, weights]);

  const stage = useStage(canvas, ({ ctx, width, height, dt }) => {
    if (!boids.current.length) boids.current = spawn(width, height);
    const list = boids.current, { align, cohere, separate } = settings.current.weights;
    if (dt > 0) {
      // Bucket birds into a grid so each one only checks nearby cells.
      const cell = RADIUS, cols = Math.ceil(width / cell) + 1, grid = new Map<number, Boid[]>();
      for (const b of list) { const key = Math.floor(b.x / cell) + Math.floor(b.y / cell) * cols; const bucket = grid.get(key); if (bucket) bucket.push(b); else grid.set(key, [b]); }
      for (const b of list) {
        let ax = 0, ay = 0, cx = 0, cy = 0, sx = 0, sy = 0, n = 0;
        const gx = Math.floor(b.x / cell), gy = Math.floor(b.y / cell);
        for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) for (const o of grid.get(gx + ox + (gy + oy) * cols) ?? []) {
          if (o === b) continue;
          const dx = o.x - b.x, dy = o.y - b.y, d = Math.hypot(dx, dy);
          if (d > RADIUS) continue;
          ax += o.vx; ay += o.vy; cx += o.x; cy += o.y; n++;
          if (d < PERSONAL && d > 0) { sx -= dx / d * (PERSONAL - d); sy -= dy / d * (PERSONAL - d); }
        }
        let fx = 0, fy = 0;
        if (n) { fx += (ax / n - b.vx) * .9 * align + (cx / n - b.x) * .9 * cohere; fy += (ay / n - b.vy) * .9 * align + (cy / n - b.y) * .9 * cohere; }
        fx += sx * 6 * separate; fy += sy * 6 * separate;
        const t = target.current;
        if (t) {
          const dx = t.x - b.x, dy = t.y - b.y, d = Math.hypot(dx, dy) || 1;
          const pull = settings.current.mode === "attract" ? 160 : d < 140 ? -900 * (1 - d / 140) : 0;
          fx += dx / d * pull; fy += dy / d * pull;
        }
        const p = predator.current;
        if (p) { const dx = b.x - p.x, dy = b.y - p.y, d = Math.hypot(dx, dy) || 1; if (d < 110) { fx += dx / d * 1400 * (1 - d / 110); fy += dy / d * 1400 * (1 - d / 110); } }
        // Steer softly away from the edges.
        const m = 40;
        if (b.x < m) fx += (m - b.x) * 12; if (b.x > width - m) fx -= (b.x - width + m) * 12;
        if (b.y < m) fy += (m - b.y) * 12; if (b.y > height - m) fy -= (b.y - height + m) * 12;
        b.vx += fx * dt; b.vy += fy * dt;
        const speed = Math.hypot(b.vx, b.vy) || 1, clamped = Math.max(MIN, Math.min(MAX, speed));
        b.vx *= clamped / speed; b.vy *= clamped / speed;
      }
      for (const b of list) { b.x += b.vx * dt; b.y += b.vy * dt; }
      const p = predator.current;
      if (p) {
        let best = list[0], bd = Infinity;
        for (const b of list) { const d = (b.x - p.x) ** 2 + (b.y - p.y) ** 2; if (d < bd) { bd = d; best = b; } }
        const dx = best.x - p.x, dy = best.y - p.y, d = Math.hypot(dx, dy) || 1;
        p.vx += (dx / d * 170 - p.vx) * dt * 1.6; p.vy += (dy / d * 170 - p.vy) * dt * 1.6;
        p.x += p.vx * dt; p.y += p.vy * dt;
      }
    }
    const light = isLight();
    ctx.globalAlpha = dt > 0 ? .3 : 1;
    ctx.fillStyle = light ? "#f7f7ed" : "#05060a";
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = 1;
    for (const b of list) {
      const angle = Math.atan2(b.vy, b.vx), hue = (angle * 180 / Math.PI + 360) % 360;
      ctx.fillStyle = `hsl(${hue} 85% ${light ? 45 : 62}%)`;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(angle);
      ctx.beginPath(); ctx.moveTo(7, 0); ctx.lineTo(-5, 3.5); ctx.lineTo(-3, 0); ctx.lineTo(-5, -3.5); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    const p = predator.current;
    if (p) { ctx.fillStyle = "#ff3355"; ctx.beginPath(); ctx.arc(p.x, p.y, 7, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#ff335566"; ctx.beginPath(); ctx.arc(p.x, p.y, 110, 0, Math.PI * 2); ctx.stroke(); }
  }, (width, height) => { boids.current = spawn(width, height); });

  const slider = (key: keyof typeof weights, label: string) => <label className="lab-range"><span>{label} {weights[key].toFixed(1)}</span>
    <input aria-label={label} type="range" min={0} max={3} step={.1} value={weights[key]} onChange={event => setWeights({ ...weights, [key]: +event.target.value })} /></label>;

  return <div className="lab-experiment">
    <canvas ref={canvas} className="lab-canvas lab-dark" aria-label="Flocking simulation. Move the pointer over the flock to scatter or attract the birds."
      onPointerMove={event => { target.current = pointer(event, event.currentTarget); }}
      onPointerDown={event => { target.current = pointer(event, event.currentTarget); sfx(mode === "scatter" ? "flutter" : "swell", { pan: (target.current.x / stage.size.current.width * 2 - 1) * .6 }); }}
      onPointerLeave={() => { target.current = null; }} />
    <div className="lab-controls">
      <p className="lab-hint">Move over the flock. Each bird follows three local rules; no bird leads.</p>
      <div className="lab-buttons">
        <div className="lab-segment" role="group" aria-label="Pointer effect">
          <button type="button" aria-pressed={mode === "scatter"} onClick={() => setMode("scatter")}>Scatter</button>
          <button type="button" aria-pressed={mode === "attract"} onClick={() => setMode("attract")}>Attract</button>
        </div>
        <button type="button" aria-pressed={hawk} onClick={() => { const s = stage.size.current; predator.current = hawk ? null : { x: s.width / 2, y: s.height / 2, vx: 0, vy: 0 }; if (!hawk) { sfx("screech"); sfx("flutter"); } setHawk(!hawk); stage.redraw(); }}>{hawk ? "Remove the hawk" : "Release a hawk"}</button>
        <PlayToggle stage={stage} />
      </div>
      <div className="lab-sliders">{slider("align", "Alignment")}{slider("cohere", "Cohesion")}{slider("separate", "Separation")}</div>
    </div>
  </div>;
}
