import { BackLink } from "@/components/back-link";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/case-studies";
import { ProjectSiteHero } from "@/components/project-site-hero";
import { ProjectToc } from "@/components/project-toc";
import { accentFor } from "@/lib/project-accents";
import { skills } from "@/data/skills";
import Image from "next/image";
import type { CSSProperties } from "react";
import { MediaGallery } from "@/components/interest-gallery";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: `${project.title} — Sanupa Gunarathne`, description: project.summary, type: "article" },
    twitter: { card: "summary", title: project.title, description: project.summary },
  };
}

const contents = [
  ["overview", "Overview"], ["problem", "The problem"], ["role", "My role"],
  ["features", "Features"], ["stack", "Technology stack"], ["approach", "Development approach"],
  ["challenges", "Challenges"], ["progress", "Results & progress"], ["gallery", "Image gallery"],
] as const;
const withGallery = contents;
const withoutGallery = contents.filter(([id]) => id !== "gallery");

const evidence = { proposal: "Proposed", readme: "Documented", spec: "Specified" } as const;
const sourceLine = { proposal: "From the team's supervisor proposal", readme: "From the project's README and docs", spec: "From the project's README and specification" } as const;

function Pending({ children }: { children: string }) {
  return <p className="case-pending"><span className="content-note">To be documented</span>{children}</p>;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex(project => project.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const study = caseStudies[slug];
  if (!study) notFound();
  const next = projects[(index + 1) % projects.length];
  const kind = study.sourceKind;
  const label = kind ? evidence[kind] : null;
  const icons = new Map(skills.map(skill => [skill.name.toLowerCase(), skill.icon]));
  const iconFor = (name: string) => icons.get(name.toLowerCase()) ?? icons.get(name.toLowerCase().replace(/ \d+$/, ""));
  const style = { "--pj": accentFor(project.slug), "--pj-next": accentFor(next.slug) } as CSSProperties;

  return <main id="main-content" tabIndex={-1} className="case-page site-first-case pj-page" style={style}>
    <div className="pj-topbar page-width"><BackLink href={`/work?project=${project.slug}`} destination="Work" /><span className="pj-count" aria-hidden="true">{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span></div>
    <ProjectSiteHero project={project} kicker={kind ? sourceLine[kind] : "Details still being documented"} />
    <dl className="pj-facts page-width" data-stagger>
      <div className="spot"><dt>Status</dt><dd>{project.status}</dd></div>
      <div className="spot"><dt>Role</dt><dd>{study.role ? study.role.split(/[.(]/)[0].trim() : "To be confirmed"}</dd></div>
      <div className="spot"><dt>Evidence</dt><dd>{label ?? "Not yet documented"}</dd></div>
      <div className="spot"><dt>Stack</dt><dd>{project.technologies.length} technologies</dd></div>
    </dl>
    <div className="project-information-heading page-width">{study.source && <p className="proposal-source">{study.source}</p>}</div>
    <div className="case-layout page-width">
      <ProjectToc items={study.gallery.length ? withGallery : withoutGallery} />
      <div className="case-story">
        <section id="overview" aria-labelledby="overview-title"><h2 id="overview-title">Overview</h2><p className="pj-lede">{project.note}</p>
          {study.flow && <div className="proposal-flow"><h3>{kind === "proposal" ? "Proposed data flow" : "How it works"}</h3><ol data-stagger>{study.flow.map(step => <li key={step.label} className="spot"><span>{step.label}</span><strong>{step.title}</strong><p>{step.description}</p></li>)}</ol></div>}
        </section>
        <section id="problem" aria-labelledby="problem-title"><h2 id="problem-title">The problem</h2><blockquote className="pj-quote" data-reveal><p>{study.problem}</p></blockquote></section>
        <section id="role" aria-labelledby="role-title"><h2 id="role-title">My role</h2>{study.role ? <p className="pj-role" data-reveal>{study.role}</p> : <Pending>My individual responsibilities and contributions have not yet been supplied.</Pending>}</section>
        <section id="features" aria-labelledby="features-title"><h2 id="features-title">{label ? `${label} features` : "Main features"}</h2>{study.features?.length ? <ol className="pj-features" data-stagger>{study.features.map((feature, i) => <li key={feature} className="spot"><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><p>{feature}</p></li>)}</ol> : <Pending>Verified features will be listed here. Planned capabilities are not presented as delivered.</Pending>}</section>
        <section id="stack" aria-labelledby="stack-title"><h2 id="stack-title">{label ? `${label} technology stack` : "Technology stack"}</h2><ul className="tag-list pj-stack" aria-label="Project technologies" data-stagger>{project.technologies.map(technology => { const icon = iconFor(technology); return <li key={technology}>{icon && <Image src={icon} alt="" width={18} height={18} unoptimized />}{technology}</li>; })}</ul></section>
        <section id="approach" aria-labelledby="approach-title"><h2 id="approach-title">Development approach</h2>{study.approach ? <p data-reveal>{study.approach}</p> : <Pending>Architecture decisions, implementation steps and development workflow are still to be documented.</Pending>}</section>
        <section id="challenges" aria-labelledby="challenges-title"><h2 id="challenges-title">Challenges</h2>{study.challenges?.length ? <ul className="pj-challenges" data-stagger>{study.challenges.map(challenge => <li key={challenge} className="spot">{challenge}</li>)}</ul> : <Pending>Specific technical challenges and how they were addressed have not yet been confirmed.</Pending>}</section>
        <section id="progress" aria-labelledby="progress-title"><h2 id="progress-title">Results &amp; progress</h2>{study.progress ? <p className="pj-progress" data-reveal>{study.progress}</p> : <Pending>{`Current recorded status: ${project.status}. No completion, deployment or measured outcomes are claimed.`}</Pending>}</section>
        {study.gallery.length > 0 && <section id="gallery" aria-labelledby="gallery-title"><h2 id="gallery-title">Image gallery</h2><p>Space for the real project, in detail.</p><MediaGallery items={study.gallery} kind="screenshot" className="case-gallery" /></section>}
      </div>
    </div>
    <nav className="next-project pj-next page-width" aria-label="Next project">
      <p className="eyebrow">KEEP EXPLORING</p>
      <Link href={`/projects/${next.slug}`} className="pj-next-card spot">
        <span className="pj-next-copy"><span className="content-note">Next project</span><span className="pj-next-title">{next.title}</span><span className="pj-next-cat">{next.category}</span></span>
        {next.screenshot ? <Image src={next.screenshot} alt="" width={next.screenshotSize?.width ?? 1600} height={next.screenshotSize?.height ?? 900} sizes="(max-width: 767px) 90vw, 480px" className="pj-next-shot" /> : <span className="pj-next-shot pj-next-empty" aria-hidden="true">{next.title}</span>}
        <ArrowUpRight aria-hidden="true" size={32} className="pj-next-arrow" />
      </Link>
      <Link className="text-link" href={`/work?project=${project.slug}`}>All projects</Link>
    </nav>
  </main>;
}
