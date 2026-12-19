"use client";

import { useEffect, useRef } from "react";
import { mountStarfield } from "@/lib/home-starfield";

// The starfield is decorative: reduced motion keeps it still, it stops in background tabs,
// and there is no separate pause control.
export function HomeSky() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const field = mountStarfield(canvas.current!);
    return () => field?.dispose();
  }, []);
  return <canvas className="home-sky" aria-hidden="true" ref={canvas} />;
}
