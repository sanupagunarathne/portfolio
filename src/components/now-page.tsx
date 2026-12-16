import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { now } from "@/data/now";

const editedLabel = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${now.edited}T00:00:00Z`));

export function NowContent() {
  return <div className="now-page page-width">
    <header className="now-intro">
      <p className="eyebrow"><span className="now-pulse" aria-hidden="true" />NOW</p>
      <h2 id="now-title">What I&apos;m focused on<br />at the moment.</h2>
      <p>A <a href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer">now page<span className="sr-only"> (opens in a new tab)</span></a>, kept current instead of a static bio. Last edited <time dateTime={now.edited}>{editedLabel}</time>.</p>
    </header>

    <section className="now-glance" aria-labelledby="glance-title">
      <h3 id="glance-title" className="eyebrow">AT A GLANCE</h3>
      <dl>{now.summary.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    </section>

    <section className="now-focus" aria-labelledby="focus-title">
      <h3 id="focus-title" className="eyebrow">FOCUS</h3>
      <ol>{now.focus.map(item => <li key={item.title}><p className="now-label">{item.label}</p><h4>{item.title}</h4><p>{item.body}</p><Link className="text-link" href={item.href}>{item.link} <ArrowUpRight size={16} aria-hidden="true" /></Link></li>)}</ol>
      {(now.learning || now.openTo) && <dl className="now-extra">{now.learning && <div><dt>Learning</dt><dd>{now.learning}</dd></div>}{now.openTo && <div><dt>Open to</dt><dd>{now.openTo}</dd></div>}</dl>}
    </section>

    <section className="now-lab" aria-labelledby="lab-title">
      <h3 id="lab-title" className="eyebrow">LAB LOG</h3>
      <p>Experiments that live on this site. Open one to try it.</p>
      <ul>{now.lab.map(entry => <li key={entry.title}><Link href={entry.href}><span className="now-where">{entry.where}</span><strong>{entry.title}</strong><span className="now-note">{entry.note}</span><ArrowUpRight size={16} aria-hidden="true" /></Link></li>)}</ul>
    </section>

    <section className="now-off" aria-labelledby="off-title">
      <h3 id="off-title" className="eyebrow">AWAY FROM THE SCREEN</h3>
      <ul>{now.offScreen.map(item => <li key={item}>{item}</li>)}</ul>
      <Link className="text-link" href="/beyond">More beyond the screen <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </section>

    <section className="now-signal" aria-labelledby="signal-title">
      <p className="eyebrow">END OF TRANSMISSION</p>
      <h3 id="signal-title">Seen enough?<br />Send a signal.</h3>
      <Link className="button primary" href="/contact">Get in touch <ArrowRight size={18} aria-hidden="true" /></Link>
    </section>
  </div>;
}
