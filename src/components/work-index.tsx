"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { accentFor } from "@/lib/project-accents";
import type { Project } from "@/data/projects";

export type WorkRow = Project & { role: string | null; evidence: string };

/** Project cover: the real screenshot when supplied, otherwise a clearly labelled typographic cover. */
export function WorkCover({ project, sizes }: { project: WorkRow; sizes: string }) {
  if (project.screenshot) return <Image src={project.screenshot} alt="" width={project.screenshotSize?.width ?? 1600} height={project.screenshotSize?.height ?? 900} sizes={sizes} className="work-cover-image" />;
  return <div className="work-cover-type" aria-hidden="true"><span>{project.title}</span><small>{project.category}</small><em>Screenshot not supplied yet</em></div>;
}

/** Fine pointers get a floating preview that follows the cursor; touch and keyboard users get inline covers. */
export function WorkIndex({ rows }: { rows: WorkRow[] }) {
  const list = useRef<HTMLOListElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    // Return links from a case study (/work?project=slug) bring that project back into view.
    const slug = new URLSearchParams(location.search).get("project");
    if (!slug || !rows.some(row => row.slug === slug)) return;
    const row = document.getElementById(`work-${slug}`);
    row?.setAttribute("data-requested", "true");
    row?.scrollIntoView({ block: "center" });
  }, [rows]);

  useEffect(() => {
    const host = list.current, card = preview.current;
    if (!host || !card || !matchMedia("(pointer: fine)").matches) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, frame = 0;
    const loop = () => {
      const ease = still.matches ? 1 : .16;
      cx += (x - cx) * ease; cy += (y - cy) * ease;
      const tilt = still.matches ? 0 : Math.max(-8, Math.min(8, (x - cx) * .08));
      card.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(0, -50%) rotate(${tilt}deg)`;
      frame = Math.abs(x - cx) + Math.abs(y - cy) > .3 ? requestAnimationFrame(loop) : 0;
    };
    // Sit beside the cursor (never over the title being read), clamped inside the viewport.
    const move = (event: PointerEvent) => { x = Math.min(event.clientX + 32, innerWidth - card.offsetWidth - 16); y = Math.max(card.offsetHeight / 2 + 16, Math.min(event.clientY, innerHeight - card.offsetHeight / 2 - 16)); if (!frame) frame = requestAnimationFrame(loop); };
    host.addEventListener("pointermove", move);
    return () => { host.removeEventListener("pointermove", move); cancelAnimationFrame(frame); };
  }, []);

  const current = rows.find(row => row.slug === active);
  return <>
    <ol ref={list} className="work-list" data-stagger onPointerLeave={() => setActive(null)}>
      {rows.map(row => <li key={row.slug} id={`work-${row.slug}`} className="work-row spot" style={{ "--pj": accentFor(row.slug) } as CSSProperties} data-active={active === row.slug || undefined}>
        <Link href={`/projects/${row.slug}`} className="work-link" onPointerEnter={() => setActive(row.slug)} onFocus={() => setActive(row.slug)} onBlur={() => setActive(null)}>
          <span className="work-category">{row.category}</span>
          <span className="work-title">{row.title}<ArrowUpRight aria-hidden="true" /></span>
          <span className="work-summary">{row.summary}</span>
          <span className="work-meta">
            {row.role && <span className="work-role">{row.role}</span>}
            <span className="work-evidence">{row.evidence}</span>
            <span className="work-status">{row.status}</span>
          </span>
          <span className="work-stack" aria-label="Technologies">{row.technologies.slice(0, 5).join(" · ")}</span>
        </Link>
        <div className="work-inline-cover"><WorkCover project={row} sizes="(max-width: 900px) 92vw, 1px" /></div>
      </li>)}
    </ol>
    <div ref={preview} className="work-preview" style={{ "--pj": accentFor(current?.slug ?? "") } as CSSProperties} data-visible={current ? "true" : undefined} aria-hidden="true">
      {rows.map(row => <div key={row.slug} className="work-preview-frame" data-shown={row.slug === active || undefined}><WorkCover project={row} sizes="420px" /></div>)}
    </div>
  </>;
}
