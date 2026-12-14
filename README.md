# Sanupa Gunarathne — portfolio

A calm digital canvas where creativity meets engineering. Built with Next.js App Router, React, TypeScript and Tailwind CSS. Delivered in six phases. **Phase 5 adds dedicated project case studies**, alongside the complete homepage, core interactions, glass styling and selective 3D. Final QA follows in Phase 6.

## Development

Use Node.js 24.22.1 (`nvm use` if installed) and npm. No API keys or environment variables are required for the foundation.

```sh
cd /workspace/portfolio # or your local checkout directory
npm ci
npm run dev
```

The development server uses port 3000. Fonts are bundled locally through Fontsource. npm caches packages in ignored `.npm-cache/` so setup works with restricted home directories.

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

## Browser checks

Build first. Playwright starts a production server if port 3000 is free. Stop unrelated servers to ensure the current build is tested.

```sh
npx playwright install chromium
npm run test:e2e
```

This cloud machine has Chromium already installed:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:e2e
```

If the home cache is unwritable and browser download is needed, use `PLAYWRIGHT_BROWSERS_PATH=/tmp/portfolio-playwright npx playwright install chromium` and set the same variable when testing. Tests cover desktop/mobile rendering, navigation, keyboard access, overflow and reduced motion; they do not certify unfinished sections or 3D.

## Structure

- `src/app/`: server-rendered layout/page, metadata and centralized design tokens.
- `src/components/`: reusable UI; navigation uses client disclosure state.
- `src/data/`: editable personal details, socials, projects, skills, education milestones and interests.
- `tests/`: Playwright tests against the production build.
- `docs/PROJECT_BRIEF.md`: complete original specification.
- `docs/PHASES.md`: plan, branch names and acceptance checkpoints.
- `docs/ASSETS.md`: exact media paths and replacement guidance.
- `AGENTS.md`: persistent implementation and Git rules.
- `PROJECT_STATUS.md`: completed scope, validation, limitations and next step.

The homepage contains Hero, Selected Work, About, Expertise, Journey, Playground, Beyond the Screen, Contact and Footer. Playground includes a real editable Doto typography experiment and a hover/focus geometric study. Technology logos are authentic, locally stored Devicon assets; see docs/ATTRIBUTIONS.md. Per-technology learning statuses remain unconfirmed. Motion and 3D enhancements follow in later phases.

## Version control

Use `feat/phase-N-description`, `fix/description`, or `bug/description` as appropriate and conventional commits. **Sanupa alone merges to main and pulls main.** At each phase end the assistant provides the branch, checks and remaining items, then waits for confirmation of the merge/pull. No automatic merges, pulls, force pushes or shared-history rewrites.

## Content and deployment

Update files in `src/data/` for supplied content. `personal.ts` controls portraits, email and résumé; `projects.ts` controls summaries, screenshots and verified URLs; `skills.ts`, `timeline.ts` and `interests.ts` control the other sections. Email, résumé and photo fields remain null until provided. Never fabricate details, photos or project screenshots. See the asset guide before replacing placeholders.

Compatible with the standard Next.js/Vercel build (`npm run build`), with no custom services. Connect on Vercel when deployment is authorized. Public origin, sitemap/robots configuration and full case-study SEO follow in later phases; no domain has been invented.

Phase 2 was explicitly requested while remote main still held the initial README. `feat/phase-2-homepage` therefore depends on Phase 1 commit `f3a79ad`; merge Phase 1 first, then review Phase 2. No merge or pull was performed by the assistant.

## Phase 3 interactions

- Filter technologies by category and select a logo to see its description, editable usage/learning status, and related-project anchors. Unknown usage and proficiency remain explicitly unconfirmed.
- Expand journey milestones with a click, tap, Enter or Space; selecting another closes the previous detail.
- Project previews open inline project notes, with gentle zoom/arrow effects and mouse-only cursor labels. Case-study routes remain Phase 5.
- Photo gallery buttons appear only when an interest has a real image path. The native modal supports Escape, close button, backdrop click, contained focus and focus restoration. Placeholders remain noninteractive.
- Motion reveals keep server-rendered content visible before hydration and when JavaScript is unavailable. Reduced motion removes movement. Glass surfaces use opaque defaults when backdrop blur is unsupported and respect reduced transparency where supported.
- Navigation highlights the current major section; footer social links and dotted hero typography are preserved.

`tests/gallery.spec.ts` tests the actual gallery component in Chromium using a test-only fixture and an esbuild bundle. Only Next Image's loader is replaced with a native image; native dialog behavior and React events run in the browser. No test artwork enters portfolio content.

Phase 3 was explicitly requested before main incorporated the earlier phases. `feat/phase-3-interactions` depends on Phase 2 commit `8c408c3`. Merge the earlier phases first; merging/pulling main remains the user's responsibility.

## Phase 4 sculpture

The Expertise section contains an abstract layered sculpture using React Three Fiber, Drei and Three.js. No models, textures, HDR files or network assets are required. The existing Playground remains intentionally lightweight.

- The scene chunk loads only near the viewport, after checking motion preferences and WebGL2 support. Static SVG is available during SSR and loading.
- Drag gently to rotate, or use the labeled left/right buttons. Reset restores the object/camera. Animate is opt-in; Pause stops it. Static view unloads Canvas and can be toggled back.
- Demand rendering avoids continuous frames while still. Optional animation pauses offscreen and in background tabs. Pixel ratio is 1 on mobile and capped at 1.5 on desktop; pan and zoom are disabled. Vertical touch scrolling is preserved.
- Reduced motion uses the SVG and never loads Canvas. Missing/unsuitable WebGL2, context loss, scene errors and a loading timeout all leave the fallback and toolkit usable.
- The WebGL tests use Chromium's software renderer and permit it in the capability probe only within the test. They assert real renderer draw calls, controls, pause/resume, static mode and context-loss recovery. Production rejects major performance caveats and may intentionally use the fallback on machines without suitable graphics support.

Phase 4 depends on Phase 3 commit `6473ce6`. Main included Phase 1 when Phase 4 was requested; merge Phases 2 and 3 before Phase 4. The assistant has not merged or pulled main.

## Phase 5 case studies

All four `/projects/[slug]` routes are statically generated from `src/data/projects.ts`. Detailed content is in `src/data/case-studies.ts`: problem, role, features, approach, challenges, progress and gallery. Override the shared null defaults on each individual study when confirmed content is supplied. Null values render explicitly labeled documentation placeholders; they never imply completed work.

Set `project.screenshot` for the overview/thumbnail. Set each study's `gallery[].image` to its real public image path and replace `gallery[].alt`/`caption` with descriptions of the supplied screenshot. Native image dialogs distinguish project screenshots from personal photographs. Placeholders never open a fake gallery. Verified external links can be supplied in `project.github` and `project.demo`; absent links produce text rather than inactive buttons.

Project pages have individual title, description, Open Graph and Twitter metadata, a table of contents and next-project links (the last returns to the first). Shared header links point to homepage sections from a case study; shared footer and social links appear on every page. Unknown slugs return 404 with a recovery link. Main content and navigation remain available without JavaScript.

Phase 5 depends on Phase 4 commit `9252149`; earlier unmerged phases must be merged first by Sanupa. No merge or pull was performed. Public-domain canonical URLs, sitemap and final cross-page QA remain in Phase 6.

## Interface refinement after Phase 5

Full-name branding and the rounded bot mark now appear in header/footer. All homepage sections have rounded navigation states, the Doto hero is uppercase, and section gaps are reduced. Technologies appear in a CSS 3D constellation with genuine Devicon logos, floating icon motion, depth and pointer tilt. Hit areas stay still; reduced-motion and coarse-pointer settings keep icons still. The existing lazy WebGL sculpture is retained.

The contact form validates name, email, topic and message. With no delivery configuration it explicitly prepares an unsent message for copying and offers LinkedIn as a real contact route. No local storage or message database is used. A server-side Resend adapter is ready in /api/contact, with input/body/origin checks, a honeypot, timeout and honest error responses. No real email was sent during testing; provider success/failure is mocked in tests.

To activate delivery after choosing Resend, securely configure RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL in deployment/environment settings. The sender must belong to a Resend-verified domain; the recipient must be provided by Sanupa. Outbound access to api.resend.com is required. See .env.example for variable names; never commit real values. The homepage reads the configured availability on each server request. Other form providers require replacing the server adapter. Provider-side abuse controls and real delivery should be verified before public activation; there is no persistent distributed rate limiter in this implementation.

The refinement branch feat/interface-refinements depends on Phase 5 commit 5723348. Merge/pull main remains Sanupa's responsibility. These changes do not automatically begin Phase 6.

## Animation refinement

The hero uses staggered Doto word entrances; major content and supplied-media galleries reveal once. Navigation has a sliding active pill and short mobile-menu entrances. Journey details expand smoothly; project, contact and footer interactions have restrained feedback. The geometric Playground responds to pointer movement, tap/Enter and arrow keys, with Escape and a reset button.

Expertise replaces the synchronized bob and group tilt with independent wandering icon/label visuals. Different frequencies and phases give each tool its own path without a common orbit. A damped pointer offset adds gentle depth; button hit areas stay fixed. Pause/Resume preserves drift time and position. Animation runs only while the field is visible and the document is foregrounded, with still visuals for coarse pointers and reduced motion (including live preference changes). The existing lazy sculpture remains independently controlled. No animation dependency was added.

## Phase 6 quality checks

Automated axe checks run against the homepage and all four project pages on desktop/mobile. Route layout checks cover 320, 390, 768, 1024 and 1440px widths. Floating icons have an explicit pause control. Prepared contact drafts invalidate on edits, and unexpected HTTP success payloads do not erase messages or claim delivery. See [QA evidence](docs/QA.md) and [deployment handoff](docs/DEPLOYMENT.md).

## Motion refinement

See [motion behavior and preferences](docs/MOTION.md). The homepage now has word/portrait entrances, viewport body reveals, independent logo drift, animated panel/timeline/gallery/status entrances and pointer/tap Playground controls. Navigation links form a compact centered group with equal padding and a smoothly moving active marker. Reduced motion, icon pause and existing opt-in 3D controls remain supported; real galleries still require supplied media. `tests/motion.spec.ts` checks timing, vectors, pause, responsive nav geometry and interaction states.

## Bubble field and light/dark themes

The toolkit now uses free-roaming water-like bubbles inside a bounded area, retaining category filters and the separate detail panel. Pause or focus a target to select it reliably; reduced motion gets a static layout. The navbar's right-side theme switch remembers a light/dark preference. Section phrases type in on entry; case-study sidebar offsets follow the measured header height. See [implementation and accessibility notes](docs/BUBBLES-AND-THEMES.md).

## Caret, retro computer and contact update

Dark is the new default, with explicit saved light preferences retained. Headings use continuous character typing and one advancing caret. Social links include platform logos. Expertise replaces the abstract sculpture with the attributed Sketchfab Retro computer by Urpo, loaded only on explicit request and removable with Close. The third-party viewer depends on external connectivity; embed tests mock the provider and do not certify live model rendering. The public Contact address is sanupar07@gmail.com. Prepared drafts can open in the visitor's email app without an API; see [email setup and free alternatives](docs/EMAIL-SETUP.md) for server-side Resend configuration.

## Local retro computer and About loop

The Sketchfab embed has been replaced by an original code-built CRT desktop, keyboard and mouse in the local Three.js scene. It starts automatically near the viewport and rotates by default, with pause/drag/rotation/reset/static controls and reduced-motion/WebGL fallback. There are no model downloads, iframes or external model requests. This is a retro-hardware interpretation, not an exact copy of Urpo's asset.

`src/data/about.ts` holds 12 editable paragraphs using supplied identity, education and interests. About types a paragraph with the caret, holds it for five seconds after typing, fades for 450ms and advances, wrapping after the last paragraph. Pause/resume and previous/next controls are included. Offscreen/background pauses preserve the timer; reduced motion shows a static manually selectable paragraph. The text area reserves space for the longest paragraph. Contact and theme configuration are unchanged.

Caret typing completes in about 1.5 seconds per phrase/paragraph. About still holds completed text for five seconds before fading. Footer social links use smaller labels/icons and tighter, responsive alignment while retaining touch-target size.

## Crimson workspace universe

The homepage Work doorway opens `/work`, a viewport-sized star field with project destinations. Scroll or swipe to move through depth; arrow/Page/Home/End keys, the depth slider and previous/next controls also work. The project-index button lets visitors travel directly or open a case study. Case-study return links restore the corresponding destination. Main-page scrolling is unchanged.

The scene uses local Canvas 2D stars/satellites/fragments and HTML project links, with capped DPR and a 30fps ambient budget. Pause stops ambient movement; reduced motion makes travel immediate. Rendering suspends in hidden tabs. Semantic project links remain available without JavaScript/Canvas. Project details and unknown-route behavior are retained.

Primary actions use #A60321. Doto remains the display face; Geist and small mono labels tighten the supporting typography. The hero uses a halftone edit of the supplied portrait. The speaker control enables gentle synthesized hover/click tones and remembers mute; browsers require user activation before playback. No audio files or external scene resources are downloaded.

## Continuous cinematic homepage (latest)

Work now lives on the homepage: scroll from the Hero into a full-viewport portal, Enter to move through the same 3D scene, explore the four distinct project objects, and continue into About. Scrolling reverses the whole journey. Native scrolling is preserved; there is no wheel interception or body lock. `/work` redirects to this experience for older links. The Hero has a transparent portrait and ten independent AI-logo orbits, and the floating glass navbar adapts over space. No new runtime dependencies. See [cinematic architecture and fallbacks](docs/CINEMATIC.md).

## Website-first project pages

Project detail routes now open with the actual site hero, then a centered Visit action and URL, then the case study. Set the authentic image path in `src/data/projects.ts` (`screenshot`) and the supplied site URL in `demo`. Other projects remain explicitly pending until their images/URLs are provided. The Paddock Labs proposal content is documented in [proposal source notes](docs/PADDOCK-PROPOSAL.md); its actual hero screenshot is now connected.

Both Paddock Labs and EatWhat now use their supplied website screenshots and Visit URLs. EatWhat's case study is summarized from the supplied README; see [source notes](docs/EATWHAT-SOURCE.md). Captures preserve their full image proportions on phones. Proposal content and README-described implementation use separate labels and diagrams.

## Minimal Home and dedicated pages (latest)

Home shows the English name and short introduction over a live starfield. Use the pause control to stop the stars, bursts and shake. Reduced motion keeps the sky still. Every section has its own navbar route; About holds the portrait and AI orbits, and Work keeps the project universe. Terminal-style `cd ..` links go up to Home or Work, and the face brand mark is removed. Existing project pages and interactive features are preserved. See [route map and compatibility notes](docs/PAGE-STRUCTURE.md).

Navigation now uses a compact bottom-centered Menu/current-page pill. Open Menu for the eight page routes, theme and sound preferences. Page content fades on navigation unless reduced motion is enabled; see `docs/PAGE-STRUCTURE.md` for the current structure.

Latest visual revision: Home uses Doto for its introduction; the dock shortcut always returns Home. About pairs an editorial introduction with the supplied portrait, a redesigned signature and a local origami-bird loop. Work uses spaced planetary destinations and a camera approach before opening projects. Plain return labels replace terminal-command labels. Reduced motion and static project links remain supported.

Design review: `/concepts` contains eight interactive Three.js direction sketches plus thirty proposed Playground experiments (six groups of five). These are schematic previews, not thirty completed features. Open `public/concept-board.html` for an offline board; `docs/previews` contains actual Three.js captures and catalogue screenshots. Existing Expertise and Playground remain unchanged until a direction is chosen.
