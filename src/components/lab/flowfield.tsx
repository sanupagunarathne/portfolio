"use client";

import { sfx } from "@/lib/sfx";
import { useRef, useState } from "react";
import { isLight, PlayToggle } from "./controls";
import { pointer, useStage } from "./stage";

/** Ken Perlin's improved noise, seeded so each "new seed" draws a different current. */
function makeNoise(seed: number) {
  const p = new Uint8Array(512), base = Array.from({ length: 256 }, (_, i) => i);
  let s = seed;
  for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [base[i], base[j]] = [base[j], base[i]]; }
  for (let i = 0; i < 512; i++) p[i] = base[i & 255];
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10), lerp = (a: number, b: number, t: number) => a + t * (b - a);
  const grad = (h: number, x: number, y: number, z: number) => { const u = (h & 15) < 8 ? x : y, v = (h & 15) < 4 ? y : (h & 15) === 12 || (h & 15) === 14 ? x : z; return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
  return (x: number, y: number, z: number) => {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
    x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
    const u = fade(x), v = fade(y), w = fade(z), A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, B = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z;
    return lerp(lerp(lerp(grad(p[AA], x, y, z), grad(p[BA], x - 1, y, z), u), lerp(grad(p[AB], x, y - 1, z), grad(p[BB], x - 1, y - 1, z), u), v),
      lerp(lerp(grad(p[AA + 1], x, y, z - 1), grad(p[BA + 1], x - 1, y, z - 1), u), lerp(grad(p[AB + 1], x, y - 1, z - 1), grad(p[BB + 1], x - 1, y - 1, z - 1), u), v), w);
  };
}

const PALETTES = { Sunset: [330, 60], Ocean: [170, 70], Aurora: [90, 200] } as const;
type Name = keyof typeof PALETTES;
type Particle = { x: number; y: number; life: number };

export function FlowLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const noise = useRef(makeNoise(7));
  const particles = useRef<Particle[]>([]);
  const vortex = useRef<{ x: number; y: number } | null>(null);
  const clear = useRef(true);
  const [palette, setPalette] = useState<Name>("Sunset");
  const paletteRef = useRef<Name>("Sunset");

  const seed = (width: number, height: number) => {
    particles.current = Array.from({ length: width < 600 ? 700 : 1500 }, () => ({ x: Math.random() * width, y: Math.random() * height, life: Math.random() * 200 }));
    clear.current = true;
  };

  const warmed = useRef(false);
  const stage = useStage(canvas, ({ ctx, width, height, dt, time }) => {
    if (!particles.current.length) seed(width, height);
    const light = isLight();
    if (clear.current) { ctx.fillStyle = light ? "#f7f7ed" : "#05060a"; ctx.fillRect(0, 0, width, height); clear.current = false; warmed.current = false; }
    const advance = (step: number, at: number) => {
      ctx.globalAlpha = .045; ctx.fillStyle = light ? "#f7f7ed" : "#05060a"; ctx.fillRect(0, 0, width, height); ctx.globalAlpha = 1;
      const [h0, h1] = PALETTES[paletteRef.current], n = noise.current, v = vortex.current;
      ctx.lineWidth = 1.2; ctx.lineCap = "round";
      for (const p of particles.current) {
        let angle = n(p.x * .0028, p.y * .0028, at * .06) * Math.PI * 3;
        if (v) { const dx = p.x - v.x, dy = p.y - v.y, d = Math.hypot(dx, dy); if (d < 160) angle = angle * (d / 160) + (Math.atan2(dy, dx) + Math.PI / 2) * (1 - d / 160); }
        const speed = 70 * step, nx = p.x + Math.cos(angle) * speed, ny = p.y + Math.sin(angle) * speed;
        const t = (Math.sin(angle) + 1) / 2;
        ctx.strokeStyle = `hsl(${h0 + (h1 - h0) * t} 90% ${light ? 45 : 62}%)`;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.stroke();
        p.x = nx; p.y = ny; p.life -= step * 20;
        if (p.life < 0 || p.x < 0 || p.y < 0 || p.x > width || p.y > height) { p.x = Math.random() * width; p.y = Math.random() * height; p.life = 100 + Math.random() * 150; }
      }
    };
    // A still frame (paused, off screen or reduced motion) is pre-drawn from a short run, never left blank.
    if (dt <= 0) { if (!warmed.current) { for (let k = 0; k < 45; k++) advance(1 / 30, time + k / 30); warmed.current = true; } return; }
    warmed.current = true;
    advance(dt, time);
  }, seed);

  return <div className="lab-experiment">
    <canvas ref={canvas} className="lab-canvas lab-dark" aria-label="Flow field painting. Hold the pointer down to stir a whirlpool."
      onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); vortex.current = pointer(event, event.currentTarget); sfx("whoosh", { pan: (vortex.current.x / stage.size.current.width * 2 - 1) * .6, pitch: .5 }); }}
      onPointerMove={event => { if (vortex.current) vortex.current = pointer(event, event.currentTarget); }}
      onPointerUp={() => { vortex.current = null; }} />
    <div className="lab-controls">
      <p className="lab-hint">Thousands of particles follow a field of 3D Perlin noise. Hold and drag to stir a whirlpool.</p>
      <div className="lab-buttons">
        <div className="lab-segment" role="group" aria-label="Palette">
          {(Object.keys(PALETTES) as Name[]).map(name => <button key={name} type="button" aria-pressed={palette === name} onClick={() => { setPalette(name); paletteRef.current = name; }}>{name}</button>)}
        </div>
        <button type="button" onClick={() => { noise.current = makeNoise(1 + Math.floor(Math.random() * 1e6)); const { width, height } = stage.size.current; seed(width, height); sfx("chime", { pitch: .75 }); stage.redraw(); }}>New seed</button>
        <PlayToggle stage={stage} />
      </div>
    </div>
  </div>;
}
