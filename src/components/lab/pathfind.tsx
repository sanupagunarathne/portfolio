"use client";

import { sfx } from "@/lib/sfx";
import { useRef, useState } from "react";
import { isLight, PlayToggle } from "./controls";
import { pointer, useStage } from "./stage";

type Maze = { cols: number; rows: number; size: number; open: Uint8Array; carve: number[] };
type Search = { order: number[]; path: number[]; algorithm: string };

/** Randomized depth-first search carves a perfect maze; every carved cell is recorded so it can be replayed. */
function makeMaze(width: number, height: number): Maze {
  const size = width < 600 ? 14 : 16;
  let cols = Math.floor(width / size), rows = Math.floor(height / size);
  if (cols % 2 === 0) cols--; if (rows % 2 === 0) rows--;
  const open = new Uint8Array(cols * rows), carve: number[] = [];
  const stack = [cols + 1]; open[cols + 1] = 1; carve.push(cols + 1);
  while (stack.length) {
    const cur = stack[stack.length - 1], x = cur % cols, y = Math.floor(cur / cols);
    const options = [[2, 0], [-2, 0], [0, 2], [0, -2]].filter(([dx, dy]) => x + dx > 0 && x + dx < cols - 1 && y + dy > 0 && y + dy < rows - 1 && !open[(y + dy) * cols + x + dx]);
    if (!options.length) { stack.pop(); continue; }
    const [dx, dy] = options[Math.floor(Math.random() * options.length)];
    const wall = (y + dy / 2) * cols + x + dx / 2, next = (y + dy) * cols + x + dx;
    open[wall] = 1; open[next] = 1; carve.push(wall, next); stack.push(next);
  }
  return { cols, rows, size, open, carve };
}

/** A* with a Manhattan heuristic, or Dijkstra (no heuristic). Both record the order cells are settled. */
function solve(m: Maze, start: number, goal: number, heuristic: boolean): Search {
  const { cols } = m, cost = new Float64Array(m.open.length).fill(Infinity), parent = new Int32Array(m.open.length).fill(-1), done = new Uint8Array(m.open.length);
  const h = (i: number) => heuristic ? Math.abs(i % cols - goal % cols) + Math.abs(Math.floor(i / cols) - Math.floor(goal / cols)) : 0;
  const open: [number, number][] = [[h(start), start]]; cost[start] = 0;
  const order: number[] = [];
  while (open.length) {
    let bi = 0; for (let k = 1; k < open.length; k++) if (open[k][0] < open[bi][0]) bi = k;
    const [, cur] = open.splice(bi, 1)[0];
    if (done[cur]) continue;
    done[cur] = 1; order.push(cur);
    if (cur === goal) break;
    for (const n of [cur + 1, cur - 1, cur + cols, cur - cols]) {
      if (n < 0 || n >= m.open.length || !m.open[n] || done[n]) continue;
      const c = cost[cur] + 1;
      if (c < cost[n]) { cost[n] = c; parent[n] = cur; open.push([c + h(n), n]); }
    }
  }
  const path: number[] = [];
  for (let at = goal; at !== -1; at = parent[at]) path.unshift(at);
  return { order, path: path[0] === start ? path : [], algorithm: heuristic ? "A*" : "Dijkstra" };
}

export function PathfindLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const maze = useRef<Maze | null>(null);
  const goal = useRef(0);
  const search = useRef<Search | null>(null);
  const shown = useRef({ carve: 0, order: 0 });
  const [result, setResult] = useState<{ algorithm: string; explored: number; length: number } | null>(null);

  const fresh = (width: number, height: number) => {
    const m = makeMaze(width, height); maze.current = m;
    goal.current = (m.rows - 2) * m.cols + m.cols - 2; search.current = null; shown.current = { carve: 0, order: 0 }; setResult(null);
  };
  const run = (heuristic: boolean) => {
    const m = maze.current; if (!m) return;
    shown.current.carve = m.carve.length;
    const s = solve(m, m.cols + 1, goal.current, heuristic);
    search.current = s; shown.current.order = 0;
    setResult({ algorithm: s.algorithm, explored: s.order.length, length: s.path.length });
    stage.redraw();
  };

  const stage = useStage(canvas, ({ ctx, width, height, dt }) => {
    if (!maze.current) fresh(width, height);
    const m = maze.current!, s = search.current, view = shown.current;
    if (dt > 0) {
      if (view.carve < m.carve.length) { view.carve += dt * 900; sfx("tick", { pitch: 220 + 260 * view.carve / m.carve.length, volume: .35 }); }
      else if (s && view.order < s.order.length) {
        view.order += dt * 260;
        // Explored cells rise in pitch as the search spreads; the path rings when it is found.
        sfx("tick", { pitch: 360 + 900 * Math.min(1, view.order / s.order.length), volume: .5 });
        if (view.order >= s.order.length && s.path.length) sfx("success");
      }
    }
    else { view.carve = m.carve.length; if (s) view.order = s.order.length; }
    const light = isLight(), ox = (width - m.cols * m.size) / 2, oy = (height - m.rows * m.size) / 2;
    ctx.fillStyle = light ? "#2c2c29" : "#05060a"; ctx.fillRect(0, 0, width, height);
    const carved = Math.min(m.carve.length, Math.floor(view.carve));
    ctx.fillStyle = light ? "#f7f7ed" : "#1b1d26";
    for (let k = 0; k < carved; k++) { const i = m.carve[k]; ctx.fillRect(ox + (i % m.cols) * m.size, oy + Math.floor(i / m.cols) * m.size, m.size, m.size); }
    if (s) {
      const count = Math.min(s.order.length, Math.floor(view.order));
      for (let k = 0; k < count; k++) {
        const i = s.order[k];
        ctx.fillStyle = `hsl(${200 + k / s.order.length * 130} 85% ${light ? 62 : 45}%)`;
        ctx.fillRect(ox + (i % m.cols) * m.size + 2, oy + Math.floor(i / m.cols) * m.size + 2, m.size - 4, m.size - 4);
      }
      if (count === s.order.length && s.path.length) {
        ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = m.size * .38; ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.beginPath(); s.path.forEach((i, k) => { const x = ox + (i % m.cols + .5) * m.size, y = oy + (Math.floor(i / m.cols) + .5) * m.size; if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke();
      }
    }
    const mark = (i: number, color: string) => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(ox + (i % m.cols + .5) * m.size, oy + (Math.floor(i / m.cols) + .5) * m.size, m.size * .38, 0, Math.PI * 2); ctx.fill(); };
    mark(m.cols + 1, "#2ec4b6"); mark(goal.current, "#ff4d6d");
  }, fresh);

  return <div className="lab-experiment">
    <canvas ref={canvas} className="lab-canvas lab-dark" aria-label="Maze. Click an open corridor to move the red goal, then solve it."
      onPointerDown={event => {
        const m = maze.current; if (!m) return;
        const p = pointer(event, event.currentTarget), { width, height } = stage.size.current;
        const x = Math.floor((p.x - (width - m.cols * m.size) / 2) / m.size), y = Math.floor((p.y - (height - m.rows * m.size) / 2) / m.size), i = y * m.cols + x;
        if (x > 0 && y > 0 && x < m.cols && y < m.rows && m.open[i]) { goal.current = i; if (search.current) run(search.current.algorithm === "A*"); else stage.redraw(); }
      }} />
    <div className="lab-controls">
      <p className="lab-hint">Click a corridor to move the goal. Knock down walls to give A* shortcuts to find.</p>
      <div className="lab-buttons">
        <button type="button" onClick={() => run(true)}>Solve with A*</button>
        <button type="button" onClick={() => run(false)}>Solve with Dijkstra</button>
        <button type="button" onClick={() => { const m = maze.current; if (!m) return; for (let i = 0; i < m.open.length; i++) { const x = i % m.cols, y = Math.floor(i / m.cols); if (!m.open[i] && x > 0 && y > 0 && x < m.cols - 1 && y < m.rows - 1 && Math.random() < .12) { m.open[i] = 1; m.carve.push(i); } } search.current = null; setResult(null); stage.redraw(); }}>Knock down walls</button>
        <button type="button" onClick={() => { const { width, height } = stage.size.current; fresh(width, height); sfx("shuffle"); stage.redraw(); }}>New maze</button>
        <PlayToggle stage={stage} />
      </div>
      <dl className="lab-readout">{result ? <><div><dt>{result.algorithm} explored</dt><dd>{result.explored} cells</dd></div><div><dt>Shortest path</dt><dd>{result.length} cells</dd></div></> : <div><dt>Search</dt><dd>Not run yet</dd></div>}</dl>
    </div>
  </div>;
}
