# After Work: How I build → Now → Contact

The user asked for research-based direction for everything after the Work universe. Findings that shaped it:

- Recruiters skim. They look for the problem, the approach, the tradeoffs and what was learned, more than a list of tools.
- Logo walls and skill meters prove little. A system-design walkthrough shows how someone thinks.
- Memorable portfolios pair one signature experience (here, the Work universe) with quiet, readable pages around it.
- A `/now` page (Derek Sivers' nownownow.com convention) keeps a personal site current, gives repeat visitors something new and replaces a static bio.

## Flow

`/work` exit → `/build` → `/now` → `/contact`. About stays in the primary menu. Expertise, Journey, Playground and Beyond move to a "more" group in the menu; their routes and content are unchanged.

## /build — How I build

`src/data/build.ts` holds four systems (Paddock Labs, EatWhat, My CSE Intelligent Analyzer and this portfolio). Each has five stages listing what happens, the tools used and one documented decision. Every system carries an evidence label: *Proposed design* (the SDGP proposal), *Documented in README*, *Specified design* (the CSE analyzer specification) or *Running on this site*. Decisions paraphrase those sources; no reasons, results or individual roles are added. The tool index is derived from the stages, so it never shows a rating.

`BuildTrace` is a small client component. It marks the stage nearest the viewport centre and moves a crimson ring along the line. It listens passively to native scroll (no scroll hijacking). Without JavaScript all stages are plain and readable. With reduced motion the ring jumps instead of gliding.

## /now

`src/data/now.ts` holds the edit date, at-a-glance facts, three focus items, a lab log of experiments already on this site, interests and a closing "send a signal" call to action. `learning` and `openTo` are `null` and hidden until Sanupa writes them; do not invent them. Update `edited` whenever the content changes.

## Validation

`tests/build-now.spec.ts` covers the flow links, evidence labels, active-stage tracking and the no-JavaScript output. The new routes are included in the axe audit, the layout/overflow checks and the sitemap test.
