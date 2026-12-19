"use client";

import { sfx } from "@/lib/sfx";
import { useRef, useState } from "react";
import { pointer, useStage } from "./stage";

type P = { x: number; y: number };
const N = 240;              // points around the lap
const TRACK_WIDTH = .085;   // as a fraction of the stage's short side
const MU_G = 1.25 * 9.81;   // lateral grip (m/s²) of a toy kart
const V_MAX = 26;           // top speed, m/s (~94 km/h)
const ACCEL = 4.5, BRAKE = 9;
const LAP_METRES = 900;     // the circuit is scaled to this length

/** The circuit's centre line in unit coordinates (a smooth closed curve with hairpins and sweepers). */
function centre(t: number): P {
  const a = t * Math.PI * 2;
  return { x: .5 + .36 * Math.cos(a) + .07 * Math.cos(3 * a) - .04 * Math.sin(2 * a), y: .5 + .3 * Math.sin(a) - .1 * Math.sin(2 * a) * Math.cos(a) };
}

function resample(path: P[], n: number): P[] {
  const closed = [...path, path[0]], lengths = [0];
  for (let i = 1; i < closed.length; i++) lengths.push(lengths[i - 1] + Math.hypot(closed[i].x - closed[i - 1].x, closed[i].y - closed[i - 1].y));
  const total = lengths[lengths.length - 1] || 1, out: P[] = [];
  let j = 1;
  for (let i = 0; i < n; i++) {
    const target = (i / n) * total;
    while (j < lengths.length - 1 && lengths[j] < target) j++;
    const t = (target - lengths[j - 1]) / (lengths[j] - lengths[j - 1] || 1);
    out.push({ x: closed[j - 1].x + (closed[j].x - closed[j - 1].x) * t, y: closed[j - 1].y + (closed[j].y - closed[j - 1].y) * t });
  }
  return out;
}

/** Speed profile: corner limit v = √(μg/κ), then forward (acceleration) and backward (braking) passes. */
function analyse(line: P[], metresPerPixel: number) {
  const n = line.length, ds: number[] = [], kappa: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = line[(i - 1 + n) % n], b = line[i], c = line[(i + 1) % n];
    const ab = Math.hypot(b.x - a.x, b.y - a.y), bc = Math.hypot(c.x - b.x, c.y - b.y), ca = Math.hypot(a.x - c.x, a.y - c.y);
    const area = Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)) / 2;
    kappa.push((4 * area) / (ab * bc * ca || 1) / metresPerPixel); // curvature of the circle through three points, per metre
    ds.push(bc * metresPerPixel);
  }
  const v = kappa.map(k => Math.min(V_MAX, Math.sqrt(MU_G / Math.max(k, 1e-6))));
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; v[j] = Math.min(v[j], Math.sqrt(v[i] ** 2 + 2 * ACCEL * ds[i])); }
    for (let i = n - 1; i >= 0; i--) { const j = (i + 1) % n; v[i] = Math.min(v[i], Math.sqrt(v[j] ** 2 + 2 * BRAKE * ds[i])); }
  }
  let time = 0, length = 0;
  for (let i = 0; i < n; i++) { time += ds[i] / ((v[i] + v[(i + 1) % n]) / 2); length += ds[i]; }
  return { v, time, length, min: Math.min(...v) };
}

/** Pull the centre line toward a smoother path while keeping every point inside the track: a classic minimum-curvature approximation. */
function smoothLine(track: P[], half: number) {
  let line = track.map(p => ({ ...p }));
  for (let iteration = 0; iteration < 500; iteration++) {
    line = line.map((p, i) => {
      const a = line[(i - 1 + N) % N], c = line[(i + 1) % N];
      let x = p.x + ((a.x + c.x) / 2 - p.x) * .5, y = p.y + ((a.y + c.y) / 2 - p.y) * .5;
      const dx = x - track[i].x, dy = y - track[i].y, d = Math.hypot(dx, dy), limit = half * .82;
      if (d > limit) { x = track[i].x + (dx / d) * limit; y = track[i].y + (dy / d) * limit; }
      return { x, y };
    });
  }
  return line;
}

export function RacingLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const track = useRef<{ points: P[]; half: number; scale: number } | null>(null);
  const line = useRef<P[] | null>(null);
  const drawing = useRef<P[] | null>(null);
  const kart = useRef(0);
  const [result, setResult] = useState<{ name: string; time: number; min: number; off: number } | null>(null);
  const [best, setBest] = useState<number | null>(null);

  const setup = (width: number, height: number) => {
    const size = Math.min(width, height * 1.45);
    const ox = (width - size) / 2, oy = (height - size / 1.45) / 2;
    const points = resample(Array.from({ length: 600 }, (_, i) => { const p = centre(i / 600); return { x: ox + p.x * size, y: oy + p.y * size / 1.45 }; }), N);
    let length = 0; for (let i = 0; i < N; i++) length += Math.hypot(points[(i + 1) % N].x - points[i].x, points[(i + 1) % N].y - points[i].y);
    track.current = { points, half: Math.min(width, height) * TRACK_WIDTH / 2, scale: LAP_METRES / length };
  };

  const run = (name: string, path: P[]) => {
    const t = track.current; if (!t) return;
    const resampled = resample(path, N);
    // Share of the line that leaves the tarmac.
    const off = resampled.filter(p => Math.min(...t.points.map(q => Math.hypot(q.x - p.x, q.y - p.y))) > t.half).length / N;
    line.current = resampled; kart.current = 0;
    sfx("whoosh", { pitch: 1.3 }); sfx("zap", { pitch: .55, volume: .6 });
    const { time, min } = analyse(resampled, t.scale);
    setResult({ name, time, min, off });
    if (off < .02) setBest(previous => previous === null ? time : Math.min(previous, time));
  };

  const stage = useStage(canvas, ({ ctx, width, height, dt, palette }) => {
    if (!track.current) setup(width, height);
    const t = track.current!;
    ctx.clearRect(0, 0, width, height);
    // Tarmac and kerbs.
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    const loop = (points: P[]) => { ctx.beginPath(); points.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); };
    loop(t.points); ctx.strokeStyle = palette.line; ctx.globalAlpha = .45; ctx.lineWidth = t.half * 2 + 6; ctx.stroke();
    ctx.globalAlpha = 1; ctx.strokeStyle = palette.paper; ctx.lineWidth = t.half * 2; ctx.stroke();
    ctx.setLineDash([4, 8]); ctx.strokeStyle = palette.line; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
    const s0 = t.points[0], s1 = t.points[1], nx = -(s1.y - s0.y), ny = s1.x - s0.x, nl = Math.hypot(nx, ny) || 1;
    ctx.strokeStyle = palette.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(s0.x + nx / nl * t.half, s0.y + ny / nl * t.half); ctx.lineTo(s0.x - nx / nl * t.half, s0.y - ny / nl * t.half); ctx.stroke();

    if (drawing.current) { ctx.strokeStyle = palette.accent; ctx.lineWidth = 2.5; ctx.beginPath(); drawing.current.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); return; }
    const current = line.current; if (!current) return;
    const { v } = analyse(current, t.scale);
    // Colour the line by speed: slow corners crimson, flat-out sections ink.
    for (let i = 0; i < N; i++) {
      const a = current[i], b = current[(i + 1) % N], k = (v[i] - 5) / (V_MAX - 5);
      ctx.strokeStyle = k < .5 ? palette.accent : palette.ink; ctx.globalAlpha = .35 + .65 * Math.abs(k - .5) * 2; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // The kart advances by real time along the computed speed profile (sped up 3× for watchability).
    if (dt > 0) { let budget = dt * 3; while (budget > 0) { const i = Math.floor(kart.current) % N, seg = Math.hypot(current[(i + 1) % N].x - current[i].x, current[(i + 1) % N].y - current[i].y) * t.scale; const step = Math.min(1, (v[i] * budget) / (seg || 1)); kart.current += step; budget -= (step * seg) / (v[i] || 1); if (step < 1) break; } }
    const i = Math.floor(kart.current) % N, f = kart.current % 1, a = current[i], b = current[(i + 1) % N];
    ctx.fillStyle = palette.accent; ctx.beginPath(); ctx.arc(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = palette.paper; ctx.lineWidth = 2; ctx.stroke();
  }, setup);

  const format = (seconds: number) => `${Math.floor(seconds / 60)}:${(seconds % 60).toFixed(2).padStart(5, "0")}`;
  return <div className="lab-experiment">
    <canvas ref={canvas} className="lab-canvas lab-draw" aria-label="Racing line canvas. Draw one lap around the circuit with a pointer, or use the preset lines."
      onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); drawing.current = [pointer(event, event.currentTarget)]; stage.redraw(); }}
      onPointerMove={event => { if (!drawing.current) return; drawing.current.push(pointer(event, event.currentTarget)); if (!stage.playing) stage.redraw(); }}
      onPointerUp={() => { const path = drawing.current; drawing.current = null; if (path && path.length > 30) run("Your line", path); stage.redraw(); }} />
    <div className="lab-controls">
      <p className="lab-hint">Draw one lap inside the track. Tighter corners force lower speeds; a smoother line carries more speed.</p>
      <div className="lab-buttons">
        <button type="button" onClick={() => { if (track.current) run("Centre line", track.current.points); stage.redraw(); }}>Drive the centre line</button>
        <button type="button" onClick={() => { if (track.current) run("Smoothed line", smoothLine(track.current.points, track.current.half)); stage.redraw(); }}>Compute a smoother line</button>
      </div>
      <dl className="lab-telemetry" aria-live="polite">
        <div><dt>Line</dt><dd>{result?.name ?? "None yet"}</dd></div>
        <div><dt>Lap time</dt><dd>{result ? format(result.time) : "—"}</dd></div>
        <div><dt>Slowest corner</dt><dd>{result ? `${Math.round(result.min * 3.6)} km/h` : "—"}</dd></div>
        <div><dt>Best clean lap</dt><dd>{best !== null ? format(best) : "—"}</dd></div>
        {result && result.off >= .02 && <div className="lab-warning"><dt>Track limits</dt><dd>{Math.round(result.off * 100)}% off track: lap not counted</dd></div>}
      </dl>
      <p className="lab-readout">Toy model: {LAP_METRES} m lap, grip {MU_G.toFixed(1)} m/s², not Paddock Labs data.</p>
    </div>
  </div>;
}
