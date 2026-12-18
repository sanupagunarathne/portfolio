"use client";

import { accentFor } from "@/lib/project-accents";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState, type CSSProperties } from "react";
import { skills, skillCategories, type Skill } from "@/data/skills";
import { projects } from "@/data/projects";

const shortTitles: Record<string, string> = { "cse-analyzer": "CSE Analyzer", "fuel-fleet": "Fuel Fleet", "follow-checker": "Follow Checker", "nex-installer": "NEX" };
const hubs = [...projects.map(project => ({ slug: project.slug, title: project.title, label: shortTitles[project.slug] ?? project.title, href: `/projects/${project.slug}` })), { slug: "portfolio", title: "This portfolio", label: "This portfolio", href: "/build#portfolio" }];
const C = 500, HUB_R = 190, TECH_R = 400;

function polar(radius: number, angle: number) { return { x: C + radius * Math.cos(angle), y: C + radius * Math.sin(angle) }; }

/** Deterministic radial layout: projects on the inner ring, technologies grouped by category on the outer ring. */
function layout() {
  const hubPoints = new Map(hubs.map((hub, index) => [hub.slug, polar(HUB_R, -Math.PI / 2 + (index / hubs.length) * Math.PI * 2)]));
  const gap = .55, total = skills.length + gap * skillCategories.length;
  let cursor = 0;
  const techPoints = new Map<string, { x: number; y: number; angle: number }>();
  for (const category of skillCategories) {
    for (const skill of skills.filter(item => item.category === category)) {
      const angle = -Math.PI / 2 + ((cursor + .5) / total) * Math.PI * 2;
      techPoints.set(skill.name, { ...polar(TECH_R, angle), angle });
      cursor += 1;
    }
    cursor += gap;
  }
  return { hubPoints, techPoints };
}

export function StackGraph() {
  const { hubPoints, techPoints } = useMemo(() => layout(), []);
  const [selected, setSelected] = useState<string>("React");
  const [hubFocus, setHubFocus] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [category, setCategory] = useState("All");
  const skill = skills.find(item => item.name === selected) as Skill;
  const lit = hover ?? (hubFocus ? null : selected);
  const litHub = hubFocus;
  const isLit = (item: Skill) => litHub ? item.relatedProjects.includes(litHub) : item.name === lit;
  const visible = (item: Skill) => category === "All" || item.category === category;
  const linkedHubs = new Set(litHub ? [litHub] : skills.find(item => item.name === lit)?.relatedProjects ?? []);

  return <div className="stack-graph-layout">
    <div className="stack-graph-figure">
      <svg viewBox="0 0 1000 1000" role="img" aria-label="Map linking each technology to the projects that use it" className="stack-graph" data-focus={lit || litHub ? "true" : undefined}>
        <circle cx={C} cy={C} r={HUB_R} className="stack-ring" />
        <circle cx={C} cy={C} r={TECH_R} className="stack-ring" />
        {skills.map(item => item.relatedProjects.map(slug => {
          const a = techPoints.get(item.name)!, b = hubPoints.get(slug);
          if (!b) return null;
          const on = isLit(item) && (!litHub || slug === litHub);
          return <path key={`${item.name}-${slug}`} d={`M${a.x} ${a.y} Q${C + (a.x - C) * .35 + (b.x - C) * .3} ${C + (a.y - C) * .35 + (b.y - C) * .3} ${b.x} ${b.y}`} className="stack-edge" style={{ "--pj": accentFor(slug) } as CSSProperties} data-on={on || undefined} data-dim={!visible(item) || undefined} />;
        }))}
        {hubs.map(hub => { const p = hubPoints.get(hub.slug)!; const on = linkedHubs.has(hub.slug);
          return <g key={hub.slug} className="stack-hub" style={{ "--pj": accentFor(hub.slug) } as CSSProperties} data-on={on || undefined} transform={`translate(${p.x} ${p.y})`} onPointerEnter={() => setHubFocus(hub.slug)} onPointerLeave={() => setHubFocus(null)}>
            <circle r={on ? 13 : 9} /><text y={-22} textAnchor="middle">{hub.label}</text>
          </g>; })}
        {skills.map(item => { const p = techPoints.get(item.name)!; const right = Math.cos(p.angle) >= 0; const on = isLit(item);
          return <g key={item.name} className="stack-tech" data-on={on || undefined} data-selected={item.name === selected || undefined} data-dim={!visible(item) || undefined} data-orphan={item.relatedProjects.length === 0 || undefined} transform={`translate(${p.x} ${p.y})`}
            onPointerEnter={() => setHover(item.name)} onPointerLeave={() => setHover(null)} onClick={() => { setSelected(item.name); setHubFocus(null); }}>
            <circle r={on ? 25 : 21} /><image href={item.icon} x={-12} y={-12} width={24} height={24} />
            {/* Radial labels, flipped on the left half so they never read upside down. */}
            <text transform={`rotate(${(p.angle * 180) / Math.PI + (right ? 0 : 180)})`} x={right ? 32 : -32} y={5} textAnchor={right ? "start" : "end"}>{item.name}</text>
          </g>; })}
      </svg>
      <p className="stack-legend"><span className="legend-hub" /> Projects <span className="legend-tech" /> Technologies <span className="legend-orphan" /> Not yet linked to a listed project</p>
    </div>

    <aside className="stack-panel" aria-labelledby="stack-detail-title">
      <div className="stack-filters" role="group" aria-label="Filter technologies by category">
        {["All", ...skillCategories].map(name => <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>)}
      </div>
      <div className="stack-detail" aria-live="polite" id="stack-detail">
        <p className="eyebrow">{skill.category}</p>
        <h3 id="stack-detail-title">{skill.name}</h3>
        <p>{skill.description}</p>
        <dl>
          <div><dt>Learning status</dt><dd>{skill.status ?? "Not yet confirmed"}</dd></div>
          <div><dt>Used in</dt><dd>{skill.relatedProjects.length ? <ul>{skill.relatedProjects.map(slug => { const hub = hubs.find(item => item.slug === slug); return hub ? <li key={slug}><Link href={hub.href}>{hub.title} <ArrowUpRight size={14} aria-hidden="true" /></Link></li> : null; })}</ul> : "Not yet linked to a listed project."}</dd></div>
        </dl>
      </div>
      <div className="stack-index" role="group" aria-label="Choose a technology">
        {skills.filter(visible).map(item => <button key={item.name} type="button" aria-pressed={selected === item.name} aria-controls="stack-detail" onClick={() => setSelected(item.name)} onFocus={() => setHover(item.name)} onBlur={() => setHover(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.icon} alt="" width={18} height={18} />{item.name}
        </button>)}
      </div>
    </aside>
  </div>;
}
