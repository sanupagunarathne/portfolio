"use client";

import { sfx } from "@/lib/sfx";
import { PlayToggle } from "./controls";
import { useRef, useState } from "react";
import { pointer, useStage } from "./stage";

type Node = { x: number; y: number; px: number; py: number; pinned: boolean };
type Link = { a: number; b: number; rest: number; cut: boolean };
const COLS = 34, ROWS = 22;

/** Verlet integration with distance constraints: each frame moves points by their implied velocity, then relaxes links. */
function build(width: number, height: number) {
  const spacing = Math.min((width * .78) / (COLS - 1), (height * .66) / (ROWS - 1));
  const left = (width - spacing * (COLS - 1)) / 2, top = height * .1;
  const nodes: Node[] = [], links: Link[] = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x = left + c * spacing, y = top + r * spacing;
    nodes.push({ x, y, px: x, py: y, pinned: r === 0 && c % 3 === 0 });
    const i = r * COLS + c;
    if (c) links.push({ a: i - 1, b: i, rest: spacing, cut: false });
    if (r) links.push({ a: i - COLS, b: i, rest: spacing, cut: false });
  }
  return { nodes, links, spacing };
}

export function ClothLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const cloth = useRef<ReturnType<typeof build> | null>(null);
  const grab = useRef<{ index: number; x: number; y: number } | null>(null);
  const wind = useRef(0);
  const [mode, setMode] = useState<"pull" | "cut">("pull");
  const lastCut = useRef<{ x: number; y: number } | null>(null);

  const step = (dt: number, width: number, height: number) => {
    const c = cloth.current!;
    const gravity = 900 * dt * dt, gust = wind.current * dt * dt;
    wind.current *= .985;
    for (const node of c.nodes) {
      if (node.pinned) continue;
      const vx = (node.x - node.px) * .992, vy = (node.y - node.py) * .992;
      node.px = node.x; node.py = node.y;
      node.x += vx + gust * (0.6 + 0.4 * Math.sin(node.y * .03)); node.y += vy + gravity;
      node.y = Math.min(node.y, height - 2); node.x = Math.max(2, Math.min(width - 2, node.x));
    }
    if (grab.current) { const n = c.nodes[grab.current.index]; n.x = grab.current.x; n.y = grab.current.y; }
    for (let pass = 0; pass < 5; pass++) for (const link of c.links) {
      if (link.cut) continue;
      const a = c.nodes[link.a], b = c.nodes[link.b];
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
      if (d > link.rest * 4.5) { link.cut = true; sfx("tear", { pan: (a.x / width * 2 - 1) * .6 }); continue; } // overstretched threads tear
      const diff = (d - link.rest) / d / 2;
      if (!a.pinned) { a.x += dx * diff; a.y += dy * diff; }
      if (!b.pinned) { b.x -= dx * diff; b.y -= dy * diff; }
    }
  };

  const cutNear = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const c = cloth.current; if (!c) return false;
    let cut = false;
    for (const link of c.links) {
      if (link.cut) continue;
      const a = c.nodes[link.a], b = c.nodes[link.b], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      // distance from link midpoint to the cutting segment
      const sx = to.x - from.x, sy = to.y - from.y, len = sx * sx + sy * sy || 1;
      const t = Math.max(0, Math.min(1, ((mx - from.x) * sx + (my - from.y) * sy) / len));
      if (Math.hypot(mx - (from.x + sx * t), my - (from.y + sy * t)) < c.spacing * .6) { link.cut = true; cut = true; }
    }
    return cut;
  };

  const stage = useStage(canvas, ({ ctx, width, height, dt, palette }) => {
    if (!cloth.current) cloth.current = build(width, height);
    if (dt > 0) { const sub = 3; for (let i = 0; i < sub; i++) step(dt / sub, width, height); }
    ctx.clearRect(0, 0, width, height);
    const c = cloth.current;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.strokeStyle = palette.ink; ctx.globalAlpha = .55;
    for (const link of c.links) { if (link.cut) continue; const a = c.nodes[link.a], b = c.nodes[link.b]; ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }
    ctx.stroke();
    // Tension colouring: stretched links glow crimson.
    ctx.beginPath(); ctx.strokeStyle = palette.accent; ctx.globalAlpha = 1; ctx.lineWidth = 1.6;
    for (const link of c.links) { if (link.cut) continue; const a = c.nodes[link.a], b = c.nodes[link.b]; if (Math.hypot(b.x - a.x, b.y - a.y) > link.rest * 1.35) { ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); } }
    ctx.stroke();
    ctx.fillStyle = palette.ink;
    for (const node of c.nodes) if (node.pinned) { ctx.beginPath(); ctx.arc(node.x, node.y, 3, 0, Math.PI * 2); ctx.fill(); }
  }, (width, height) => { cloth.current = build(width, height); });

  const nearest = (x: number, y: number) => {
    let best = -1, distance = 40;
    cloth.current?.nodes.forEach((node, i) => { const d = Math.hypot(node.x - x, node.y - y); if (d < distance) { distance = d; best = i; } });
    return best;
  };

  return <div className="lab-experiment">
    <canvas ref={canvas} className="lab-canvas" aria-label="Cloth simulation. Drag to pull the cloth, or switch to cut mode and drag across threads."
      onPointerDown={event => {
        event.currentTarget.setPointerCapture(event.pointerId);
        const p = pointer(event, event.currentTarget);
        if (mode === "cut") { lastCut.current = p; return; }
        const index = nearest(p.x, p.y); if (index >= 0) grab.current = { index, ...p };
      }}
      onPointerMove={event => {
        const p = pointer(event, event.currentTarget);
        if (grab.current) { grab.current.x = p.x; grab.current.y = p.y; }
        if (lastCut.current) { if (cutNear(lastCut.current, p)) sfx("tear", { pan: (p.x / stage.size.current.width * 2 - 1) * .6, pitch: 1.3 }); lastCut.current = p; if (!stage.playing) stage.redraw(); }
      }}
      onPointerUp={() => { grab.current = null; lastCut.current = null; }} />
    <div className="lab-controls">
      <p className="lab-hint">{mode === "pull" ? "Drag the cloth. Pull hard enough and threads tear." : "Drag across the cloth to cut threads."}</p>
      <div className="lab-buttons">
        <div className="lab-segment" role="group" aria-label="Pointer mode">
          <button type="button" aria-pressed={mode === "pull"} onClick={() => setMode("pull")}>Pull</button>
          <button type="button" aria-pressed={mode === "cut"} onClick={() => setMode("cut")}>Cut</button>
        </div>
        <button type="button" onClick={() => { wind.current = (Math.random() > .5 ? 1 : -1) * 2600; sfx("whoosh", { pan: Math.sign(wind.current) * -.5, pitch: .6 }); if (!stage.playing) stage.setPlaying(true); }}>Gust of wind</button>
        <button type="button" onClick={() => { const c = cloth.current; if (!c) return; const y = Math.floor(ROWS * .5), x0 = Math.floor(COLS * .3); for (let x = x0; x < x0 + Math.floor(COLS * .4); x++) { const link = c.links.find(l => l.b === y * COLS + x && l.a === (y - 1) * COLS + x); if (link) link.cut = true; } stage.redraw(); }}>Slice the middle</button>
        <button type="button" onClick={() => { cloth.current = build(stage.size.current.width, stage.size.current.height); stage.redraw(); }}>Reset</button>
        <PlayToggle stage={stage} />
      </div>
    </div>
  </div>;
}
