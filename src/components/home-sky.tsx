"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { mountStarfield } from "@/lib/home-starfield";

export function HomeSky() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const field = useRef<ReturnType<typeof mountStarfield>>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    field.current = mountStarfield(canvas.current!);
    return () => field.current?.dispose();
  }, []);

  const label = paused ? "Resume starfield" : "Pause starfield";
  return (
    <>
      <canvas className="home-sky" aria-hidden="true" ref={canvas} />
      <button type="button" className="sky-toggle" aria-label={label} title={label}
        onClick={() => {
          field.current?.setPaused(!paused);
          setPaused(!paused);
        }}>
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </>
  );
}
