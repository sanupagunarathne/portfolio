"use client";

import { Pause, Play } from "lucide-react";

export const isLight = () => document.documentElement.dataset.theme === "light";

// Experiments pause by themselves off screen and in background tabs, so a Play/Pause control
// is only offered when reduced motion has started the experiment paused.
export function PlayToggle({ stage }: { stage: { playing: boolean; reduced: boolean; setPlaying: (value: boolean) => void } }) {
  if (!stage.reduced) return null;
  return <button type="button" onClick={() => stage.setPlaying(!stage.playing)} aria-pressed={!stage.playing}>
    {stage.playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}{stage.playing ? "Pause" : "Play"}
  </button>;
}
