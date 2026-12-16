"use client";

import { useState, type CSSProperties, type ReactElement } from "react";
import { interests } from "@/data/interests";
import { MediaGallery } from "./interest-gallery";

const STOPS = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16];

/** A six-blade iris: a hexagonal opening that widens as the f-number falls, with blade edges running to the rim. */
function Aperture() {
  const [stop, setStop] = useState(3);
  const open = 1 - stop / (STOPS.length - 1);
  const inner = 14 + open * 68, twist = (1 - open) * 40, R = 92;
  const hex = Array.from({ length: 6 }, (_, i) => { const a = ((i * 60 + twist) * Math.PI) / 180; return [inner * Math.cos(a), inner * Math.sin(a)]; });
  const rim = Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * Math.PI * 2; return [R * Math.cos(a), R * Math.sin(a)]; });
  const ring = `M${rim.map(p => p.join(" ")).join(" L")} Z M${hex.map(p => p.join(" ")).join(" L")} Z`;
  // Extend each hexagon edge until it meets the rim, which reads as overlapping blades.
  const blades = hex.map(([x, y], i) => { const [nx, ny] = hex[(i + 1) % 6]; const dx = nx - x, dy = ny - y, len = Math.hypot(dx, dy); const ux = dx / len, uy = dy / len; const b = x * ux + y * uy, c = x * x + y * y - R * R; const t = -b + Math.sqrt(b * b - c); return [x, y, x + ux * t, y + uy * t]; });
  return <div className="beyond-toy">
    <svg viewBox="-110 -110 220 220" className="aperture" aria-hidden="true">
      <circle r="104" className="aperture-ring" />
      <circle r={R} className="aperture-lens" />
      <circle r={inner * .45} className="aperture-glint" />
      <path d={ring} fillRule="evenodd" className="aperture-blades" />
      {blades.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="aperture-edge" />)}
    </svg>
    <label className="beyond-control">Aperture <output>f/{STOPS[stop]}</output><input type="range" min={0} max={STOPS.length - 1} value={stop} onChange={event => setStop(Number(event.target.value))} /></label>
  </div>;
}

/** Road lines rush toward the viewer; the throttle sets their speed and the needle follows. */
function Road() {
  const [throttle, setThrottle] = useState(40);
  return <div className="beyond-toy">
    <div className="road" style={{ "--speed": `${Math.max(.18, 2.4 - throttle / 45)}s` } as CSSProperties} aria-hidden="true">
      <div className="road-surface"><span /><span /><span /><span /><span /><span /></div>
      <svg viewBox="-60 -60 120 70" className="gauge"><path d="M-48 0 A48 48 0 0 1 48 0" /><line x1="0" y1="0" x2="0" y2="-40" style={{ transform: `rotate(${-90 + throttle * 1.8}deg)` }} /></svg>
    </div>
    <label className="beyond-control">Throttle <output>{throttle}%</output><input type="range" min={0} max={100} value={throttle} onChange={event => setThrottle(Number(event.target.value))} /></label>
  </div>;
}

/** Each hit draws a new arc: two parabolic flights joined by a bounce. */
function Rally() {
  const [shot, setShot] = useState({ height: 70, bounce: 150, count: 0 });
  const path = `M20 150 Q${shot.bounce / 2 + 10} ${150 - shot.height * 2} ${shot.bounce} 186 Q${(shot.bounce + 300) / 2} ${186 - shot.height * 1.2} 300 ${120 - shot.height / 3}`;
  return <div className="beyond-toy">
    <svg viewBox="0 0 320 200" className="court" aria-hidden="true">
      <line x1="0" y1="188" x2="320" y2="188" className="court-line" /><line x1="160" y1="150" x2="160" y2="188" className="court-net" />
      <path key={shot.count} d={path} className="rally-path" pathLength={1} />
      <circle r="7" className="rally-ball"><animateMotion key={shot.count} dur="1.4s" fill="freeze" path={path} /></circle>
    </svg>
    <button type="button" className="beyond-button" onClick={() => setShot(s => ({ height: 35 + Math.random() * 55, bounce: 185 + Math.random() * 70, count: s.count + 1 }))}>Hit the ball</button>
  </div>;
}

const SHAPES = ["circle", "square", "triangle", "arc"] as const;
/** A 4 × 4 composition that rearranges on demand: shape, rotation and accent placement. */
function Composer() {
  const make = (seed: number) => Array.from({ length: 16 }, (_, i) => { const n = Math.sin(seed * 97.3 + i * 13.7) * 1e4; const r = n - Math.floor(n); return { shape: SHAPES[Math.floor(r * 4)], turn: Math.floor(r * 40) % 4 * 90, accent: r > .82 }; });
  const [seed, setSeed] = useState(1);
  const cells = make(seed);
  return <div className="beyond-toy">
    <div className="composer" aria-hidden="true">{cells.map((cell, i) => <span key={i} className={`composer-cell shape-${cell.shape}`} data-accent={cell.accent || undefined} style={{ transform: `rotate(${cell.turn}deg)` }} />)}</div>
    <button type="button" className="beyond-button" onClick={() => setSeed(seed + 1)}>Recompose</button>
  </div>;
}

const toys: Record<string, () => ReactElement> = { photography: Aperture, motorcycling: Road, tennis: Rally, design: Composer };

export function BeyondChapters() {
  return <ol className="beyond-chapters">
    {interests.map((interest, index) => { const Toy = toys[interest.id]; return <li key={interest.id} className="beyond-chapter">
      <div className="beyond-copy">
        <p className="eyebrow">{String(index + 1).padStart(2, "0")} / AWAY FROM THE SCREEN</p>
        <h3 id={`beyond-${interest.id}`}>{interest.title}</h3>
        <p className="beyond-caption">{interest.caption}</p>
        {interest.image ? <MediaGallery items={[{ id: interest.id, title: interest.title, caption: interest.caption, image: interest.image, aspect: interest.aspect, alt: interest.title }]} kind="photograph" /> : <p className="beyond-photo-note">My own photos for this will appear here once added.</p>}
      </div>
      {Toy && <Toy />}
    </li>; })}
  </ol>;
}
