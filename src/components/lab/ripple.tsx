"use client";

import { sfx } from "@/lib/sfx";
import { useRef, useState } from "react";
import { isLight, PlayToggle } from "./controls";
import { pointer, useStage } from "./stage";

type Tank = { w: number; h: number; cur: Float32Array; prev: Float32Array; wall: Uint8Array; image: ImageData; buffer: HTMLCanvasElement };
const make = (width: number, height: number): Tank => {
  const w = 200, h = Math.max(60, Math.round(200 * height / Math.max(1, width)));
  const buffer = document.createElement("canvas"); buffer.width = w; buffer.height = h;
  const cur = new Float32Array(w * h);
  // Start with two pebbles already dropped, so the tank is never a blank sheet.
  for (const [px, py] of [[.35, .45], [.65, .55]]) for (let oy = -3; oy <= 3; oy++) for (let ox = -3; ox <= 3; ox++) {
    const d = Math.hypot(ox, oy); if (d <= 3) cur[(Math.round(py * h) + oy) * w + Math.round(px * w) + ox] = 3 * (1 - d / 4);
  }
  return { w, h, cur, prev: cur.slice(), wall: new Uint8Array(w * h), image: new ImageData(w, h), buffer };
};

/** A discretised 2D wave equation: each cell accelerates toward the average of its neighbours. */
export function RippleLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const tank = useRef<Tank | null>(null);
  const sources = useRef<{ x: number; y: number }[]>([]);
  const [setup, setSetup] = useState<"drops" | "two" | "slit">("drops");

  const configure = (kind: "drops" | "two" | "slit") => {
    const t = tank.current; if (!t) return;
    t.cur.fill(0); t.prev.fill(0); t.wall.fill(0); sources.current = [];
    if (kind === "two") sources.current = [{ x: t.w * .42, y: t.h * .5 }, { x: t.w * .58, y: t.h * .5 }];
    if (kind === "slit") {
      const x = Math.round(t.w * .35), gap = Math.max(3, Math.round(t.h * .05)), a = Math.round(t.h * .4), b = Math.round(t.h * .6);
      for (let y = 0; y < t.h; y++) if (Math.abs(y - a) > gap && Math.abs(y - b) > gap) { t.wall[y * t.w + x] = 1; t.wall[y * t.w + x + 1] = 1; }
      sources.current = [{ x: t.w * .1, y: t.h * .5 }];
    }
    setSetup(kind);
  };

  const stage = useStage(canvas, ({ ctx, width, height, dt, time }) => {
    if (!tank.current) tank.current = make(width, height);
    const t = tank.current, { w, h } = t;
    if (dt > 0) for (let pass = 0; pass < 2; pass++) {
      for (const s of sources.current) t.cur[Math.round(s.y) * w + Math.round(s.x)] = Math.sin(time * 9 + pass * .1) * 2.2;
      const next = t.prev;
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        if (t.wall[i]) { next[i] = 0; continue; }
        const lap = t.cur[i - 1] + t.cur[i + 1] + t.cur[i - w] + t.cur[i + w] - 4 * t.cur[i];
        next[i] = (2 * t.cur[i] - t.prev[i] + .24 * lap) * .997;
      }
      t.prev = t.cur; t.cur = next;
    }
    const light = isLight(), data = t.image.data;
    for (let i = 0; i < w * h; i++) {
      const v = Math.max(-1, Math.min(1, t.cur[i])), k = i * 4;
      if (t.wall[i]) { data[k] = light ? 53 : 242; data[k + 1] = light ? 53 : 240; data[k + 2] = light ? 50 : 230; data[k + 3] = 255; continue; }
      const base = light ? 247 : 6;
      // Crests glow cyan, troughs magenta.
      if (v > 0) { data[k] = base + (20 - base) * v; data[k + 1] = base + (210 - base) * v; data[k + 2] = base + (230 - base) * v; }
      else { data[k] = base + (255 - base) * -v; data[k + 1] = base + (60 - base) * -v; data[k + 2] = base + (140 - base) * -v; }
      data[k + 3] = 255;
    }
    t.buffer.getContext("2d")!.putImageData(t.image, 0, 0);
    ctx.imageSmoothingEnabled = true; ctx.drawImage(t.buffer, 0, 0, width, height);
  }, (width, height) => { tank.current = make(width, height); });

  const drop = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const t = tank.current; if (!t) return;
    const p = pointer(event, event.currentTarget), { width, height } = stage.size.current;
    const x = Math.round(p.x / width * t.w), y = Math.round(p.y / height * t.h);
    for (let oy = -2; oy <= 2; oy++) for (let ox = -2; ox <= 2; ox++) { const i = (y + oy) * t.w + x + ox; if (i > 0 && i < t.cur.length) t.cur[i] = 3; }
    sfx("drop", { pan: (p.x / stage.size.current.width * 2 - 1) * .6, pitch: .8 + (1 - p.y / height) * .6 });
    if (!stage.playing) stage.setPlaying(true);
  };

  return <div className="lab-experiment">
    <canvas ref={canvas} className="lab-canvas lab-dark" aria-label="Ripple tank. Click or drag to drop pebbles into the water."
      onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); drop(event); }}
      onPointerMove={event => { if (event.buttons) drop(event); }} />
    <div className="lab-controls">
      <p className="lab-hint">Tap the water. Where crests meet crests they grow; where a crest meets a trough they cancel.</p>
      <div className="lab-buttons">
        <div className="lab-segment" role="group" aria-label="Tank setup">
          <button type="button" aria-pressed={setup === "drops"} onClick={() => configure("drops")}>Still water</button>
          <button type="button" aria-pressed={setup === "two"} onClick={() => configure("two")}>Two sources</button>
          <button type="button" aria-pressed={setup === "slit"} onClick={() => configure("slit")}>Double slit</button>
        </div>
        <PlayToggle stage={stage} />
      </div>
    </div>
  </div>;
}
