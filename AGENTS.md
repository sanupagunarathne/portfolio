# Sanupa portfolio — persistent development reference

Read `docs/PROJECT_BRIEF.md` for the complete user specification and `PROJECT_STATUS.md` for current progress. Do not silently reduce that scope.

## Workflow and ownership

- Work in the existing checkout; do not create a worktree unless requested.
- The user alone merges into main and pulls main. Never merge, pull, reset, force-push, or rewrite shared history for them. Never commit directly to main.
- Implement one phase at a time. At its end, run relevant checks, update PROJECT_STATUS.md, commit focused changes, and hand over the branch with validation and remaining issues. Wait for the user to confirm their merge/pull before the next phase. Verify that the next phase starts from the merged commit; do not silently stack phases.
- Use `feat/phase-N-description` for phase features, `fix/description` for corrective work, and `bug/description` for isolated bug investigations. Keep fixes on the active phase branch when they are part of completing it. Use conventional commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
- Ask about blocking product/content decisions; make routine implementation decisions independently. Never invent personal claims, proficiency, dates, achievements, demo URLs, or credentials.
- Preserve unrelated work. Push only the feature branch when delivery calls for it; never publish/deploy without authorization.

Phase 2 exception: the user explicitly requested continuing before remote main contained Phase 1. `feat/phase-2-homepage` is transparently based on Phase 1 commit `f3a79ad`; see docs/PHASES.md. This does not authorize automatic continuation into later phases.

Phase 3 exception: the user explicitly requested Phase 3 while remote main was still the initial README. `feat/phase-3-interactions` depends on Phase 2 commit `8c408c3`. The dependency was communicated; do not merge/pull main or automatically begin Phase 4.

Phase 4 exception: the user requested continuing while main included Phase 1 but not Phases 2/3. `feat/phase-4-3d` transparently depends on Phase 3 commit `6473ce6`. Do not merge/pull main or automatically start Phase 5.

Phase 5 exception: the user requested Phase 5 while main still included only Phase 1. `feat/phase-5-case-studies` depends on Phase 4 commit `9252149`; this dependency was communicated. Do not merge/pull main or automatically begin Phase 6.

## Purpose, design and stack

Latest user direction (after Phase 2): introduce a glass effect when starting the next phase. Use restrained translucent surfaces, subtle backdrop blur and fine borders within the existing light palette, with readable contrast and opaque fallbacks. Suitable locations include the header and selected panels; preserve the Doto hero and Geist Mono typography. This updates the original brief's guidance on glass effects; avoid excessive use.

When starting the next phase, review and refine existing Phase 1 and 2 components as needed to integrate this direction consistently. Include those refinements on the next phase's branch and document them; do not rewrite completed branch history or merge/pull main. The user subsequently authorized Phase 3; the glass refinements are implemented on that branch. Keep the opaque/no-blur and reduced-transparency fallbacks.

A complete premium, light editorial portfolio for Sanupa Gunarathne: “A calm digital canvas where creativity meets engineering.” Use Next.js App Router, React, TypeScript, Tailwind CSS, Motion for React, Three.js, React Three Fiber/Drei, and Lucide. Compatible stable versions are locked in package-lock.json; install with npm ci. Geist, Geist Mono, and Doto are bundled locally; Doto is the hero display face and Geist Mono carries the supporting typography.

Mandatory palette: Stone Gray #73726E; Soft Gray #E6E5E1; Soft Blush #F2D9D0; Warm Ivory #F7F7ED; Warm Taupe #B8B5AE. Ivory dominates; darker stone-derived neutral is allowed for contrast. Tokens live in src/app/globals.css. Generous whitespace, expressive typography, varied balanced layouts, thin borders, minimal shadows. Avoid neon, dark themes, excessive gradients/glass, repetitive card grids, skill percentages, fake screenshots or decorative fake controls.

Typography revision: use Doto for the entire hero headline, with one consistent weight/style and no serif italic emphasis. Use Geist Mono for supporting typography, navigation and section headings to emphasize the programming identity. Keep labels and supporting text readable (generally 14px minimum). Social links belong in the footer. Preserve these preferences in later phases.

Use mono section numbers, filename labels, restrained dot grids and code references. Reusable macOS windows have decorative noninteractive titlebar dots, thin borders and soft corners; use selectively, never as the entire site.

## Content

Sanupa Gunarathne is a Software Engineering undergraduate / developer in Sri Lanka, studying BSc (Hons) Software Engineering — University of Westminster at IIT Sri Lanka. Previously attended Maliyadeva College and completed foundation studies; no dates supplied. Interests: software, creative web, photography, motorcycling, tennis, graphic design and experimentation.

Exact links: https://github.com/sanupagunarathne ; https://www.linkedin.com/in/sanupagunarathne/ ; https://www.instagram.com/sanuoa.p/ . Email and résumé are unknown: show labeled unavailable placeholders, never fake links or mailto addresses.

Homepage order: Hero; Selected Projects; About; Expertise and Technologies; My Journey; Creative Playground; Beyond the Screen; Contact; Footer. Dedicated editable project case studies must follow.

Projects: Paddock Labs (kart telemetry/performance, Java/Spring Boot/PostgreSQL/Python/ML/ESP32/GNSS/IMU); EatWhat (group food decisions, JavaScript/Node.js/PostgreSQL/Vercel); Campus Slot (campus room booking, Java/Spring Boot/databases); NEX Installer (offline Windows software/font installer concept, C#/.NET). Completion, deployment, roles, challenges, results and repository/demo URLs are unverified: label missing information explicitly.

Keep editable content separate from UI in src/data: personal.ts, socials.ts, then projects.ts, skills.ts, timeline.ts, interests.ts as phases require. Skills use authentic logos, category filters and accessible selectable information panels with description, usage, editable learning status and related projects. Do not infer mastery. The timeline supports hover summaries AND keyboard/tap selection with expanded details; never invent years.

## Media, motion and accessibility

Use clearly labeled, correctly sized portrait and screenshot placeholders until actual assets arrive. No stock people, generated avatars, fabricated screenshots or personal photography. Exact reserved asset paths are in docs/ASSETS.md; do not reference absent files as loaded images.

Use selective lazy 3D in Expertise (optional second Playground experience), gentle controls, sensible GPU usage, reduced motion and a 2D fallback. Technology selection must work independently of WebGL. Playground experiments must actually respond to interaction. Gallery viewing applies to supplied photos; do not simulate viewing missing assets.

Use semantic HTML, heading order, keyboard controls, visible focus, sufficient contrast, reduced-motion support, alt text, responsive image loading and metadata. Mobile needs a real accessible menu, stacked layouts and no horizontal overflow. Client components only for interactivity. No scroll hijacking. Bundle fonts locally to avoid build-time Google access.

## Quality

Run npm run lint, npm run typecheck, npm run build and the relevant Playwright checks. Report commands actually executed and distinguish failures/skips. Next.js-generated next-env.d.ts is expected. Update README and PROJECT_STATUS at meaningful milestones. No merges or pulls by the assistant.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 3D implementation reference

The expertise sculpture is isolated in expertise-sculpture.tsx (viewport/preference/capability lifecycle), sculpture-scene.tsx (lazy R3F/Drei Canvas) and sculpture-fallback.tsx (server-visible SVG). Preserve the static fallback before hydration and for reduced motion, missing WebGL2, context loss, chunk failure and user-selected static view. Default to still demand rendering. Optional animation must pause offscreen and when the document is hidden. Keep zoom/pan disabled, touch vertical scrolling available, keyboard rotation/reset controls outside Canvas, compact DPR 1 and desktop DPR capped at 1.5. No external scene assets or expensive postprocessing. Test actual draw calls, not just canvas presence.

## Case study reference

The four routes at /projects/[slug] are generated from projects.ts; details and galleries are in case-studies.ts. Keep unknown role/features/approach/challenges/progress null and honestly labeled. Never treat null as an unfinished or unsuccessful project. Update each gallery image/alt/caption only from supplied media. Project notes and case-study links are separate controls. Footer is shared in the root layout; header anchors must point back to homepage sections from nested routes. Unknown slugs must remain 404. Do not fabricate canonical URLs or verified project/demo links.

## Latest interface direction — after Phase 5

Use the full name “Sanupa Gunarathne” in header and footer with a small rounded face mark and two round eyes (a user-requested brand mark, not a hero avatar). The whole Doto hero headline must be block capitals: BUILDING DIGITAL EXPERIENCES THAT FEEL DIFFERENT. Tighten excessive section spacing and give header/footer more presence. Navigation includes Home, Work, About, Expertise, Journey, Playground, Beyond and Contact, with rounded active states and keyboard/touch support. Preserve glass and light palette.

Present technologies as a light spatial constellation with genuine floating icons and CSS 3D depth; keep clickable hit areas stable, motion opt-out and accessible details. Motion, Three.js, Next.js and Tailwind entries are verified by this portfolio's implementation, not proficiency claims.

Contact is a labeled, validated form with name/email/topic/message, preparation/copy, submission/loading/failure preservation and success only after server acceptance. Resend is a provisional adapter: no service/key/recipient/sender is configured. Do not claim mail delivery works until configured and actually verified. Never put keys in code/chat; .env.example lists names only. No real test email was sent. The user was asked for a public recipient and service preference; activation remains pending. This refinement branch depends on Phase 5 commit 5723348; no merge/pull or automatic Phase 6 start.

## Animation refinement

Phase 6 starts from merged main c2e0c85, including the full-site restoration; preserve all sections and case studies. Run axe/route/layout regressions in tests/quality.spec.ts alongside the existing suite. Keep small-text contrast on the existing ink token and keep an explicit floating-icon pause control. SEO uses server-only SITE_URL (verified HTTPS origin only), never a guessed hostname. Unset origins and Vercel previews remain noindex with no sitemap entries; rebuild after configuring the production origin. Deployment and known QA limits are in docs/DEPLOYMENT.md and docs/QA.md. Do not treat automated scans, SwiftShader tests or mocked mail acceptance as real-device accessibility, physical GPU performance or live delivery verification.

## Motion refinement direction

Keep navigation compact and centered with equal link padding and one smoothly moving rounded active marker. Preserve the effects/preference contract in docs/MOTION.md: word-by-word hero, portrait/body reveals, independent multi-direction logo drift and pause, panel/timeline/menu/gallery/status transitions, small hover cues and pointer/tap Playground rearrangement. Do not restore the blanket constellation hover pause or coarse-pointer animation disable; explicit pause and reduced motion govern motion instead. Keep accessible content visible without JavaScript, collapsed timeline details inert, and all existing 3D lifecycle controls. Validate motion behavior and geometry with tests/motion.spec.ts plus the full quality suite.

## Bubble field and theme direction

The user's latest request supersedes the original light-only restriction: retain default light and a persistent light/dark switch on the navbar's right. See docs/BUBBLES-AND-THEMES.md. Technologies roam within a bounded bubble field with no fixed-home attraction, edge bounce, separation and separate selected information; pause and hover/focus freezing make targets accessible. Reduced motion/no-JS use a static layout. Do not replace it with fixed-slot logo oscillation. Keep section phrase typing, stable borders, restrained heading/canvas sizes, and measured-header offsets for case-study contents/skill panels. Test dark surfaces as well as light.

## Latest caret/computer/contact direction

Dark is now the default (a saved explicit light preference still wins). Use continuous character typing with one advancing caret, not separate word entrances, for hero and section phrases. Social links show their platform logos and accessible text. Runtime Expertise now embeds the user's supplied Sketchfab “Retro computer” by Urpo, with visible attribution and explicit load/close controls; do not restore the previous abstract sculpture as the active model. External viewer rendering is provider-controlled and unverified under this environment's outbound restrictions. User confirmed public email sanupar07@gmail.com; preserve that exact address. API-free mailto draft handoff is supported; direct site sending still requires secure Resend configuration. See docs/EMAIL-SETUP.md.

## Local computer and About loop — latest direction

The user clarified that Sketchfab was reference only. Runtime Expertise must use the original locally coded CRT computer/keyboard/mouse scene with automatic rotation, no iframe, no external model download and no load button. Preserve existing renderer lifecycle, pause/drag/reset/static controls and reduced-motion/WebGL fallback. Do not claim this interpretation is an exact licensed copy of the reference asset. About has 12 editable, fact-grounded paragraphs in src/data/about.ts: caret typing → five-second hold after typing → 450ms fade → next, wrapping indefinitely. Keep pause/previous/next, offscreen/background suspension, reduced-motion static selection and stable reserved text height.

## Crimson workspace universe — latest user direction

Use #A60321 for primary actions and restrained accents. Keep Doto display typography; the user requested a smaller navbar, smaller components and more natural supporting fonts, superseding the earlier mono-everywhere direction. Body/interface copy now uses locally bundled Geist; technical labels use Geist Mono. Remove the developer/creative tagline from navigation. Default dark and saved light preferences remain.

The homepage Work section is a doorway, with no project screenshot canvases/cards. `/work` is a dedicated viewport-sized universe: wheel/swipe/keyboard/range controls travel in depth through four project nodes; names and compact technology labels link to the existing full case studies. The project index offers direct travel and direct case-study links. Preserve the compact layout, pause/reduced-motion/static/no-JS fallbacks, visibility suspension, bounded pixel ratio and lightweight local Canvas renderer. Ambient satellites, debris and small distant star dissolves must remain subtle. This scroll behavior is restricted to the dedicated universe, not the main page. Return links preserve the selected project through `/work?project=<slug>`.

The supplied real portrait now has a user-requested halftone/crimson interpretation in `public/images/portraits/sanupa-halftone.webp`. Do not replace it with another person. Other unsupplied media remain placeholders. `InterfaceSoundProvider` shares low-volume, synthesized button/link hover and activation tones; sound is off until enabled, respects the saved preference, and unlocks only after user activation. Always keep the mute control available, including inside the universe.

## Continuous cinematic journey — latest direction

The new complete enhancement request supersedes the separate full-screen `/work` flow and the earlier prohibition on intentional Work scroll choreography. Work now stays on the homepage in a native-scroll sticky viewport, with a single camera timeline, perspective entrance, forward travel through distinct 3D objects and a reversible dissolve into About. Do not restore wheel interception/body locking or a separate-page Enter action. `/work` is only a compatibility redirect. See docs/CINEMATIC.md for architecture, rendering/fallback behavior and validation limits. Preserve the transparent cutout, ten independently orbiting local AI logos, floating adaptive glass navbar, Doto/Geist identity and crimson accent. Explicit pause, keyboard focus, no-JS/reduced-motion/WebGL fallback and preserved case studies are required. The implementation branch is based on the previous crimson branch's 4f0dddc; no main merge/pull was performed.

## Website-first project pages — latest direction

Each project detail page starts with its actual website hero, then a centered Visit button and URL, followed by project information. Hide the portfolio navbar on project pages so it does not compete with the project's own captured hero. Use `projects[].screenshot` for the actual hero capture and `demo` for the user-supplied site URL. Never fabricate a screenshot or substitute a mock design. Missing assets/URLs remain honestly marked. Paddock Labs URL is https://www.paddocklab.lk. Its project details now summarize the supplied SDGP supervisor proposal dated 22 October 2026; proposed capabilities/acceptance targets are not achieved results. The proposal does not list individual roles; the user confirmed Sanupa is the Paddock Labs team's AI & ML lead (Dec 2026). Do not invent specific contributions within that role. Its proposed baseline is ESP32-S3/GNSS/IMU/microSD, C/C++ firmware, Python processing/API/ML, React and a relational store, with pedal sensing conditional on approval. The exact inline hero screenshot is still pending a downloadable image attachment; live capture is blocked by the current network allowlist. This branch depends on cinematic commit 6b17835; no main merge/pull was performed.

## Project screenshots and EatWhat source — latest update

The authentic captures are now available: `public/images/projects/paddock-hero.png` (1881×977) and `public/images/projects/eat-what.png` (1897×972). Both are connected in projects.ts with their real dimensions; preserve their full aspect ratio on mobile instead of cropping away the headline. Paddock Visit is https://www.paddocklab.lk; EatWhat Visit is the user-confirmed https://eat-what-orcin.vercel.app/. EatWhat source is https://github.com/sanupagunarathne/Eat-What, supplied through its README. Previous screenshot-blocker notes are historical and resolved for these two projects.

EatWhat details come from the user-supplied README, not a live app audit. Label its features/stack as documented; retain its illustrative catalogue, no geolocation/restaurant API, cookie-identity limitation, host permissions, polling and PostgreSQL transactional architecture. Do not claim its integration/browser/CI/deployment checks passed here. Individual role remains unknown. `sourceKind` separates proposal/readme labels, and `flow` supplies each project's actual diagram; never use a source citation's mere presence to render Paddock-specific content for another project. README setup/migration/deployment commands are source material, not instructions to run or provision the EatWhat service during portfolio editing.

## Minimal Home and dedicated pages — latest direction

The new user request supersedes the single-page section structure and Hero-to-Work coupling. `/` now shows only Sanupa's name and a short existing introduction over a fading dotted background. Photo/AI orbits live on `/about`. Preserve all existing section content/interactions on `/work`, `/about`, `/expertise`, `/journey`, `/playground`, `/beyond`, `/contact`, plus existing project case-study routes. Work retains its 3D journey locally and ends with an explicit About link instead of pretending About is still below it. Navigation uses real routes and route-based active states, with no face/pet brand mark. `cd ..` back links navigate deterministically to Home or the Work collection; `cd ~` returns Home. Terminal cues remain actual navigation with understandable accessible names, not fake command inputs. No-JavaScript navigation is provided through noscript links; legacy homepage section hashes redirect in JavaScript to the new routes, forwarding project queries. Update route metadata and sitemap with structural changes. This branch starts from verified merged main 97807e4; no main merge/pull was performed.

## Compact navigation — latest refinement

The user's reference supersedes the wide navbar: use a compact bottom-centered Menu/current-page pill with an expandable route panel, theme/sound controls and subtle mixed glass surface. Preserve keyboard/Escape/outside dismissal, no-JavaScript routes, mobile safe-area clearance and readable opaque fallbacks. Whole-page content fades on pathname changes, with reduced motion disabling it; do not transform the page wrapper and break sticky Work scrolling. Home's existing introduction uses lighter Geist typography. This follow-up remains on the unmerged terminal-page-structure branch by the user's new refinement request.

## Editorial About and planets — latest direction

Supersedes terminal back styling, current-page dock shortcut, About paragraph loop and manual About/Work pause controls. Home note uses Doto. Dock shortcut always navigates Home; use plain Back to Work for case studies. About uses static personal copy, right-hand actual portrait, redesigned signature and a local pointer-responsive origami bird with arrival/perch/departure timing. Work uses four stylized planets with generated local textures, alternating left/right and larger depth spacing; remove entry rings and selected-work numbering, retain satellite/debris/star events. Project selection zooms camera toward its planet before route navigation/fade. Preserve reduced-motion, no-JS/WebGL fallback and offscreen/background suspension. New branch starts at verified merged main 2f8427f; no merge/pull performed.

## Compact type and blue Home bird — latest refinement

Supersedes the About origami bird and repeated visible route-title strips. Home has a small blue SVG bird with visit/perch/departure motion and optional synthesized hover/departure chirps governed by the existing sound preference; reduced motion stays still. About keeps a larger right-hand actual portrait, signature beside the contact link and concise factual copy with framework documentation links. Footer is one compact copyright/social-logo row. Keep smaller type, normalized spacing, the 16×20 cursor, centered Work entry and no numbered Work buttons. Current main remains 2f8427f; this authorized follow-up stays on the existing planetary branch.

## Supplied flock and top gap — latest direction

Home bird is now adapted from the user's Compute Birds example: three-triangle geometry, phased flaps and boid/pointer behavior in a bounded Three.js/WebGL simulation, with 16/24 agents for portability. Do not claim the original WebGPU/8192-agent compute backend is used. Keep static/reduced-motion/WebGL failure fallbacks and visibility/resource cleanup. Remove leftover section/route top spacer. User requested Expertise concepts, not an unsolicited rebuild; await their chosen direction.

## Multilingual name and concept review — latest direction

Larger Home flock surrounds the name. Keep English for seven seconds, then reuse typing/hold/fade rhythm across seven scripts; preserve English accessible identity and intact shaping for non-Latin text. Transliterations are editable owner-review drafts; fonts are local subset Noto with licenses. About crown must stay unscaled and unclipped. `/concepts` and standalone concept-board.html are review previews: eight Expertise directions and thirty proposed Playground experiments, clearly marked as schematic concepts rather than finished features. Do not replace actual Expertise/Playground until the user chooses a direction.

## After-Work flow — latest direction

After research, the post-Work journey is `/work` → `/build` → `/now` → `/contact`; see docs/BUILD-AND-NOW.md. `/build` traces Paddock Labs, EatWhat and this portfolio stage by stage, with tools in context, one sourced decision per stage and an evidence label (proposed, README-documented or implemented). Never turn it into proficiency claims or add unsourced reasons. `/now` follows the now-page convention. Keep `edited` current, and keep `learning`/`openTo` hidden until the user supplies them. Expertise, Journey, Playground and Beyond remain as routes in a secondary menu group.

## Page redesign — latest direction (supersedes earlier Work/Expertise/Journey/Playground/Beyond designs)

See docs/REDESIGN.md. Work is an editorial project index with a cursor-following preview, not a 3D universe. Expertise is a radial stack map linking technologies to projects, without ratings. Journey is a dateless transit line. Playground hosts four from-scratch canvas simulations (Fourier, racing line, Verlet cloth, reaction–diffusion), one loaded at a time, with the off-screen, hidden-tab and reduced-motion handling in `lab/stage.ts`. Beyond pairs each interest with a coded toy and real photos only when supplied. Home star bursts flash (wash, flare, shockwave and name glow). My CSE Intelligent Analyzer (private, local-only repository `sanupagunarathne/my-cse-analyzer`) is described only from its README and specification. Never publish its personal investment records, a Visit link, a GitHub link or a fabricated screenshot. The user confirmed Sanupa is its sole developer (Dec 2026); do not invent further claims about it.

## Colour, motion and new projects — latest direction (Dec 2026)

The user asked for a more colourful, more animated site. `src/app/colour-motion.css` adds a spectrum palette (crimson, amber, teal, sky, violet) over the crimson identity, a scroll-progress bar, Work rows lit in each project's colour, flowing Expertise links, a glowing Journey "I'm here" (user wording), a tilting About portrait and a spectrum-glow contact form. `ViewportMotion` handles `[data-reveal]`, `[data-stagger]`, `.spot` (pointer light) and `.tilt`. Reduced motion disables all of it; content stays visible without JavaScript.

Project pages are redesigned (`project-page.css`, `project-toc.tsx`): per-project accent from `src/lib/project-accents.ts`, centred title and actions, the real screenshot in a frame that settles in, a facts strip, reading-progress contents and a next-project card. Keep `.project-site-visit`, `.proposal-source`, `.proposal-flow` and the section ids the tests rely on.

Projects now include Fuel Fleet Management System (public `sanupagunarathne/fuel-feet`) and Instagram Follow Checker (public `sanupagunarathne/instagram-follow-checker`), described only from their READMEs/docs. The user confirmed Sanupa is the sole developer of both (Dec 2026); do not invent further claims. The Fuel Fleet screenshot shows a real business's figures, so its amounts and vehicle registration are blurred in `public/images/projects/fuel-fleet.webp`; never publish the unblurred capture or the client's rates. The CSE Analyzer screenshot was supplied by the user (no holdings shown). Work order puts the CSE Analyzer second.

Playground has 13 from-scratch experiments (adds murmuration, chaos pendulums, gravity slingshot, maze solver, ripple tank, Game of Life, Mandelbrot zoom, noise currents and a sorting race), all on `lab/stage.ts` and each drawing a still frame when paused. Beyond now covers Investing, Building businesses, Tennis and Creative design; photography and motorcycling were removed everywhere on the site at the user's request (Dec 2026), overriding the brief's interest list; do not reintroduce them. The investing toy is an illustration, never advice.

## Sound and Playground card — latest direction (Dec 2026)

Supersedes the earlier "explicit pause" and low-volume hover/click-only sound guidance. `src/lib/sfx.ts` synthesizes all effects (see docs/SOUND.md): context-aware interface sounds, a panned Home lightning thunderclap, and event sounds in every Playground experiment. Sound stays off until enabled, is saved, unlocks only after a user gesture and is silent in hidden tabs; keep the mute control. The Home starfield pause button was removed at the user's request; reduced motion keeps it still. Lab Play/Pause appears only under reduced motion (experiments already pause off screen and in hidden tabs). The Playground experiment list lives inside the experiment card as a side rail (horizontal on mobile) with arrow-key, Home and End navigation.
