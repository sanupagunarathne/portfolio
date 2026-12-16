import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildSystems } from "@/data/build";
import { BuildTrace } from "./build-trace";

const evidenceLabel = { proposal: "Proposed design", readme: "Documented in README", spec: "Specified design", implemented: "Running on this site" } as const;

function toolIndex() {
  const index = new Map<string, { system: string; slug: string; stage: string }[]>();
  for (const system of buildSystems) for (const stage of system.stages) for (const tool of stage.tools) {
    const uses = index.get(tool) ?? [];
    uses.push({ system: system.title, slug: system.slug, stage: stage.name });
    index.set(tool, uses);
  }
  return Array.from(index.entries());
}

export function BuildContent() {
  return <div className="build-page page-width">
    <header className="build-intro">
      <p className="eyebrow">HOW I BUILD</p>
      <h2 id="build-title">Systems,<br />not logo walls.</h2>
      <p className="lead">Every tool below appears at the point where a project actually uses it, next to the decision it supports. Labels show whether each system is proposed, documented or running.</p>
      <nav className="build-jump" aria-label="Systems on this page">{buildSystems.map(system => <a key={system.slug} href={`#${system.slug}`}>{system.title}</a>)}<a href="#toolbox">Tool index</a></nav>
    </header>

    {buildSystems.map((system, index) => <section key={system.slug} id={system.slug} className="build-system" aria-labelledby={`${system.slug}-build-title`}>
      <header className="build-system-head">
        <p className="eyebrow">SYSTEM {String(index + 1).padStart(2, "0")} / <span className={`build-evidence evidence-${system.evidenceKind}`}>{evidenceLabel[system.evidenceKind]}</span></p>
        <h3 id={`${system.slug}-build-title`}>{system.title}</h3>
        <p className="build-question">{system.question}</p>
        <p className="build-source">{system.evidence}</p>
        {system.caseStudy && <Link className="text-link" href={system.caseStudy}>Full case study <ArrowUpRight size={16} aria-hidden="true" /></Link>}
      </header>
      <BuildTrace label={`${system.title} pipeline`}>
        {system.stages.map((stage, stageIndex) => <li key={stage.id}>
          <span className="build-node" aria-hidden="true">{String(stageIndex + 1).padStart(2, "0")}</span>
          <div className="build-stage">
            <h4>{stage.name}{stage.mine && <span className="build-mine">{stage.mine}</span>}</h4>
            <p>{stage.does}</p>
            <ul className="build-tools" aria-label={`${stage.name} tools`}>{stage.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            <p className="build-decision"><span>Decision</span>{stage.decision}</p>
          </div>
        </li>)}
      </BuildTrace>
    </section>)}

    <section id="toolbox" className="build-toolbox" aria-labelledby="toolbox-title">
      <p className="eyebrow">TOOL INDEX</p>
      <h3 id="toolbox-title">Where each tool shows up.</h3>
      <p>Derived from the systems above, so nothing here is a proficiency rating. The <Link href="/expertise">full toolbox</Link> also lists tools from coursework and practice.</p>
      <dl>{toolIndex().map(([tool, uses]) => <div key={tool}><dt>{tool}</dt><dd>{uses.map(use => <a key={`${use.slug}-${use.stage}`} href={`#${use.slug}`}>{use.system} · {use.stage}</a>)}</dd></div>)}</dl>
    </section>

    <nav className="build-next" aria-label="Next page"><span>What I&apos;m doing now.</span><Link className="text-link" href="/now">Now <ArrowRight size={16} aria-hidden="true" /></Link></nav>
  </div>;
}
