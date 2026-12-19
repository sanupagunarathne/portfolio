import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/case-studies";
import { WorkIndex, type WorkRow } from "./work-index";

const evidence = { proposal: "From the team proposal", readme: "From the README", spec: "From the specification" } as const;
const shortRole: Record<string, string> = { "paddock-labs": "AI & ML lead", "cse-analyzer": "Sole developer", "fuel-fleet": "Sole developer", "follow-checker": "Sole developer" };

export function WorkContent() {
  const rows: WorkRow[] = projects.map(project => {
    const kind = caseStudies[project.slug]?.sourceKind;
    return { ...project, role: shortRole[project.slug] ?? null, evidence: kind ? evidence[kind] : "Details still being documented" };
  });
  return <section className="work-page page-width" aria-labelledby="work-title">
    <header className="work-intro">
      <p className="eyebrow">SELECTED WORK / {String(rows.length).padStart(2, "0")} PROJECTS</p>
      <h2 id="work-title">Things I&apos;m<br />building.</h2>
      <p>Hardware telemetry, group decisions, market research and desktop tools. Each project says where its details come from, so proposals and plans are never presented as finished results.</p>
    </header>
    <WorkIndex rows={rows} />
    <nav className="build-next" aria-label="Next page"><span>Behind the work.</span><Link className="text-link" href="/build">How I build <ArrowRight size={16} aria-hidden="true" /></Link></nav>
  </section>;
}
