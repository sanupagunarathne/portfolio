"use client";

import { sfx } from "@/lib/sfx";
import { useRef, useState } from "react";
import { PlayToggle } from "./controls";
import { pointer, useStage } from "./stage";

type View = { cx: number; cy: number; span: number };
type Render = { w: number; h: number; values: Float32Array; row: number; view: View; iterations: number; image: ImageData; buffer: HTMLCanvasElement };
const HOME: View = { cx: -.6, cy: 0, span: 3.2 };
const PLACES: [string, View][] = [["Seahorse valley", { cx: -.7436447860, cy: .1318252536, span: .012 }], ["Elephant valley", { cx: .2925, cy: .0149, span: .03 }], ["Spiral", { cx: -.761574, cy: -.0847596, span: .004 }]];

/** Escape-time Mandelbrot with smooth colouring. Rows are computed a few at a time, so zooming never freezes the page. */
export function MandelbrotLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const render = useRef<Render | null>(null);
  const view = useRef<View>(HOME);
  const shift = useRef(0);
  const [iterations, setIterations] = useState(300);
  const [zoom, setZoom] = useState(1);
  const limit = useRef(iterations);

  const restart = (width: number, height: number) => {
    const scale = width < 600 ? 1 : .75, w = Math.max(1, Math.round(width * scale)), h = Math.max(1, Math.round(height * scale));
    const buffer = render.current?.buffer ?? document.createElement("canvas"); buffer.width = w; buffer.height = h;
    render.current = { w, h, values: new Float32Array(w * h), row: 0, view: { ...view.current }, iterations: limit.current, image: new ImageData(w, h), buffer };
  };
  const compute = (r: Render, rows: number) => {
    const { w, h, view: v, iterations: max } = r, scale = v.span / w;
    for (let n = 0; n < rows && r.row < h; n++, r.row++) {
      const y0 = v.cy + (r.row - h / 2) * scale;
      for (let x = 0; x < w; x++) {
        const x0 = v.cx + (x - w / 2) * scale;
        let zx = 0, zy = 0, i = 0;
        while (zx * zx + zy * zy < 256 && i < max) { const t = zx * zx - zy * zy + x0; zy = 2 * zx * zy + y0; zx = t; i++; }
        r.values[r.row * w + x] = i >= max ? -1 : i + 1 - Math.log2(Math.log2(zx * zx + zy * zy) / 2);
      }
    }
  };
  // Cosine palette: a smooth, endlessly repeating rainbow.
  const paint = (r: Render) => {
    const data = r.image.data, offset = shift.current;
    for (let i = 0; i < r.values.length; i++) {
      const v = r.values[i], k = i * 4;
      if (v < 0) { data[k] = 4; data[k + 1] = 4; data[k + 2] = 12; data[k + 3] = 255; continue; }
      const t = Math.sqrt(v) * .18 + offset;
      data[k] = 255 * (.5 + .5 * Math.cos(6.283 * (t + .0))); data[k + 1] = 255 * (.5 + .5 * Math.cos(6.283 * (t + .33))); data[k + 2] = 255 * (.5 + .5 * Math.cos(6.283 * (t + .67))); data[k + 3] = 255;
    }
    r.buffer.getContext("2d")!.putImageData(r.image, 0, 0);
  };

  const stage = useStage(canvas, ({ ctx, width, height, dt }) => {
    if (!render.current) restart(width, height);
    const r = render.current!;
    if (r.row < r.h) {
      if (dt > 0) { const start = performance.now(); while (r.row < r.h && performance.now() - start < 9) compute(r, 4); }
      else compute(r, r.h);
    }
    if (dt > 0) shift.current += dt * .04;
    paint(r);
    ctx.imageSmoothingEnabled = true; ctx.drawImage(r.buffer, 0, 0, width, height);
  }, restart);

  const go = (next: View) => {
    // Diving in rises, pulling back falls.
    sfx("whoosh", { pitch: next.span < view.current.span ? 1.5 : .6 });
    view.current = next; setZoom(Math.round(HOME.span / next.span));
    const { width, height } = stage.size.current; restart(width, height); stage.redraw();
  };

  return <div className="lab-experiment">
    <canvas ref={canvas} className="lab-canvas" aria-label="Mandelbrot set. Click to zoom in three times around the clicked point."
      onPointerDown={event => {
        const p = pointer(event, event.currentTarget), { width } = stage.size.current, v = view.current, scale = v.span / width;
        const height = stage.size.current.height;
        go({ cx: v.cx + (p.x - width / 2) * scale, cy: v.cy + (p.y - height / 2) * scale, span: v.span / 3 });
      }} />
    <div className="lab-controls">
      <p className="lab-hint">Click anywhere to dive in. The edge never runs out of detail; only floating-point precision does.</p>
      <div className="lab-buttons">
        <button type="button" onClick={() => go({ ...view.current, span: view.current.span / 3 })}>Zoom in</button>
        <button type="button" onClick={() => go({ ...view.current, span: Math.min(HOME.span, view.current.span * 3) })}>Zoom out</button>
        {PLACES.map(([name, place]) => <button key={name} type="button" onClick={() => go(place)}>{name}</button>)}
        <button type="button" onClick={() => go(HOME)}>Reset</button>
        <PlayToggle stage={stage} />
      </div>
      <label className="lab-range"><span>Detail {iterations} iterations</span><input aria-label="Detail in iterations" type="range" min={100} max={1500} step={50} value={iterations} onChange={event => { setIterations(+event.target.value); limit.current = +event.target.value; }} onPointerUp={() => go(view.current)} onKeyUp={() => go(view.current)} /></label>
      <dl className="lab-readout"><div><dt>Magnification</dt><dd>{zoom.toLocaleString()}×</dd></div></dl>
    </div>
  </div>;
}
