import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { personal } from "@/data/personal";
import { PhraseHeading } from "@/components/section-heading";
import { PlaygroundLab } from "@/components/playground-lab";
import { StackGraph } from "@/components/stack-graph";
import { JourneyLine } from "@/components/journey-line";
import { BeyondChapters } from "@/components/beyond-chapters";
import { SocialIcon } from "@/components/social-icon";
import { ContactForm } from "@/components/contact-form";
import { PortraitOrbit } from "@/components/portrait-orbit";

export function AboutContent() { return <section id="about" className="about-editorial page-width" aria-labelledby="about-name">
 <div className="about-editorial-copy"><p className="eyebrow">SOFTWARE ENGINEERING / SRI LANKA</p><h2 id="about-name" aria-label={personal.name}>Sanupa<br/>Gunarathne<span>.</span></h2><p>I’m a Software Engineering undergraduate at IIT Sri Lanka, studying with the University of Westminster. I build web interfaces and APIs, connecting clear design with practical software.</p><p>My projects explore <a href="https://react.dev/" target="_blank" rel="noopener noreferrer">React interfaces</a>, <a href="https://expressjs.com/" target="_blank" rel="noopener noreferrer">Express APIs</a>, and <a href="https://www.postgresql.org/" target="_blank" rel="noopener noreferrer">PostgreSQL databases</a>. This portfolio brings those ideas together with <a href="https://nextjs.org/" target="_blank" rel="noopener noreferrer">Next.js</a> and <a href="https://threejs.org/" target="_blank" rel="noopener noreferrer">Three.js</a>.</p><a className="text-link" href="/contact">Let’s talk <ArrowUpRight size={16} aria-hidden="true"/></a><Image className="personal-signature" src="/images/portraits/sanupa-signature.png" alt="Sanupa — redesigned personal signature with a crimson orbit" width={420} height={210}/></div>
 <div className="portrait-composition tilt"><PortraitOrbit/><div className="portrait-placeholder"><Image src={personal.heroPortrait!} alt="Halftone portrait of Sanupa Gunarathne" fill sizes="(max-width:767px) 90vw, 40vw" priority className="hero-photo"/></div></div>
 </section>; }

export function ExpertiseContent() { return (
  <section id="expertise" className="redesign-page page-width" tabIndex={-1} aria-labelledby="expertise-title">
    <header className="redesign-intro"><p className="eyebrow">EXPERTISE / STACK MAP</p><h2 id="expertise-title">Every tool,<br />wired to its work.</h2><p>Each line connects a technology to a project that uses it. Hover or choose a technology to trace it; hover a project to see its stack. No ratings: where a tool has no line yet, that is shown too.</p></header>
    <StackGraph />
  </section>
); }

export function JourneyContent() { return (
  <section id="journey" className="redesign-page page-width" tabIndex={-1} aria-labelledby="journey-title">
    <header className="redesign-intro"><p className="eyebrow">JOURNEY / LINE MAP</p><h2 id="journey-title">Every stop<br />shaped the next.</h2><p>Choose a stop, or use the arrow keys, to ride the line. Stops are shown in order; dates are added only when confirmed.</p></header>
    <JourneyLine />
  </section>
); }

export function PlaygroundContent() { return (
  <section id="playground" className="redesign-page page-width" tabIndex={-1} aria-labelledby="playground-title">
    <header className="redesign-intro"><p className="eyebrow">PLAYGROUND / THE LAB</p><h2 id="playground-title">Thirteen working<br />simulations.</h2><p>Real algorithms you can touch: signal processing, vehicle dynamics, physics, swarms, fractals, search and sorting, each written from scratch on a canvas. Only the chosen experiment runs, and it pauses when it is off screen.</p></header>
    <PlaygroundLab />
  </section>
); }

export function BeyondContent() { return (
  <section id="beyond" className="redesign-page page-width" tabIndex={-1} aria-labelledby="beyond-title">
    <header className="redesign-intro"><p className="eyebrow">BEYOND THE SCREEN</p><h2 id="beyond-title">Four things<br />I care about.</h2><p>Investing, building businesses, tennis and design shape how I think about products. Each one has a small toy built in code to play with; my own photos will join them when they are added.</p></header>
    <BeyondChapters />
  </section>
); }

export function ContactContent() { return (
        <section id="contact" className="contact-section" tabIndex={-1} aria-labelledby="contact-title">
          <div className="page-width contact-layout"><div>
            <p className="eyebrow">LET&apos;S CONNECT</p>
            <PhraseHeading id="contact-title" title="Let's make something meaningful together." />
            <p className="contact-description">Have an idea to explore or a project to talk about? I&apos;d love to hear from you.</p>
            <a className="button primary" href="https://www.linkedin.com/in/sanupagunarathne/" target="_blank" rel="noopener noreferrer"><SocialIcon name="LinkedIn" />Connect on LinkedIn <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
            <dl className="contact-availability"><div><dt>Email</dt><dd>{personal.email ? <a href={`mailto:${personal.email}`}>{personal.email}</a> : "To be provided"}</dd></div><div><dt>Résumé</dt><dd>{personal.resume ? <a href={personal.resume}>Download résumé</a> : "To be added"}</dd></div></dl>
          </div><ContactForm deliveryEnabled={Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL)} /></div>
        </section>
); }