"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { timeline } from "@/data/timeline";

type Stop = { id: string; label: string; title: string; summary: string; detail: string; here?: boolean; future?: boolean; branches?: { title: string; href: string; note: string }[] };

const stops: Stop[] = [
  ...timeline.map(item => ({ id: item.id, label: item.label, title: item.title, summary: item.summary, detail: item.detail })),
  { id: "next", label: "Next stop", title: "Not announced yet", summary: "The line continues", detail: "The next stop will be added once it is decided. No destination is guessed here.", future: true },
];
const degree = stops.findIndex(stop => stop.id === "degree");
stops[degree] = { ...stops[degree], here: true, branches: [
  { title: "Paddock Labs", href: "/projects/paddock-labs", note: "SDGP team project · AI & ML lead" },
  { title: "My CSE Intelligent Analyzer", href: "/projects/cse-analyzer", note: "Personal research app" },
  { title: "This portfolio", href: "/build#portfolio", note: "Designed and built in public" },
] };

/** A transit-map journey: stops in order (never dates), a train that travels to the chosen stop. */
export function JourneyLine() {
  const [index, setIndex] = useState(degree);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const stop = stops[index];
  const go = (next: number) => { const clamped = Math.max(0, Math.min(stops.length - 1, next)); setIndex(clamped); buttons.current[clamped]?.focus(); };
  const keys = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (step) { event.preventDefault(); go(index + step); }
    if (event.key === "Home") { event.preventDefault(); go(0); }
    if (event.key === "End") { event.preventDefault(); go(stops.length - 1); }
  };

  return <div className="transit" style={{ "--train-ratio": index / (stops.length - 1) } as CSSProperties}>
    <div className="transit-sign"><span className="transit-badge">L1</span><span>The education line</span><span className="transit-note">Order of stops, not dates</span></div>
    <div className="transit-track">
      <span className="transit-rail" aria-hidden="true" />
      <span className="transit-train" aria-hidden="true"><span /></span>
      <ol role="tablist" aria-label="Journey stops" aria-orientation="horizontal" onKeyDown={keys}>
        {stops.map((item, i) => <li key={item.id} role="presentation" data-future={item.future || undefined} data-passed={i < index || undefined}>
          <button ref={node => { buttons.current[i] = node; }} role="tab" id={`stop-${item.id}`} aria-selected={i === index} aria-controls="stop-panel" tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)}>
            <span className="transit-dot" aria-hidden="true" />
            <span className="transit-label">{item.label}</span>
            <span className="transit-title">{item.title}</span>
            {item.here && <span className="transit-here">I&apos;m here</span>}
          </button>
        </li>)}
      </ol>
    </div>
    <section id="stop-panel" role="tabpanel" aria-labelledby={`stop-${stop.id}`} className="transit-panel" key={stop.id}>
      <div>
        <p className="eyebrow">STOP {String(index + 1).padStart(2, "0")} / {stop.label}</p>
        <h3>{stop.title}</h3>
        <p className="transit-summary">{stop.summary}</p>
        <p>{stop.detail}</p>
        <div className="transit-controls">
          <button type="button" onClick={() => setIndex(index - 1)} disabled={index === 0}><ArrowLeft size={16} aria-hidden="true" />Previous stop</button>
          <button type="button" onClick={() => setIndex(index + 1)} disabled={index === stops.length - 1}>Next stop<ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </div>
      {stop.branches && <div className="transit-branches">
        <p className="eyebrow">INTERCHANGE / ALONGSIDE THE DEGREE</p>
        <ul>{stop.branches.map(branch => <li key={branch.title}><Link href={branch.href}><strong>{branch.title}</strong><span>{branch.note}</span><ArrowUpRight size={16} aria-hidden="true" /></Link></li>)}</ul>
      </div>}
    </section>
  </div>;
}
