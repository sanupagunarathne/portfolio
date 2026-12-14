"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { skills, skillCategories } from "@/data/skills";
import { projects } from "@/data/projects";
import { useBubbleField } from "./use-bubble-field";
import { MacWindow } from "./mac-window";

export function Expertise() {
  const opener = useRef<HTMLButtonElement | null>(null);
  const panel = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<string | null>(null);
  const cosmos = useBubbleField(category, paused);
  const skill = skills.find(item => item.name === selected);

  return <div className="expertise-browser">
    <div className="category-filters" role="group" aria-label="Technology category">
      {["All", ...skillCategories].map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => { setCategory(item); setSelected(null); }}>{item}</button>)}
    </div>
    <div className="float-toolbar"><p className="content-note">A little space to wander. Select a tool to look closer.</p><button type="button" className="float-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Resume floating icons" : "Pause floating icons"}</button></div>
    <div className="expertise-layout">
      <div ref={cosmos} className={`technology-groups technology-cosmos ${paused ? "is-still" : ""}`} role="group" aria-label="Floating technology constellation">{skillCategories.filter(item => category === "All" || item === category).map(group => <div className="technology-group" key={group}><h3>{group}</h3><ul>{skills.filter(item => item.category === group).map(item => <li key={item.name}><button type="button" aria-pressed={selected === item.name} aria-controls="technology-details" onClick={event => {
        opener.current = event.currentTarget;
        setSelected(item.name);
        if (window.matchMedia("(max-width: 767px)").matches) requestAnimationFrame(() => {
          panel.current?.focus({ preventScroll: true });
          panel.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
        });
      }}><span className="technology-token" data-seed={skills.indexOf(item) + 1}><Image src={item.icon} alt="" width={44} height={44} /><span className="technology-name">{item.name}</span></span></button></li>)}</ul></div>)}</div>
      <div ref={panel} tabIndex={-1} id="technology-details" className="skill-panel" role="region" aria-label="Technology details" aria-live="polite" aria-atomic="true">
        <div key={selected ?? "empty"} className="skill-content"><MacWindow title={skill ? `${skill.name.toLowerCase().replaceAll(" ", "-")}.info` : "toolkit.info"}>
          {skill ? <><Image src={skill.icon} alt={`${skill.name} logo`} width={48} height={48} /><h3>{skill.name}</h3><p className="eyebrow">{skill.category}</p><p>{skill.description}</p><dl className="skill-facts"><dt>How I use it</dt><dd>{skill.usage ?? "Personal usage details are still to be confirmed."}</dd><dt>Learning status</dt><dd>{skill.status ?? "To be confirmed"}</dd></dl><h4>Related projects</h4>{skill.relatedProjects.length ? <ul className="related-projects">{skill.relatedProjects.map(slug => <li key={slug}><a href={`/projects/${slug}`}>{projects.find(project => project.slug === slug)?.title}</a></li>)}</ul> : <p className="content-note">No project association confirmed yet.</p>}</> : <><p className="panel-symbol" aria-hidden="true">{"{ ? }"}</p><h3>A closer look.</h3><p>Select a technology to explore its context, learning status and related projects.</p></>}
        </MacWindow></div>
        {skill && <button className="return-to-tools" type="button" onClick={() => {
          opener.current?.focus({ preventScroll: true });
          opener.current?.scrollIntoView({ block: "center", behavior: "instant" });
        }}>↑ Back to technologies</button>}
      </div>
    </div>
  </div>;
}
