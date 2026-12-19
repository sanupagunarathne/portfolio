"use client";

import { Volume2, VolumeX } from "lucide-react";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { closeSound, setSoundEnabled, sfx, unlockSound } from "@/lib/sfx";

const SoundContext = createContext({ enabled: false, toggle: () => {} });

// Interface sounds come from the synthesizer in lib/sfx. Sound stays off until the visitor
// turns it on; the preference is saved and audio only unlocks after a click or key press.
export function InterfaceSoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    let saved = false;
    try { saved = localStorage.getItem("portfolio-sound") === "on"; } catch { /* Private browsing keeps the default off. */ }
    setSoundEnabled(saved);
    // Keep hydration deterministic; update the UI after reading the saved preference.
    const frame = requestAnimationFrame(() => setEnabled(saved));
    const control = (target: EventTarget | null) => target instanceof Element ? target.closest<HTMLElement>("a, button, input[type=range], summary") : null;
    const hover = (event: PointerEvent) => {
      const element = control(event.target);
      if (event.pointerType !== "mouse" || !element || element.closest("[data-sfx=quiet]") || (event.relatedTarget instanceof Node && element.contains(event.relatedTarget))) return;
      sfx("hover");
    };
    const focus = (event: FocusEvent) => { if (control(event.target)?.matches(":focus-visible")) sfx("hover"); };
    // Read state before React updates it, so the sound matches what the click is about to do.
    const press = (event: MouseEvent) => {
      const element = control(event.target);
      if (!element || element instanceof HTMLInputElement || element.closest("[data-sfx=quiet]")) return;
      const pan = Math.max(-1, Math.min(1, (event.clientX / innerWidth) * 2 - 1)) * .5;
      if (element.getAttribute("role") === "tab") return sfx("pluck", { pitch: 392 + 49 * [...(element.parentElement?.children ?? [])].indexOf(element), pan });
      if (element.tagName === "SUMMARY") return sfx(element.parentElement?.hasAttribute("open") ? "close" : "open", { pan });
      if (element.hasAttribute("aria-expanded")) return sfx(element.getAttribute("aria-expanded") === "true" ? "close" : "open", { pan });
      if (element.hasAttribute("aria-pressed")) return sfx(element.getAttribute("aria-pressed") === "true" ? "toggleOff" : "toggleOn", { pan });
      sfx(element.tagName === "A" ? "link" : "click", { pan });
    };
    const slide = (event: Event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || input.type !== "range" || input.closest("[data-sfx=quiet]")) return;
      const min = +input.min || 0, max = +input.max || 100;
      sfx("tick", { pitch: 320 + 900 * ((+input.value - min) / (max - min || 1)) });
    };
    document.addEventListener("pointerdown", unlockSound);
    document.addEventListener("keydown", unlockSound);
    document.addEventListener("pointerover", hover);
    document.addEventListener("focusin", focus);
    document.addEventListener("click", press, true);
    document.addEventListener("input", slide);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointerdown", unlockSound);
      document.removeEventListener("keydown", unlockSound);
      document.removeEventListener("pointerover", hover);
      document.removeEventListener("focusin", focus);
      document.removeEventListener("click", press, true);
      document.removeEventListener("input", slide);
      closeSound();
    };
  }, []);
  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    setSoundEnabled(next);
    try { localStorage.setItem("portfolio-sound", next ? "on" : "off"); } catch { /* Optional persistence. */ }
    // Confirm audibly that sound is now on (the context unlocks inside this click).
    if (next) setTimeout(() => sfx("toggleOn"), 60);
  };
  return <SoundContext.Provider value={{ enabled, toggle }}>{children}</SoundContext.Provider>;
}

export function InterfaceSoundToggle() {
  const { enabled, toggle } = useContext(SoundContext);
  return <button className="sound-toggle" type="button" data-sfx="quiet" aria-label={enabled ? "Mute interface sounds" : "Enable interface sounds"} aria-pressed={enabled} title={enabled ? "Sound on" : "Sound off"} onClick={toggle}>{enabled ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}</button>;
}
