"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export type Palette = { ink: string; paper: string; accent: string; muted: string; line: string };

export function readPalette(): Palette {
  const style = getComputedStyle(document.documentElement);
  const get = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  return { ink: get("--color-ink", "#353532"), paper: get("--color-ivory", "#f7f7ed"), accent: get("--color-accent", "#a60321"), muted: get("--color-stone", "#73726e"), line: get("--color-taupe", "#b8b5ae") };
}

export type Frame = { ctx: CanvasRenderingContext2D; width: number; height: number; dt: number; time: number; palette: Palette };

/**
 * Shared canvas lifecycle for the lab: DPR capped at 1.5, resize handling, and an animation loop that
 * runs only while the experiment is playing, on screen and in a visible tab. Reduced motion starts paused.
 */
export function useStage(canvas: RefObject<HTMLCanvasElement | null>, draw: (frame: Frame) => void, onResize?: (width: number, height: number) => void) {
  const drawRef = useRef(draw), resizeRef = useRef(onResize);
  useEffect(() => { drawRef.current = draw; resizeRef.current = onResize; });
  // Lab experiments mount client-side only, so the preference can be read up front.
  const [reduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [playing, setPlaying] = useState(() => !reduced);
  const size = useRef({ width: 0, height: 0 });
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext("2d");
    if (!element || !ctx) return;
    let frame = 0, previous = 0, time = 0, visible = true;
    const paint = (dt: number) => {
      const { width, height } = size.current;
      if (!width) return;
      drawRef.current({ ctx, width, height, dt, time, palette: readPalette() });
    };
    redraw.current = () => paint(0);
    const tick = (now: number) => {
      const dt = previous ? Math.min(.05, (now - previous) / 1000) : 0;
      previous = now; time += dt;
      paint(dt);
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame); frame = 0; previous = 0;
      if (playing && visible && !document.hidden) frame = requestAnimationFrame(tick);
      else paint(0);
    };
    const resize = new ResizeObserver(() => {
      const width = element.clientWidth, height = element.clientHeight, scale = Math.min(devicePixelRatio || 1, 1.5);
      element.width = Math.round(width * scale); element.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      size.current = { width, height };
      resizeRef.current?.(width, height);
      paint(0);
    });
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    resize.observe(element); seen.observe(element);
    document.addEventListener("visibilitychange", sync);
    sync();
    element.setAttribute("data-ready", "true");
    return () => { cancelAnimationFrame(frame); resize.disconnect(); seen.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, [canvas, playing]);

  return { playing, setPlaying, reduced, size, redraw: () => redraw.current() };
}

/** Pointer position in canvas CSS pixels. */
export function pointer(event: { clientX: number; clientY: number }, element: HTMLElement) {
  const box = element.getBoundingClientRect();
  return { x: event.clientX - box.left, y: event.clientY - box.top };
}
