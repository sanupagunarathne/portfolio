"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const loading = () => <div className="lab-experiment lab-loading"><div className="lab-canvas" /><p className="lab-hint">Loading experiment…</p></div>;
const FourierLab = dynamic(() => import("./lab/fourier").then(m => m.FourierLab), { ssr: false, loading });
const ClothLab = dynamic(() => import("./lab/cloth").then(m => m.ClothLab), { ssr: false, loading });
const ReactionLab = dynamic(() => import("./lab/reaction").then(m => m.ReactionLab), { ssr: false, loading });
const RacingLab = dynamic(() => import("./lab/racing").then(m => m.RacingLab), { ssr: false, loading });

export const experiments = [
  { id: "fourier", title: "Circles that draw", tag: "Signal processing", summary: "Draw any shape. A discrete Fourier transform turns it into 256 spinning circles that redraw it, largest first.", how: "Your stroke is resampled to 256 evenly spaced points and treated as complex numbers. The DFT gives each circle's size, speed and starting angle; chaining them tip to tail traces the shape. Fewer circles keep only the broad strokes.", tech: ["Canvas 2D", "DFT", "Complex numbers"], View: FourierLab },
  { id: "racing", title: "Racing line lab", tag: "Vehicle dynamics", summary: "Draw a lap around a circuit and get a lap time from a physics speed profile, then let an algorithm find a smoother line.", how: "Curvature at every point sets a cornering limit of √(μg/κ). A forward pass applies acceleration and a backward pass applies braking, and the lap time is the sum of distance over speed. The smoother line repeatedly relaxes the path toward its neighbours while staying inside the track.", tech: ["Curvature", "Speed profile", "Constrained smoothing"], View: RacingLab },
  { id: "cloth", title: "Tearable cloth", tag: "Physics simulation", summary: "A 34 × 22 sheet of Verlet particles. Pull it, cut it, or send a gust of wind through it.", how: "Each particle keeps its previous position, so velocity is implied. Every frame applies gravity and wind, then relaxes about 1,400 distance constraints five times. Links stretched far past their length tear, and stressed links turn crimson.", tech: ["Verlet integration", "Constraint relaxation"], View: ClothLab },
  { id: "reaction", title: "Living patterns", tag: "Emergent systems", summary: "Gray–Scott reaction–diffusion: two virtual chemicals that grow coral, mazes or dividing cells from a few drops.", how: "A 180 × 112 grid stores two concentrations. Each step blurs both with a Laplacian, converts A into B where B is present, feeds A and removes B. Changing only the feed and kill rates produces completely different patterns.", tech: ["Cellular simulation", "Laplacian", "ImageData"], View: ReactionLab },
] as const;

export function PlaygroundLab() {
  const [active, setActive] = useState<string>(experiments[0].id);
  const experiment = experiments.find(item => item.id === active)!;
  const { View } = experiment;
  return <div className="lab">
    <div className="lab-picker" role="tablist" aria-label="Experiments">
      {experiments.map((item, index) => <button key={item.id} type="button" role="tab" id={`lab-tab-${item.id}`} aria-selected={item.id === active} aria-controls="lab-stage" onClick={() => setActive(item.id)}>
        <span className="lab-index">{String(index + 1).padStart(2, "0")}</span><span className="lab-tag">{item.tag}</span><strong>{item.title}</strong>
      </button>)}
    </div>
    <section id="lab-stage" role="tabpanel" aria-labelledby={`lab-tab-${active}`} className="lab-stage">
      <header className="lab-stage-head"><h3>{experiment.title}</h3><p>{experiment.summary}</p></header>
      <View key={active} />
      <details className="lab-how"><summary>How it works</summary><p>{experiment.how}</p><ul>{experiment.tech.map(item => <li key={item}>{item}</li>)}</ul></details>
    </section>
    <noscript><p className="lab-noscript">These experiments are interactive and need JavaScript.</p></noscript>
  </div>;
}
