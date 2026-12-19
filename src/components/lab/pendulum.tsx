"use client";

import { sfx } from "@/lib/sfx";
import { useRef, useState } from "react";
import { isLight, PlayToggle } from "./controls";
import { pointer, useStage } from "./stage";

type State = [number, number, number, number]; // angle1, angle2, speed1, speed2
const G = 9.81, COLORS = ["#ff4d6d", "#ffb020", "#2ec4b6"];

function derivative([a1, a2, w1, w2]: State): State {
  const d = a1 - a2, den = 3 - Math.cos(2 * d);
  const dw1 = (-3 * G * Math.sin(a1) - G * Math.sin(a1 - 2 * a2) - 2 * Math.sin(d) * (w2 * w2 + w1 * w1 * Math.cos(d))) / den;
  const dw2 = (2 * Math.sin(d) * (2 * w1 * w1 + 2 * G * Math.cos(a1) + w2 * w2 * Math.cos(d))) / den;
  return [w1, w2, dw1, dw2];
}

/** Classic fourth-order Runge–Kutta step for the double pendulum equations (equal masses and arms). */
function rk4(s: State, h: number): State {
  const add = (a: State, b: State, k: number) => a.map((v, i) => v + b[i] * k) as State;
  const k1 = derivative(s), k2 = derivative(add(s, k1, h / 2)), k3 = derivative(add(s, k2, h / 2)), k4 = derivative(add(s, k3, h));
  return s.map((v, i) => v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])) as State;
}

const twins = (a1: number, a2: number) => [0, 1, 2].map(i => [a1 + i * 1e-3, a2, 0, 0] as State);

/** Three pendulums released a thousandth of a radian apart: chaos makes them disagree within seconds. */
export function PendulumLab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const states = useRef<State[]>(twins(2.3, 2.9));
  const trails = useRef<{ x: number; y: number }[][]>([[], [], []]);
  const clock = useRef(0);
  const dragging = useRef(false);
  const [gap, setGap] = useState("0.000");

  const geometry = (width: number, height: number) => ({ ox: width / 2, oy: height * .42, arm: Math.min(width, height) * .21 });
  const tips = (s: State, g: ReturnType<typeof geometry>) => {
    const x1 = g.ox + Math.sin(s[0]) * g.arm, y1 = g.oy + Math.cos(s[0]) * g.arm;
    return { x1, y1, x2: x1 + Math.sin(s[1]) * g.arm, y2: y1 + Math.cos(s[1]) * g.arm };
  };

  const stage = useStage(canvas, ({ ctx, width, height, dt }) => {
    const g = geometry(width, height);
    if (dt > 0 && !dragging.current) {
      const steps = 8;
      for (let i = 0; i < steps; i++) states.current = states.current.map(s => rk4(s, dt / steps));
      clock.current += dt;
      states.current.forEach((s, i) => { const t = tips(s, g); const trail = trails.current[i]; trail.push({ x: t.x2, y: t.y2 }); if (trail.length > 260) trail.shift(); });
      if (Math.round(clock.current * 60) % 10 === 0) {
        const [a, , c] = states.current;
        setGap(Math.abs(Math.atan2(Math.sin(a[1] - c[1]), Math.cos(a[1] - c[1]))).toFixed(3));
      }
    }
    const light = isLight();
    ctx.fillStyle = light ? "#f7f7ed" : "#05060a"; ctx.fillRect(0, 0, width, height);
    states.current.forEach((s, i) => {
      const trail = trails.current[i];
      ctx.lineWidth = 2;
      for (let k = 1; k < trail.length; k++) {
        ctx.globalAlpha = k / trail.length * .9; ctx.strokeStyle = COLORS[i];
        ctx.beginPath(); ctx.moveTo(trail[k - 1].x, trail[k - 1].y); ctx.lineTo(trail[k].x, trail[k].y); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      const t = tips(s, g);
      ctx.strokeStyle = light ? "#353532" : "#f2f0e6"; ctx.globalAlpha = .55; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(g.ox, g.oy); ctx.lineTo(t.x1, t.y1); ctx.lineTo(t.x2, t.y2); ctx.stroke();
      ctx.globalAlpha = 1; ctx.fillStyle = COLORS[i];
      ctx.beginPath(); ctx.arc(t.x1, t.y1, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(t.x2, t.y2, 8, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = light ? "#353532" : "#f2f0e6"; ctx.beginPath(); ctx.arc(g.ox, g.oy, 4, 0, Math.PI * 2); ctx.fill();
  });

  const release = (a1: number, a2: number) => { states.current = twins(a1, a2); trails.current = [[], [], []]; clock.current = 0; setGap("0.000"); stage.redraw(); };
  const aim = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const p = pointer(event, event.currentTarget), { width, height } = stage.size.current, g = geometry(width, height);
    const a1 = Math.atan2(p.x - g.ox, p.y - g.oy);
    release(a1, a1 + .4);
  };

  return <div className="lab-experiment">
    <canvas ref={canvas} className="lab-canvas lab-dark" aria-label="Three double pendulums starting almost identically. Drag to choose their starting angle."
      onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); dragging.current = true; aim(event); }}
      onPointerMove={event => { if (dragging.current) aim(event); }}
      onPointerUp={() => { if (dragging.current) sfx("whoosh", { pitch: .8 }); dragging.current = false; }} />
    <div className="lab-controls">
      <p className="lab-hint">Drag to lift the arms, then let go. The three start 0.001 rad apart.</p>
      <div className="lab-buttons">
        <button type="button" onClick={() => { sfx("whoosh", { pitch: .8 }); release(1.6 + Math.random() * 1.4, 2 + Math.random() * 1.5); }}>Release three twins</button>
        <button type="button" onClick={() => release(.35, .35)}>Gentle swing</button>
        <PlayToggle stage={stage} />
      </div>
      <dl className="lab-readout"><div><dt>Lower-arm disagreement</dt><dd>{gap} rad</dd></div></dl>
    </div>
  </div>;
}
