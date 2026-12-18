"use client";

import { Pause, Play } from "lucide-react";

export const isLight = () => document.documentElement.dataset.theme === "light";

export function PlayToggle({ stage }: { stage: { playing: boolean; setPlaying: (value: boolean) => void } }) {
  return <button type="button" onClick={() => stage.setPlaying(!stage.playing)} aria-pressed={!stage.playing}>
    {stage.playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}{stage.playing ? "Pause" : "Play"}
  </button>;
}
