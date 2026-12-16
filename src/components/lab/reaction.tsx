"use client";

import { Pause, Play } from "lucide-react";
import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { pointer, useStage } from "./stage";

const W = 180, H = 112;
const presets = { Coral: [.0545, .062], Mitosis: [.0367, .0649], Maze: [.029, .057], Spots: [.035, .065] } as const;
type Preset = keyof typeof presets;

function seedAt(a: Float32Array, b: Float32Array, cx: number, cy: number, r: number) {
  for (let y = Math.max(1, Math.floor(cy - r)); y < Math.min(H - 1, cy + r); y++) for (let x = Math.max(1, Math.floor(cx - r)); x < Math.min(W - 1, cx + r); x++)
    if ((x - cx) ** 2 + (y - cy) ** 2 < r * r) { a[y * W + x] = .5; b[y * W + x] = 1; }
}

function freshField(seed: boolean) {
  const a = new Float32Array(W * H).fill(1), b = new Float32Array(W * H);
  if (seed) for (let s = 0; s < 9; s++) seedAt(a, b, Math.random() * W, Math.random() * H, 4 + Math.random() * 4);
  return { a, b, na: new Float32Array(W * H), nb: new Float32Array(W * H) };
}

/** Gray–Scott reaction–diffusion: two chemicals diffuse and react, growing living patterns from simple rules. */
export function ReactionLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const field = useRef<{ a: Float32Array; b: Float32Array; na: Float32Array; nb: Float32Array } | null>(null);
  const buffer = useRef<{ canvas: HTMLCanvasElement; image: ImageData } | null>(null);
  const painting = useRef(false);
  const [preset, setPreset] = useState<Preset>("Coral");

  const reset = (seed = true) => { field.current = freshField(seed); };
  const simulate = (steps: number) => {
    const f = field.current!; const [feed, kill] = presets[preset];
    for (let s = 0; s < steps; s++) {
      const { a, b, na, nb } = f;
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
        const i = y * W + x;
        // 3×3 Laplacian with the standard 0.2 / 0.05 weights.
        const la = a[i - 1] * .2 + a[i + 1] * .2 + a[i - W] * .2 + a[i + W] * .2 + a[i - W - 1] * .05 + a[i - W + 1] * .05 + a[i + W - 1] * .05 + a[i + W + 1] * .05 - a[i];
        const lb = b[i - 1] * .2 + b[i + 1] * .2 + b[i - W] * .2 + b[i + W] * .2 + b[i - W - 1] * .05 + b[i - W + 1] * .05 + b[i + W - 1] * .05 + b[i + W + 1] * .05 - b[i];
        const abb = a[i] * b[i] * b[i];
        na[i] = Math.min(1, Math.max(0, a[i] + la - abb + feed * (1 - a[i])));
        nb[i] = Math.min(1, Math.max(0, b[i] + lb * .5 + abb - (kill + feed) * b[i]));
      }
      f.a = na; f.na = a; f.b = nb; f.nb = b;
    }
  };

  const stage = useStage(canvas, ({ ctx, width, height, dt, palette }) => {
    if (!field.current) { reset(); simulate(600); }
    if (dt > 0) simulate(10);
    if (!buffer.current) { const off = document.createElement("canvas"); off.width = W; off.height = H; buffer.current = { canvas: off, image: off.getContext("2d")!.createImageData(W, H) }; }
    const { image, canvas: off } = buffer.current;
    const hex = (value: string) => { const v = value.replace("#", ""); return [0, 2, 4].map(o => parseInt(v.slice(o, o + 2), 16) || 0); };
    const paper = hex(palette.paper), ink = hex(palette.accent), deep = hex(palette.ink);
    const { a, b } = field.current!;
    for (let i = 0; i < W * H; i++) {
      const t = Math.max(0, Math.min(1, (a[i] - b[i]) * 1.4));
      // Map concentration to paper → crimson → ink.
      const u = 1 - t, mid = Math.min(1, u * 2), dark = Math.max(0, u * 2 - 1);
      for (let c = 0; c < 3; c++) image.data[i * 4 + c] = paper[c] + (ink[c] - paper[c]) * mid + (deep[c] - ink[c]) * dark * .6;
      image.data[i * 4 + 3] = 255;
    }
    off.getContext("2d")!.putImageData(image, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, 0, 0, width, height);
  });

  const paint = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const p = pointer(event, event.currentTarget), f = field.current; if (!f) return;
    seedAt(f.a, f.b, (p.x / stage.size.current.width) * W, (p.y / stage.size.current.height) * H, 3.5);
    if (!stage.playing) { simulate(40); stage.redraw(); }
  };

  return <div className="lab-experiment">
    <canvas ref={canvas} className="lab-canvas lab-draw" aria-label="Reaction–diffusion canvas. Paint with a pointer to add chemical, or use the buttons."
      onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); painting.current = true; paint(event); }}
      onPointerMove={event => { if (painting.current) paint(event); }}
      onPointerUp={() => { painting.current = false; }} />
    <div className="lab-controls">
      <p className="lab-hint">Paint to drop chemical B into the dish. Each recipe is a different feed and kill rate.</p>
      <div className="lab-buttons">
        <div className="lab-segment" role="group" aria-label="Pattern recipe">
          {(Object.keys(presets) as Preset[]).map(name => <button key={name} type="button" aria-pressed={preset === name} onClick={() => { setPreset(name); }}>{name}</button>)}
        </div>
        <button type="button" onClick={() => { reset(); simulate(stage.playing ? 0 : 400); stage.redraw(); }}>Reseed</button>
        <button type="button" onClick={() => { reset(false); stage.redraw(); }}>Clear</button>
        <button type="button" onClick={() => stage.setPlaying(!stage.playing)} aria-pressed={!stage.playing}>{stage.playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}{stage.playing ? "Pause" : "Play"}</button>
      </div>
      <p className="lab-readout">feed {presets[preset][0]} · kill {presets[preset][1]}</p>
    </div>
  </div>;
}
