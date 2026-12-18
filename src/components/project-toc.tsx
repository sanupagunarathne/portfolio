"use client";

import { useEffect, useRef } from "react";

// Highlights the section being read and fills a progress rail; the links work without JavaScript.
export function ProjectToc({ items }: { items: readonly (readonly [string, string])[] }) {
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = nav.current!;
    const sections = items.map(([id]) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = innerHeight * .35;
      let active = sections[0]?.id;
      for (const section of sections) if (section.getBoundingClientRect().top <= line) active = section.id;
      const first = sections[0], last = sections[sections.length - 1];
      if (first && last) {
        const start = first.getBoundingClientRect().top + scrollY - line;
        const end = last.getBoundingClientRect().bottom + scrollY - innerHeight;
        const ratio = Math.min(1, Math.max(0, (scrollY - start) / Math.max(1, end - start)));
        root.style.setProperty("--read", ratio.toFixed(3));
      }
      root.querySelectorAll("a").forEach(link => {
        if (link.hash === `#${active}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", schedule); removeEventListener("resize", schedule); };
  }, [items]);
  return <nav ref={nav} className="case-contents pj-toc" aria-label="Case study contents">
    <p className="eyebrow">IN THIS STUDY</p>
    <ol>{items.map(([id, title], i) => <li key={id}><a href={`#${id}`}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{title}</a></li>)}</ol>
    <span className="pj-toc-rail" aria-hidden="true" />
  </nav>;
}
