"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const legacy = ".section-heading, .about-layout, .expertise-intro, .expertise-browser, .journey-list, .playground-grid, .interests-gallery, .contact-layout, .redesign-intro, .build-system, .now-intro, .stack-graph-layout, .transit, .lab, .beyond-chapter, .work-intro, .now-glance, .now-focus, .now-lab, .now-off";

// Progressive enhancement: content is visible in SSR, with no JavaScript,
// and if IntersectionObserver/animation APIs are unavailable.
// [data-reveal] rises into view; [data-stagger] reveals its children one after another.
// .spot elements get --mx/--my so a soft light can follow the pointer across them.
export function ViewportMotion() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const track = (animation: Animation) => {
      animations.add(animation);
      animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
    };
    const rise: Keyframe[] = [{ opacity: 0, transform: "translateY(28px) scale(.985)", filter: "blur(6px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }];
    const observer: IntersectionObserver | null = "IntersectionObserver" in window && "animate" in Element.prototype ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer!.unobserve(element);
        element.dataset.revealed = "true";
        element.querySelector(".phrase-heading")?.setAttribute("data-typed", "true");
        if (preference.matches || element.contains(document.activeElement)) continue;
        if (element.hasAttribute("data-stagger")) {
          [...element.children].forEach((child, index) => track(child.animate(rise, { duration: 700, delay: Math.min(index, 10) * 70, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" })));
        } else {
          track(element.animate(rise, { duration: 750, easing: "cubic-bezier(.2,.7,.2,1)" }));
        }
      }
    }, { threshold: .08 }) : null;
    if (observer) document.querySelectorAll(`${legacy}, [data-reveal], [data-stagger]`).forEach(element => observer.observe(element));

    let frame = 0, last: PointerEvent | null = null, tilted: HTMLElement | null = null;
    const paint = () => {
      frame = 0;
      if (!last) return;
      const origin = last.target as Element | null;
      const target = origin?.closest?.(".spot") as HTMLElement | null;
      if (target) {
        const box = target.getBoundingClientRect();
        target.style.setProperty("--mx", `${last.clientX - box.left}px`);
        target.style.setProperty("--my", `${last.clientY - box.top}px`);
      }
      // .tilt elements lean toward the pointer by a few degrees.
      const tilt = origin?.closest?.(".tilt") as HTMLElement | null;
      if (tilt !== tilted) { tilted?.style.removeProperty("--rx"); tilted?.style.removeProperty("--ry"); tilted = tilt; }
      if (tilt && !preference.matches) {
        const box = tilt.getBoundingClientRect();
        tilt.style.setProperty("--ry", `${((last.clientX - box.left) / box.width - .5) * 10}deg`);
        tilt.style.setProperty("--rx", `${((last.clientY - box.top) / box.height - .5) * -10}deg`);
      }
    };
    const move = (event: PointerEvent) => { last = event; if (!frame) frame = requestAnimationFrame(paint); };
    document.addEventListener("pointermove", move, { passive: true });

    const stop = () => { if (preference.matches) animations.forEach(animation => animation.cancel()); };
    preference.addEventListener("change", stop);
    return () => {
      observer?.disconnect();
      document.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", stop);
      animations.forEach(animation => animation.cancel());
    };
  }, [pathname]);
  return null;
}
