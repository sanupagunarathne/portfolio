"use client";

import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import { pointer, useStage } from "./stage";

type Point = { x: number; y: number };
type Term = { freq: number; amp: number; phase: number };
const SAMPLES = 256;

/** Resample a path to N points evenly spaced along its length (closing the loop). */
function resample(path: Point[], n: number): Point[] {
  const closed = [...path, path[0]];
  const lengths = [0];
  for (let i = 1; i < closed.length; i++) lengths.push(lengths[i - 1] + Math.hypot(closed[i].x - closed[i - 1].x, closed[i].y - closed[i - 1].y));
  const total = lengths[lengths.length - 1] || 1;
  const out: Point[] = [];
  let j = 1;
  for (let i = 0; i < n; i++) {
    const target = (i / n) * total;
    while (j < lengths.length - 1 && lengths[j] < target) j++;
    const span = lengths[j] - lengths[j - 1] || 1, t = (target - lengths[j - 1]) / span;
    out.push({ x: closed[j - 1].x + (closed[j].x - closed[j - 1].x) * t, y: closed[j - 1].y + (closed[j].y - closed[j - 1].y) * t });
  }
  return out;
}

/** Discrete Fourier transform of the path as complex numbers x + iy, largest circles first. */
function dft(points: Point[]): Term[] {
  const n = points.length, terms: Term[] = [];
  for (let k = 0; k < n; k++) {
    let re = 0, im = 0;
    for (let t = 0; t < n; t++) {
      const angle = (-2 * Math.PI * k * t) / n;
      re += points[t].x * Math.cos(angle) - points[t].y * Math.sin(angle);
      im += points[t].x * Math.sin(angle) + points[t].y * Math.cos(angle);
    }
    re /= n; im /= n;
    terms.push({ freq: k > n / 2 ? k - n : k, amp: Math.hypot(re, im), phase: Math.atan2(im, re) });
  }
  return terms.sort((a, b) => b.amp - a.amp);
}

function preset(name: string): Point[] {
  const points: Point[] = [];
  for (let i = 0; i < 200; i++) {
    const t = (i / 200) * Math.PI * 2;
    if (name === "heart") points.push({ x: 16 * Math.sin(t) ** 3, y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) });
    else if (name === "star") { const r = i % 40 < 20 ? 16 - (i % 20) * .5 : 6 + (i % 20) * .5; points.push({ x: r * Math.cos(t - Math.PI / 2), y: r * Math.sin(t - Math.PI / 2) }); }
    else { const r = 10 + 5 * Math.sin(5 * t) + 2 * Math.cos(9 * t); points.push({ x: r * Math.cos(t), y: r * Math.sin(t) }); }
  }
  return points;
}

export function FourierLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const terms = useRef<Term[]>([]);
  const drawing = useRef<Point[] | null>(null);
  const trail = useRef<Point[]>([]);
  const phase = useRef(0);
  const [count, setCount] = useState(SAMPLES);
  const [total, setTotal] = useState(0);
  const [hint, setHint] = useState("Draw one continuous shape on the canvas, or pick a preset.");

  const load = (shape: Point[], width: number, height: number) => {
    // Centre the shape and fit it to 70% of the stage.
    const xs = shape.map(p => p.x), ys = shape.map(p => p.y);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const scale = Math.min(width, height) * .62 / Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 1);
    const centred = resample(shape.map(p => ({ x: (p.x - cx) * scale, y: (p.y - cy) * scale })), SAMPLES);
    terms.current = dft(centred); trail.current = []; phase.current = 0;
    setTotal(terms.current.length); setCount(terms.current.length);
  };

  const stage = useStage(canvas, ({ ctx, width, height, dt, palette }) => {
    ctx.clearRect(0, 0, width, height);
    if (drawing.current) {
      ctx.strokeStyle = palette.accent; ctx.lineWidth = 2.5; ctx.beginPath();
      drawing.current.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke();
      return;
    }
    if (!terms.current.length) load(preset("flower"), width, height);
    const used = terms.current.slice(0, count);
    phase.current = (phase.current + dt * .18) % 1;
    let x = width / 2, y = height / 2;
    ctx.lineWidth = 1;
    for (const term of used) {
      const angle = term.freq * phase.current * Math.PI * 2 + term.phase;
      const nx = x + term.amp * Math.cos(angle), ny = y + term.amp * Math.sin(angle);
      if (term.amp > .6) {
        ctx.strokeStyle = palette.line; ctx.globalAlpha = .55; ctx.beginPath(); ctx.arc(x, y, term.amp, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = .9; ctx.strokeStyle = palette.muted; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
      }
      x = nx; y = ny;
    }
    ctx.globalAlpha = 1;
    if (dt > 0) { trail.current.push({ x, y }); if (trail.current.length > SAMPLES * 1.4) trail.current.shift(); }
    ctx.strokeStyle = palette.accent; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.beginPath();
    trail.current.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke();
    if (dt === 0) {
      // Still frame: draw the full reconstruction so reduced motion still shows the result.
      ctx.beginPath();
      for (let s = 0; s <= 200; s++) {
        let px = width / 2, py = height / 2;
        for (const term of used) { const a = term.freq * (s / 200) * Math.PI * 2 + term.phase; px += term.amp * Math.cos(a); py += term.amp * Math.sin(a); }
        if (s) ctx.lineTo(px, py); else ctx.moveTo(px, py);
      }
      ctx.stroke();
    }
    ctx.fillStyle = palette.accent; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
  });

  return <div className="lab-experiment">
    <canvas ref={canvas} className="lab-canvas lab-draw" aria-label="Fourier drawing canvas. Draw a shape with a pointer, or use the preset buttons."
      onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); drawing.current = [pointer(event, event.currentTarget)]; setHint("Keep drawing, then release."); stage.redraw(); }}
      onPointerMove={event => { if (!drawing.current) return; drawing.current.push(pointer(event, event.currentTarget)); if (!stage.playing) stage.redraw(); }}
      onPointerUp={() => { const path = drawing.current; drawing.current = null; if (path && path.length > 8) { load(path, stage.size.current.width, stage.size.current.height); setHint(`Rebuilt from ${SAMPLES} rotating circles. Lower the slider to see fewer.`); } stage.redraw(); }} />
    <div className="lab-controls">
      <p className="lab-hint" aria-live="polite">{hint}</p>
      <div className="lab-buttons">
        {["heart", "star", "flower"].map(name => <button key={name} type="button" onClick={() => { load(preset(name), stage.size.current.width, stage.size.current.height); setHint(`Preset: ${name}.`); stage.redraw(); }}>{name[0].toUpperCase() + name.slice(1)}</button>)}
        <button type="button" onClick={() => stage.setPlaying(!stage.playing)} aria-pressed={!stage.playing}>{stage.playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}{stage.playing ? "Pause" : "Play"}</button>
      </div>
      <label className="lab-range">Circles: <output>{Math.min(count, total)}</output>
        <input type="range" min={1} max={Math.max(total, 1)} value={Math.min(count, Math.max(total, 1))} onChange={event => { setCount(Number(event.target.value)); trail.current = []; stage.redraw(); }} />
      </label>
    </div>
  </div>;
}
