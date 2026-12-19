"use client";

import { sfx } from "@/lib/sfx";
import { useRef, useState } from "react";
import { isLight, PlayToggle } from "./controls";
import { pointer, useStage } from "./stage";

const CELL = 8;
const GUN = [[0,4],[0,5],[1,4],[1,5],[10,4],[10,5],[10,6],[11,3],[11,7],[12,2],[12,8],[13,2],[13,8],[14,5],[15,3],[15,7],[16,4],[16,5],[16,6],[17,5],[20,2],[20,3],[20,4],[21,2],[21,3],[21,4],[22,1],[22,5],[24,0],[24,1],[24,5],[24,6],[34,2],[34,3],[35,2],[35,3]];

type World = { cols: number; rows: number; alive: Uint8Array; age: Uint16Array; generation: number };
const empty = (width: number, height: number): World => {
  const cols = Math.max(20, Math.floor(width / CELL)), rows = Math.max(12, Math.floor(height / CELL));
  return { cols, rows, alive: new Uint8Array(cols * rows), age: new Uint16Array(cols * rows), generation: 0 };
};
function soup(w: World) { for (let i = 0; i < w.alive.length; i++) { w.alive[i] = Math.random() < .22 ? 1 : 0; w.age[i] = 0; } w.generation = 0; }

/** Conway's Game of Life on a wrapping grid; colour shows how long each cell has survived. */
export function LifeLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const world = useRef<World | null>(null);
  const carry = useRef(0);
  const painting = useRef(false);
  const [speed, setSpeed] = useState(14);
  const [stats, setStats] = useState({ generation: 0, population: 0 });
  const speedRef = useRef(speed);

  const step = (w: World) => {
    const next = new Uint8Array(w.alive.length);
    for (let y = 0; y < w.rows; y++) for (let x = 0; x < w.cols; x++) {
      let n = 0;
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) if (ox || oy) n += w.alive[((y + oy + w.rows) % w.rows) * w.cols + (x + ox + w.cols) % w.cols];
      const i = y * w.cols + x, live = w.alive[i];
      next[i] = live ? (n === 2 || n === 3 ? 1 : 0) : n === 3 ? 1 : 0;
      w.age[i] = next[i] ? (live ? Math.min(w.age[i] + 1, 999) : 0) : 0;
    }
    w.alive = next; w.generation++;
  };

  const stage = useStage(canvas, ({ ctx, width, height, dt }) => {
    if (!world.current) { world.current = empty(width, height); soup(world.current); }
    const w = world.current;
    if (dt > 0 && !painting.current) {
      carry.current += dt * speedRef.current;
      let ran = false;
      while (carry.current >= 1) { step(w); carry.current -= 1; ran = true; }
      if (ran && w.generation % 3 === 0) setStats({ generation: w.generation, population: w.alive.reduce((a, b) => a + b, 0) });
    }
    const light = isLight();
    ctx.fillStyle = light ? "#f7f7ed" : "#05060a"; ctx.fillRect(0, 0, width, height);
    const ox = (width - w.cols * CELL) / 2, oy = (height - w.rows * CELL) / 2;
    for (let i = 0; i < w.alive.length; i++) {
      if (!w.alive[i]) continue;
      const age = w.age[i], hue = (345 + Math.min(age, 80) * 3.2) % 360;
      ctx.fillStyle = `hsl(${hue} 90% ${light ? 46 : 60 - Math.min(age, 40) * .3}%)`;
      ctx.fillRect(ox + (i % w.cols) * CELL + 1, oy + Math.floor(i / w.cols) * CELL + 1, CELL - 2, CELL - 2);
    }
  }, (width, height) => { world.current = empty(width, height); soup(world.current); });

  const paint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const w = world.current; if (!w) return;
    const p = pointer(event, event.currentTarget), { width, height } = stage.size.current;
    const x = Math.floor((p.x - (width - w.cols * CELL) / 2) / CELL), y = Math.floor((p.y - (height - w.rows * CELL) / 2) / CELL);
    for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
      const cx = x + ox, cy = y + oy;
      if (cx >= 0 && cy >= 0 && cx < w.cols && cy < w.rows && Math.random() < .7) { w.alive[cy * w.cols + cx] = 1; w.age[cy * w.cols + cx] = 0; }
    }
    sfx("pop", { pan: (p.x / stage.size.current.width * 2 - 1) * .6, pitch: .6 + (1 - p.y / height) * .9, volume: .6 });
    stage.redraw();
  };
  const reset = (fill: (w: World) => void) => { const w = world.current; if (!w) return; w.alive.fill(0); w.age.fill(0); w.generation = 0; fill(w); setStats({ generation: 0, population: w.alive.reduce((a, b) => a + b, 0) }); stage.redraw(); };

  return <div className="lab-experiment">
    <canvas ref={canvas} className="lab-canvas lab-dark" aria-label="Game of Life grid. Drag to draw living cells."
      onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); painting.current = true; paint(event); }}
      onPointerMove={event => { if (painting.current) paint(event); }}
      onPointerUp={() => { painting.current = false; }} />
    <div className="lab-controls">
      <p className="lab-hint">Draw cells and watch them live or die. Four rules, endless behaviour.</p>
      <div className="lab-buttons">
        <button type="button" onClick={() => { sfx("shuffle"); reset(soup); }}>Random soup</button>
        <button type="button" onClick={() => reset(w => { const x0 = 3, y0 = 3; for (const [x, y] of GUN) if (x0 + x < w.cols && y0 + y < w.rows) w.alive[(y0 + y) * w.cols + x0 + x] = 1; })}>Glider gun</button>
        <button type="button" onClick={() => reset(() => {})}>Clear</button>
        <PlayToggle stage={stage} />
      </div>
      <label className="lab-range"><span>Speed {speed} generations/s</span><input aria-label="Speed in generations per second" type="range" min={2} max={40} value={speed} onChange={event => { setSpeed(+event.target.value); speedRef.current = +event.target.value; }} /></label>
      <dl className="lab-readout"><div><dt>Generation</dt><dd>{stats.generation}</dd></div><div><dt>Alive</dt><dd>{stats.population}</dd></div></dl>
    </div>
  </div>;
}
