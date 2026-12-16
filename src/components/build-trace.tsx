"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Highlights the stage nearest the viewport centre and moves a signal dot along the trace line.
 *  Without JavaScript every stage is simply shown, unhighlighted. */
export function BuildTrace({ children, label }: { children: ReactNode; label: string }) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = wrap.current;
    if (!element) return;
    const stages = Array.from(element.querySelectorAll<HTMLLIElement>(".build-trace > li"));
    if (!stages.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight * 0.5;
      let best = 0, distance = Infinity;
      stages.forEach((stage, index) => {
        const box = stage.getBoundingClientRect();
        const d = Math.abs(box.top + 28 - middle);
        if (d < distance) { distance = d; best = index; }
      });
      const listBox = element.getBoundingClientRect();
      const nodeTop = stages[best].getBoundingClientRect().top - listBox.top + 28;
      element.style.setProperty("--signal-y", `${nodeTop}px`);
      element.dataset.started = "true";
      stages.forEach((stage, index) => {
        if (index === best) stage.dataset.active = "true"; else delete stage.dataset.active;
        if (index <= best) stage.dataset.reached = "true"; else delete stage.dataset.reached;
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);

  return <div ref={wrap} className="build-trace-wrap"><span className="build-signal" aria-hidden="true" /><ol className="build-trace" aria-label={label}>{children}</ol></div>;
}
