"use client";

import dynamic from "next/dynamic";
import { useState, type CSSProperties, type KeyboardEvent } from "react";

const loading = () => <div className="lab-experiment lab-loading"><div className="lab-canvas" /><p className="lab-hint">Loading experiment…</p></div>;
const FourierLab = dynamic(() => import("./lab/fourier").then(m => m.FourierLab), { ssr: false, loading });
const ClothLab = dynamic(() => import("./lab/cloth").then(m => m.ClothLab), { ssr: false, loading });
const ReactionLab = dynamic(() => import("./lab/reaction").then(m => m.ReactionLab), { ssr: false, loading });
const RacingLab = dynamic(() => import("./lab/racing").then(m => m.RacingLab), { ssr: false, loading });
const FlockLab = dynamic(() => import("./lab/flock").then(m => m.FlockLab), { ssr: false, loading });
const PendulumLab = dynamic(() => import("./lab/pendulum").then(m => m.PendulumLab), { ssr: false, loading });
const LifeLab = dynamic(() => import("./lab/life").then(m => m.LifeLab), { ssr: false, loading });
const PathfindLab = dynamic(() => import("./lab/pathfind").then(m => m.PathfindLab), { ssr: false, loading });
const RippleLab = dynamic(() => import("./lab/ripple").then(m => m.RippleLab), { ssr: false, loading });
const GravityLab = dynamic(() => import("./lab/gravity").then(m => m.GravityLab), { ssr: false, loading });
const MandelbrotLab = dynamic(() => import("./lab/mandelbrot").then(m => m.MandelbrotLab), { ssr: false, loading });
const FlowLab = dynamic(() => import("./lab/flowfield").then(m => m.FlowLab), { ssr: false, loading });
const SortingLab = dynamic(() => import("./lab/sorting").then(m => m.SortingLab), { ssr: false, loading });

export const experiments = [
  { id: "fourier", title: "Circles that draw", tag: "Signal processing", hue: 330, summary: "Draw any shape. A discrete Fourier transform turns it into 256 spinning circles that redraw it, largest first.", how: "Your stroke is resampled to 256 evenly spaced points and treated as complex numbers. The DFT gives each circle's size, speed and starting angle; chaining them tip to tail traces the shape. Fewer circles keep only the broad strokes.", tech: ["Canvas 2D", "DFT", "Complex numbers"], View: FourierLab },
  { id: "racing", title: "Racing line lab", tag: "Vehicle dynamics", hue: 15, summary: "Draw a lap around a circuit and get a lap time from a physics speed profile, then let an algorithm find a smoother line.", how: "Curvature at every point sets a cornering limit of √(μg/κ). A forward pass applies acceleration and a backward pass applies braking, and the lap time is the sum of distance over speed. The smoother line repeatedly relaxes the path toward its neighbours while staying inside the track.", tech: ["Curvature", "Speed profile", "Constrained smoothing"], View: RacingLab },
  { id: "cloth", title: "Tearable cloth", tag: "Physics simulation", hue: 230, summary: "A 34 × 22 sheet of Verlet particles. Pull it, cut it, or send a gust of wind through it.", how: "Each particle keeps its previous position, so velocity is implied. Every frame applies gravity and wind, then relaxes about 1,400 distance constraints five times. Links stretched far past their length tear, and stressed links turn crimson.", tech: ["Verlet integration", "Constraint relaxation"], View: ClothLab },
  { id: "flock", title: "Murmuration", tag: "Swarm intelligence", hue: 200, summary: "Two hundred birds, three local rules and no leader. Scatter them, call them in, or release a hawk.", how: "Each boid steers toward the average heading (alignment) and centre (cohesion) of neighbours within 46 px, and away from anyone closer than 18 px (separation). A spatial grid means each bird only checks nearby cells, so the whole flock updates every frame.", tech: ["Boids", "Spatial hashing", "Steering forces"], View: FlockLab },
  { id: "pendulum", title: "Chaos pendulums", tag: "Chaotic dynamics", hue: 345, summary: "Three double pendulums released a thousandth of a radian apart. Watch identical starts become three different stories.", how: "The equations of motion for two equal arms are integrated with fourth-order Runge–Kutta, eight substeps per frame. Tiny differences grow exponentially, which is what makes the system chaotic: deterministic, yet practically unpredictable.", tech: ["Runge–Kutta 4", "Lagrangian mechanics", "Sensitivity"], View: PendulumLab },
  { id: "gravity", title: "Gravity slingshot", tag: "Orbital mechanics", hue: 40, summary: "Launch planets like a slingshot around a star. Every body pulls on every other, and collisions merge them.", how: "Softened Newtonian gravity is summed over every pair, then a semi-implicit Euler step updates velocity before position, four substeps per frame. Merging bodies conserve momentum. Circular orbits start with v = √(GM/r).", tech: ["N-body", "Symplectic integration", "Momentum"], View: GravityLab },
  { id: "pathfind", title: "Maze solver", tag: "Search algorithms", hue: 260, summary: "Watch a maze carve itself, then race A* against Dijkstra to the goal you choose.", how: "A randomized depth-first search carves a perfect maze. Both searches settle cells in order of cost; A* adds a Manhattan-distance estimate so it leans toward the goal and usually explores far fewer cells for the same shortest path.", tech: ["DFS maze", "A*", "Dijkstra"], View: PathfindLab },
  { id: "ripple", title: "Ripple tank", tag: "Wave physics", hue: 185, summary: "Drop pebbles, run two sources or fire waves through a double slit and see interference appear.", how: "A grid stores the water height and its previous value. Each step accelerates every cell toward its neighbours' average (the discrete 2D wave equation) with slight damping. Walls hold zero, which is how the slits diffract the waves.", tech: ["Wave equation", "Finite differences", "Interference"], View: RippleLab },
  { id: "life", title: "Game of Life", tag: "Cellular automata", hue: 120, summary: "Conway's four rules on a wrapping grid. Paint cells, seed a soup or start a glider gun.", how: "A cell with two or three live neighbours survives, a dead cell with exactly three is born, everything else dies. Colour records how many generations each cell has lived, so stable structures and moving gliders stand out.", tech: ["Cellular automata", "Toroidal grid"], View: LifeLab },
  { id: "mandelbrot", title: "Infinite zoom", tag: "Fractals", hue: 290, summary: "Dive into the Mandelbrot set. Click anywhere to zoom, or jump to famous valleys.", how: "Each pixel is a complex number c; z ← z² + c repeats until it escapes or hits the iteration limit. A smooth escape count feeds a cosine colour palette that slowly cycles. Rows render in small time-boxed batches so the page stays responsive.", tech: ["Complex dynamics", "Smooth colouring", "Progressive rendering"], View: MandelbrotLab },
  { id: "flow", title: "Noise currents", tag: "Generative art", hue: 20, summary: "Fifteen hundred particles drift through invisible currents. Hold to stir a whirlpool.", how: "3D Perlin noise (x, y and time) gives every point an angle. Particles follow it and leave fading strokes; the slowly moving third dimension makes the currents evolve. Near the pointer the angle blends into a circular vortex.", tech: ["Perlin noise", "Particles", "Trails"], View: FlowLab },
  { id: "sorting", title: "Sorting race", tag: "Algorithms", hue: 60, summary: "Bubble, insertion, merge and quicksort race on the same bars, counting every comparison.", how: "Each algorithm is a generator that pauses after every comparison or write, so all four advance one step per tick on identical input. Bubble and insertion are O(n²) on shuffled data but shine on nearly sorted input.", tech: ["Generators", "Complexity", "Visualisation"], View: SortingLab },
  { id: "reaction", title: "Living patterns", tag: "Emergent systems", hue: 160, summary: "Gray–Scott reaction–diffusion: two virtual chemicals that grow coral, mazes or dividing cells from a few drops.", how: "A 180 × 112 grid stores two concentrations. Each step blurs both with a Laplacian, converts A into B where B is present, feeds A and removes B. Changing only the feed and kill rates produces completely different patterns.", tech: ["Cellular simulation", "Laplacian", "ImageData"], View: ReactionLab },
] as const;

export function PlaygroundLab() {
  const [active, setActive] = useState<string>(experiments[0].id);
  const experiment = experiments.find(item => item.id === active)!;
  const { View } = experiment;
  // Arrow keys, Home and End move between experiments (roving tab stop).
  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = experiments.findIndex(item => item.id === active);
    const next = { ArrowDown: index + 1, ArrowRight: index + 1, ArrowUp: index - 1, ArrowLeft: index - 1, Home: 0, End: experiments.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const item = experiments[(next + experiments.length) % experiments.length];
    setActive(item.id);
    document.getElementById(`lab-tab-${item.id}`)?.focus();
  };
  return <div className="lab">
    <div className="lab-card" style={{ "--hue": experiment.hue } as CSSProperties}>
      <div className="lab-rail">
        <p className="lab-rail-title"><span>{experiments.length}</span> experiments</p>
        <div className="lab-picker" role="tablist" aria-label="Experiments" aria-orientation="vertical" onKeyDown={move}>
          {experiments.map((item, index) => <button key={item.id} type="button" role="tab" id={`lab-tab-${item.id}`} aria-selected={item.id === active} tabIndex={item.id === active ? 0 : -1} aria-controls="lab-stage" onClick={() => setActive(item.id)} style={{ "--hue": item.hue } as CSSProperties}>
            <span className="lab-index">{String(index + 1).padStart(2, "0")}</span><strong>{item.title}</strong><span className="lab-tag">{item.tag}</span>
          </button>)}
        </div>
      </div>
      <section id="lab-stage" role="tabpanel" aria-labelledby={`lab-tab-${active}`} className="lab-stage">
        <header className="lab-stage-head"><h3>{experiment.title}</h3><p>{experiment.summary}</p></header>
        <View key={active} />
        <details className="lab-how"><summary>How it works</summary><p>{experiment.how}</p><ul>{experiment.tech.map(item => <li key={item}>{item}</li>)}</ul></details>
      </section>
    </div>
    <noscript><p className="lab-noscript">These experiments are interactive and need JavaScript.</p></noscript>
  </div>;
}
