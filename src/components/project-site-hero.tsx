import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SocialIcon } from "@/components/social-icon";
import type { Project } from "@/data/projects";

// The title, actions and the real captured interface, presented in a frame that settles as it scrolls in.
export function ProjectSiteHero({project, kicker}: {project: Project; kicker: string}) {
  const host = project.demo ? new URL(project.demo).host : project.hosting === "local" ? "127.0.0.1 · local only" : project.slug;
  return <header className="project-site-opening pj-hero" aria-label={`${project.title} overview`}>
    <div className="pj-aurora" aria-hidden="true"><i /><i /><i /></div>
    <div className="pj-hero-copy">
      <p className="pj-kicker"><span className="pj-pulse" aria-hidden="true" />{project.category}</p>
      <h1 className="pj-title">{project.title}</h1>
      <p className="pj-summary">{project.summary}</p>
      <div className="project-site-visit">
        {project.demo ? <><a className="button primary pj-cta" href={project.demo} target="_blank" rel="noopener noreferrer">Visit <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> {project.title} (opens in a new tab)</span></a><a className="project-site-url" href={project.demo} target="_blank" rel="noopener noreferrer">{project.demo}<span className="sr-only"> (opens in a new tab)</span></a></>
          : project.hosting === "local" ? <p className="content-note">Runs only on its owner&apos;s computer: there is no public website to visit.</p>
          : project.github ? <p className="content-note">No public website link yet.</p> : <p className="content-note">Website URL to be supplied.</p>}
        {project.github && <a className="pj-ghost" href={project.github} target="_blank" rel="noopener noreferrer"><SocialIcon name="GitHub" />View source on GitHub<span className="sr-only"> (opens in a new tab)</span></a>}
      </div>
      <p className="pj-evidence">{kicker}</p>
    </div>
    <figure className="pj-frame">
      <div className="pj-frame-bar" aria-hidden="true"><span className="window-dots"><i /><i /><i /></span><span className="pj-frame-host">{host}</span></div>
      <div className="project-site-image">
        {project.screenshot ? <Image src={project.screenshot} alt={`${project.title} actual website hero`} width={project.screenshotSize?.width ?? 1920} height={project.screenshotSize?.height ?? 1080} priority sizes="(max-width: 1200px) 100vw, 1200px" className="project-site-capture" />
          : <div className="project-site-pending"><p className="eyebrow">{project.title}</p><p>{project.hosting === "local" ? "Screenshot to be supplied." : "Actual website hero awaiting image upload."}</p></div>}
      </div>
      {project.slug === "fuel-fleet" && <figcaption className="content-note">Business figures in this screenshot are blurred to keep the client&apos;s numbers private.</figcaption>}
    </figure>
  </header>;
}
