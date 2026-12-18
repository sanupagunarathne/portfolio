# Page redesign — December 2026

The user disliked the earlier Work, Expertise, Journey, Playground and Beyond designs and asked for a redesign based on research or independent ideas. They also asked for a flash when Home stars explode, more complex Playground builds, and an introduction to My CSE Intelligent Analyzer. This supersedes the planetary Work universe, the floating technology bubble field and retro computer on Expertise, the expandable timeline, the earlier Playground experiments and the photo-placeholder gallery on Beyond.

| Route | Design |
| --- | --- |
| `/` | Exploding stars now flash: a quick-attack sky wash, four-point diffraction flare, expanding shockwave ring, nearby stars that catch the light and a brief glow on the name (`--sky-flash`). The light theme skips the wash because that canvas is inverted. At the user's request the whole screen also flashes white (a fixed `.sky-whiteout` layer above the dock, peak 0.92 opacity, one flash every 7–15 s, fading within about a second) while the sky and name shake up to 14px for 0.6 s. Pause and reduced motion disable both. |
| `/work` | An editorial index of five projects (`work-page.tsx`, `work-index.tsx`): category, title, summary, role, evidence source and status. On fine pointers a preview card follows the cursor; on touch or narrow screens the cover is shown inline. Real screenshots are used where supplied; other projects show a typographic cover labelled "Screenshot not supplied yet". `/work?project=<slug>` highlights the project and scrolls it into view. |
| `/expertise` | A stack map (`stack-graph.tsx`): a deterministic radial SVG with projects on the inner ring, technologies on the outer ring and lines from `skills.ts` `relatedProjects`. Hover a project or choose a technology to trace it. A filter and an accessible button index drive a details panel. Learning status stays "Not yet confirmed" and there are no ratings. Technologies with no line are dashed. |
| `/journey` | A transit line (`journey-line.tsx`): the three supplied stops plus "Next stop: not announced yet". Stops are ARIA tabs with arrow, Home and End keys. A train moves to the chosen stop, and the current stop lists projects alongside the degree. There are no dates. |
| `/playground` | Four from-scratch canvas simulations (`playground-lab.tsx`, `lab/*`), with only the chosen one loaded: Fourier epicycles (draw → DFT → 256 circles), a racing-line lab (curvature speed profile, lap time, constrained smoothing), tearable Verlet cloth and Gray–Scott reaction–diffusion. `lab/stage.ts` caps DPR at 1.5, pauses off screen and in hidden tabs, and starts paused for reduced motion while still drawing a frame. The racing model is labelled a toy, not Paddock Labs data. |
| `/beyond` | Four interest chapters, each with a coded toy: an aperture iris, a throttle-driven road, a tennis rally arc and a shape composer. Real photos render through `MediaGallery` when added to `interests.ts`; until then a note says so. No photos are simulated. |

## CSE analyzer

`cse-analyzer` in `projects.ts`/`case-studies.ts` and a system on `/build` come from the private repository's README and `docs/PROJECT.md` specification. They are labelled "Specified"/"From the specification". The project is local-only (`hosting: "local"`), so there is no Visit link or GitHub link (the repository is private) and no screenshot. Personal investment records in that repository are not used. The role is unconfirmed (`role: null`).

## Removed code

`cinematic-work`, `journey-scene`, `planet`, `lib/journey`, `retro-computer`, `expertise-sculpture`, `sculpture-scene`, `sculpture-fallback`, `expertise`, `use-bubble-field`, `playground` and `journey` components, plus their tests (`work-universe`, `sculpture`, `animation` and bubble/timeline cases). `tests/redesign.spec.ts` covers the new pages.

## December 2026 follow-up: colour, motion and new projects

- Project pages: accent-coloured hero, framed real screenshot, facts strip, reading-progress contents, feature and challenge cards, next-project card with preview.
- Projects added from public READMEs: Fuel Fleet Management System (business figures blurred in its screenshot) and Instagram Follow Checker. CSE Analyzer now has its supplied screenshot and sits second in Work.
- Playground: 13 experiments. New: Murmuration (boids), Chaos pendulums (RK4), Gravity slingshot (N-body), Maze solver (DFS + A*/Dijkstra), Ripple tank (2D wave equation), Game of Life, Infinite zoom (Mandelbrot), Noise currents (Perlin flow field), Sorting race (generators).
- Beyond: Investing (compounding illustration) and Building businesses (break-even chart) replace Photography and Motorcycling.
- Site-wide: scroll-progress spectrum bar, staggered reveals, pointer-following light on cards, coloured Work rows and Expertise hubs, flowing lit links, "I'm here" on Journey, tilting About portrait, spectrum contact focus glow.
