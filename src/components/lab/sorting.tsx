"use client";

import { sfx } from "@/lib/sfx";
import { useRef, useState } from "react";
import { isLight, PlayToggle } from "./controls";
import { useStage } from "./stage";

type Op = { cmp?: [number, number]; write?: number };
type Runner = { name: string; data: number[]; gen: Generator<Op>; compares: number; writes: number; done: boolean; place: number; hot: number[] };

function* bubble(a: number[]): Generator<Op> {
  for (let end = a.length - 1; end > 0; end--) { let swapped = false; for (let i = 0; i < end; i++) { yield { cmp: [i, i + 1] }; if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; swapped = true; yield { write: i }; } } if (!swapped) return; }
}
function* insertion(a: number[]): Generator<Op> {
  for (let i = 1; i < a.length; i++) { let j = i; while (j > 0) { yield { cmp: [j - 1, j] }; if (a[j - 1] <= a[j]) break; [a[j - 1], a[j]] = [a[j], a[j - 1]]; yield { write: j - 1 }; j--; } }
}
function* merge(a: number[]): Generator<Op> {
  for (let width = 1; width < a.length; width *= 2) for (let lo = 0; lo < a.length - width; lo += width * 2) {
    const mid = lo + width, hi = Math.min(lo + width * 2, a.length), left = a.slice(lo, mid), right = a.slice(mid, hi);
    let i = 0, j = 0, k = lo;
    while (i < left.length && j < right.length) { yield { cmp: [lo + i, mid + j] }; a[k] = left[i] <= right[j] ? left[i++] : right[j++]; yield { write: k++ }; }
    while (i < left.length) { a[k] = left[i++]; yield { write: k++ }; }
    while (j < right.length) { a[k] = right[j++]; yield { write: k++ }; }
  }
}
function* quick(a: number[], lo = 0, hi = a.length - 1): Generator<Op> {
  if (lo >= hi) return;
  const pivot = a[hi]; let i = lo;
  for (let j = lo; j < hi; j++) { yield { cmp: [j, hi] }; if (a[j] < pivot) { [a[i], a[j]] = [a[j], a[i]]; yield { write: i }; i++; } }
  [a[i], a[hi]] = [a[hi], a[i]]; yield { write: i };
  yield* quick(a, lo, i - 1); yield* quick(a, i + 1, hi);
}
const ALGORITHMS = [["Bubble sort", bubble], ["Insertion sort", insertion], ["Merge sort", merge], ["Quicksort", quick]] as const;

function race(size: number, kind: "random" | "nearly" | "reversed"): Runner[] {
  const base = Array.from({ length: size }, (_, i) => i + 1);
  if (kind === "reversed") base.reverse();
  else if (kind === "nearly") for (let k = 0; k < size / 10; k++) { const i = Math.floor(Math.random() * (size - 1)); [base[i], base[i + 1]] = [base[i + 1], base[i]]; }
  else for (let i = size - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [base[i], base[j]] = [base[j], base[i]]; }
  return ALGORITHMS.map(([name, algorithm]) => { const data = base.slice(); return { name, data, gen: algorithm(data), compares: 0, writes: 0, done: false, place: 0, hot: [] }; });
}

/** Four sorting algorithms race on identical input, one comparison or write per tick each. */
export function SortingLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const runners = useRef<Runner[]>(race(60, "random"));
  const finished = useRef(0);
  const carry = useRef(0);
  const [speed, setSpeed] = useState(120);
  const speedRef = useRef(speed);
  const [board, setBoard] = useState<{ name: string; compares: number; writes: number; place: number }[]>([]);

  const stage = useStage(canvas, ({ ctx, width, height, dt }) => {
    const list = runners.current;
    if (dt > 0) {
      carry.current += dt * speedRef.current;
      const ticks = Math.floor(carry.current); carry.current -= ticks;
      for (let t = 0; t < ticks; t++) for (const r of list) {
        if (r.done) continue;
        const next = r.gen.next();
        if (next.done) { r.done = true; r.place = ++finished.current; r.hot = []; sfx(finished.current === list.length ? "success" : "chime", { pitch: 1.5 - finished.current * .15 }); continue; }
        if (next.value.cmp) { r.compares++; r.hot = next.value.cmp; } else if (next.value.write !== undefined) { r.writes++; r.hot = [next.value.write]; }
      }
      // The sound of sorting: the leader's current bar sets the pitch.
      const leader = list.find(r => !r.done && r.hot.length);
      if (ticks && leader) sfx("tick", { pitch: 200 + leader.data[leader.hot[0]] / leader.data.length * 1100, volume: .55 });
      if (ticks) setBoard(list.map(({ name, compares, writes, place }) => ({ name, compares, writes, place })));
    }
    const light = isLight(), cols = width < 700 ? 2 : 4, rows = Math.ceil(list.length / cols), pad = 14;
    ctx.fillStyle = light ? "#f7f7ed" : "#05060a"; ctx.fillRect(0, 0, width, height);
    list.forEach((r, n) => {
      const pw = (width - pad * (cols + 1)) / cols, ph = (height - pad * (rows + 1)) / rows, px = pad + (n % cols) * (pw + pad), py = pad + Math.floor(n / cols) * (ph + pad);
      const bw = pw / r.data.length, max = r.data.length;
      ctx.fillStyle = light ? "#35353214" : "#ffffff0d"; ctx.fillRect(px, py, pw, ph);
      r.data.forEach((v, i) => {
        const bh = (v / max) * (ph - 34);
        ctx.fillStyle = r.hot.includes(i) ? (light ? "#111" : "#fff") : `hsl(${(v / max) * 300} 85% ${light ? 50 : 60}%)`;
        ctx.fillRect(px + i * bw + .5, py + ph - bh, Math.max(1, bw - 1), bh);
      });
      ctx.fillStyle = light ? "#353532" : "#f2f0e6"; ctx.font = "600 13px system-ui, sans-serif";
      ctx.fillText(r.name + (r.place ? `  ·  #${r.place}` : ""), px + 8, py + 20);
    });
  });

  const restart = (kind: "random" | "nearly" | "reversed") => { runners.current = race(60, kind); finished.current = 0; setBoard([]); if (!stage.playing) stage.setPlaying(true); stage.redraw(); };

  return <div className="lab-experiment">
    <canvas ref={canvas} className="lab-canvas lab-dark" aria-label="Four sorting algorithms racing on the same shuffled bars." />
    <div className="lab-controls">
      <p className="lab-hint">Same 60 bars, four algorithms, one step each per tick. Try nearly sorted input: the order changes.</p>
      <div className="lab-buttons">
        <button type="button" onClick={() => restart("random")}>Shuffled race</button>
        <button type="button" onClick={() => restart("nearly")}>Nearly sorted</button>
        <button type="button" onClick={() => restart("reversed")}>Reversed</button>
        <PlayToggle stage={stage} />
      </div>
      <label className="lab-range"><span>Speed {speed} steps/s</span><input aria-label="Speed in steps per second" type="range" min={10} max={600} step={10} value={speed} onChange={event => { setSpeed(+event.target.value); speedRef.current = +event.target.value; }} /></label>
      <table className="lab-table"><thead><tr><th scope="col">Algorithm</th><th scope="col">Comparisons</th><th scope="col">Writes</th><th scope="col">Finished</th></tr></thead>
        <tbody>{(board.length ? board : ALGORITHMS.map(([name]) => ({ name, compares: 0, writes: 0, place: 0 }))).map(row => <tr key={row.name}><th scope="row">{row.name}</th><td>{row.compares}</td><td>{row.writes}</td><td>{row.place ? `#${row.place}` : "–"}</td></tr>)}</tbody></table>
    </div>
  </div>;
}
