"use client";

import { useState, type CSSProperties, type ReactElement } from "react";
import { interests } from "@/data/interests";
import { MediaGallery } from "./interest-gallery";

const lkr = new Intl.NumberFormat("en-LK", { maximumFractionDigits: 0 });

/**
 * Compounding, illustrated: a monthly amount, a number of years and a return the visitor chooses.
 * Bars split what was put in from what it grew by. An illustration, not a forecast or advice.
 */
function Compounding() {
  const [monthly, setMonthly] = useState(10000);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(8);
  const bars = Array.from({ length: years }, (_, i) => {
    const months = (i + 1) * 12, r = rate / 100 / 12;
    const value = r ? monthly * ((1 + r) ** months - 1) / r : monthly * months;
    return { year: i + 1, paid: monthly * months, value };
  });
  const top = Math.max(...bars.map(b => b.value), 1), last = bars[bars.length - 1];
  return <div className="beyond-toy invest-toy">
    <svg viewBox="0 0 320 190" className="invest-chart" aria-hidden="true">
      {bars.map((bar, i) => { const w = 300 / years, x = 10 + i * w, hp = bar.paid / top * 160, hv = bar.value / top * 160;
        return <g key={bar.year} style={{ "--delay": `${i * 40}ms` } as CSSProperties}>
          <rect className="invest-growth" x={x + 2} width={w - 4} y={180 - hv} height={hv} rx={3} />
          <rect className="invest-paid" x={x + 2} width={w - 4} y={180 - hp} height={hp} rx={3} />
        </g>; })}
      <line x1="8" x2="312" y1="180.5" y2="180.5" className="invest-axis" />
    </svg>
    <p className="invest-total" aria-live="polite">After {years} years: <strong>LKR {lkr.format(last.value)}</strong><span> of which LKR {lkr.format(last.paid)} was put in</span></p>
    <label className="beyond-control">Each month <output>LKR {lkr.format(monthly)}</output><input aria-label="Each month" type="range" min={1000} max={50000} step={1000} value={monthly} onChange={event => setMonthly(Number(event.target.value))} /></label>
    <label className="beyond-control">Years <output>{years}</output><input aria-label="Years" type="range" min={1} max={30} value={years} onChange={event => setYears(Number(event.target.value))} /></label>
    <label className="beyond-control">Assumed yearly return <output>{rate}%</output><input aria-label="Assumed yearly return" type="range" min={0} max={20} value={rate} onChange={event => setRate(Number(event.target.value))} /></label>
    <p className="beyond-small">An illustration of compounding with a return you choose, not a forecast or investment advice.</p>
  </div>;
}

/** Break-even, drawn: revenue and total cost lines over units sold, with the point where the idea starts paying for itself. */
function BreakEven() {
  const [price, setPrice] = useState(1200);
  const [unit, setUnit] = useState(700);
  const [fixed, setFixed] = useState(150000);
  const margin = price - unit, units = margin > 0 ? Math.ceil(fixed / margin) : Infinity;
  const maxUnits = Number.isFinite(units) ? Math.max(units * 2, 50) : 1000, maxMoney = Math.max(price * maxUnits, fixed + unit * maxUnits);
  const X = (u: number) => 20 + u / maxUnits * 290, Y = (m: number) => 170 - m / maxMoney * 150;
  const revenue = `M${X(0)} ${Y(0)} L${X(maxUnits)} ${Y(price * maxUnits)}`, cost = `M${X(0)} ${Y(fixed)} L${X(maxUnits)} ${Y(fixed + unit * maxUnits)}`;
  return <div className="beyond-toy business-toy">
    <svg viewBox="0 0 320 185" className="business-chart" aria-hidden="true">
      {Number.isFinite(units) && <>
        <path className="business-loss" d={`M${X(0)} ${Y(0)} L${X(units)} ${Y(price * units)} L${X(0)} ${Y(fixed)} Z`} />
        <path className="business-profit" d={`M${X(units)} ${Y(price * units)} L${X(maxUnits)} ${Y(price * maxUnits)} L${X(maxUnits)} ${Y(fixed + unit * maxUnits)} Z`} />
      </>}
      <path className="business-cost" d={cost} pathLength={1} key={`c${fixed}-${unit}`} />
      <path className="business-revenue" d={revenue} pathLength={1} key={`r${price}`} />
      {Number.isFinite(units) && <g className="business-point" transform={`translate(${X(units)} ${Y(price * units)})`}><circle r="11" className="business-pulse" /><circle r="5" /></g>}
      <line x1="20" x2="312" y1="170.5" y2="170.5" className="invest-axis" />
    </svg>
    <p className="invest-total" aria-live="polite">{Number.isFinite(units) ? <>Breaks even after <strong>{lkr.format(units)} sales</strong><span> a month</span></> : <><strong>Never breaks even</strong><span>: each sale costs more than it earns</span></>}</p>
    <label className="beyond-control">Price <output>LKR {lkr.format(price)}</output><input aria-label="Price" type="range" min={200} max={5000} step={50} value={price} onChange={event => setPrice(Number(event.target.value))} /></label>
    <label className="beyond-control">Cost per sale <output>LKR {lkr.format(unit)}</output><input aria-label="Cost per sale" type="range" min={0} max={4000} step={50} value={unit} onChange={event => setUnit(Number(event.target.value))} /></label>
    <label className="beyond-control">Monthly fixed costs <output>LKR {lkr.format(fixed)}</output><input aria-label="Monthly fixed costs" type="range" min={10000} max={1000000} step={10000} value={fixed} onChange={event => setFixed(Number(event.target.value))} /></label>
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

const toys: Record<string, () => ReactElement> = { investing: Compounding, business: BreakEven, tennis: Rally, design: Composer };

export function BeyondChapters() {
  return <ol className="beyond-chapters">
    {interests.map((interest, index) => { const Toy = toys[interest.id]; return <li key={interest.id} className="beyond-chapter">
      <div className="beyond-copy">
        <p className="eyebrow">{String(index + 1).padStart(2, "0")} / BEYOND THE SCREEN</p>
        <h3 id={`beyond-${interest.id}`}>{interest.title}</h3>
        <p className="beyond-caption">{interest.caption}</p>
        {interest.image ? <MediaGallery items={[{ id: interest.id, title: interest.title, caption: interest.caption, image: interest.image, aspect: interest.aspect, alt: interest.title }]} kind="photograph" /> : interest.id === "tennis" || interest.id === "design" ? <p className="beyond-photo-note">My own photos for this will appear here once added.</p> : null}
      </div>
      {Toy && <Toy />}
    </li>; })}
  </ol>;
}
