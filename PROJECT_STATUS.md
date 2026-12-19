# Project status

## Active phase

Current work: local retro computer and About loop on `feat/local-retro-computer-about-loop`, based on merged main `2d99841`.

The repository began with only a README at `0779ae1`. The complete user brief is preserved in docs/PROJECT_BRIEF.md. Phase 2 replaces the foundation preview with all nine homepage sections. Core interactions, the expertise sculpture and case-study routes are implemented in Phases 3–5; final cross-site QA remains Phase 6.

## Colour, motion and new projects (claude/kind-fermi-uqn54a)

Project pages redesigned with per-project accents, framed real screenshots, facts strip, reading-progress contents and a next-project card. Fuel Fleet Management System and Instagram Follow Checker added from their public READMEs (roles unknown, kept null; Fuel Fleet business figures blurred in its screenshot). CSE Analyzer screenshot added and moved second in Work. Playground expanded to 13 experiments. Beyond now covers Investing, Building businesses, Tennis and Creative design. Journey marker reads "I'm here". Site-wide colour and motion layer in `colour-motion.css`. Lint, typecheck and build pass; Playwright 140/144 pass, the 4 failures are the pre-existing contact-form tests (`contact-form.spec.ts:34` and `:46`, desktop and mobile).

## Sound and Playground card (claude/kind-fermi-uqn54a)

New synthesized sound engine (docs/SOUND.md) with Home explosion booms and per-experiment Playground sounds; Home starfield pause button removed; lab Play/Pause only under reduced motion; experiment list moved inside the Playground card with keyboard navigation; Playground heading now says thirteen. Lint, typecheck, build pass; Playwright 150/154, the 4 failures are the pre-existing contact-form tests (an axe contrast failure on the new tags was fixed and re-verified).

## Roles and interests follow-up (claude/kind-fermi-uqn54a)

User confirmed Sanupa is the sole developer of Fuel Fleet and Instagram Follow Checker. Photography and motorcycling are removed site-wide (About copy, Now off-screen list, personal description, asset list). Lint, typecheck, build pass; Playwright 142/146, the 4 failures are the pre-existing contact-form tests.

## Page redesign (claude/kind-fermi-uqn54a)

Home star bursts now flash. Work, Expertise, Journey, Playground and Beyond are redesigned, and My CSE Intelligent Analyzer is added as a fifth project from its README and specification; see docs/REDESIGN.md. Sanupa is the CSE analyzer's sole developer (confirmed by the user).

## After-Work flow (claude/kind-fermi-uqn54a)

Research-based redesign of everything after Work: `/work` → `/build` (How I build) → `/now` → `/contact`. Expertise, Journey, Playground and Beyond move to a "more" menu group, unchanged. See docs/BUILD-AND-NOW.md. Lint, typecheck and build pass. New `tests/build-now.spec.ts` passes. Affected suites pass (foundation, quality including axe on /build and /now, seo, case studies, motion, interface refinements, bubbles/theme), except `work-universe.spec.ts:5` camera travel. That test, plus animation.spec.ts and contact-form.spec.ts, fails identically on the unmodified code (12 pre-existing failures). Sanupa confirmed the Paddock Labs role: AI & ML lead; it now appears in the case study, /build (Analyse stage) and /now, with specific contributions still unlisted. Open content: `now.learning` and `now.openTo` await Sanupa's own words.

## Implemented

- Next.js App Router, React, strict TypeScript, Tailwind CSS and locked npm dependencies.
- Motion, Three.js, Fiber/Drei and Lucide dependencies for planned phases.
- Centralized five-color palette, accessible darker primary text, local Geist/Geist Mono/Doto fonts and responsive spacing.
- Global semantic layout, metadata, skip link, visible keyboard focus and reduced-motion styles.
- Responsive navigation with working anchor targets, mobile disclosure, Escape handling, focus return and desktop resize cleanup.
- Initial hero composition, honest portrait placeholder, minimal work/about/contact anchor sections and footer. These are a shell for Phase 2, not the completed section designs.
- Editable verified personal details and exact supplied social URLs.
- Persistent instructions, original brief, phase gates, asset map and development documentation.
- Desktop/mobile production-browser checks for rendering, overflow, keyboard navigation, menu state and reduced motion.

## Validation

- `npm ci --no-fund --no-audit`: passed, 436 packages installed from the lockfile.
- `npm run lint`: passed with zero warnings.
- `npm run typecheck`: passed.
- `npm run build`: passed; homepage and not-found route prerendered.
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:e2e`: all 6 tests passed (desktop and mobile).
- `npm run dev` and an internal HTTP request: passed; expected hero, preview notice and navigation rendered. Desktop (1440px) and mobile (390px) screenshots were inspected.
- Development hot reload: verified the HMR websocket connects after explicitly allowing only the loopback hostname 127.0.0.1 in allowedDevOrigins. Generated Next.js types are ignored and regenerated by the typecheck script.
- Initial browser run was interrupted by overlapping clean-install work, not an application failure. Full suite was rerun successfully after installation completed.
- Browser download to the default home cache was unavailable; the preinstalled Chromium works and is documented. Local `.npm-cache/` avoids the same restricted-home issue for npm.

## Incomplete / remaining phases

2. Complete homepage structure implemented; see Phase 2 details below.
3. Core interactions implemented; see Phase 3 details below.
4. Primary expertise sculpture and lifecycle/fallback behavior implemented and validated.
5. Four project case-study pages implemented with honest editable details, image galleries, next-project navigation and per-page metadata.
6. Full layout/accessibility/content/3D/link QA, public-origin SEO and deployment documentation.

## Phase 1 typography refinement

User requested stronger programming typography: the whole hero headline now uses consistent Doto dot-matrix letters; serif/italic mixing was removed. Geist Mono supports body text, headings, navigation and footer. Small supporting labels were enlarged. Header typography was refined, social links moved to a labeled footer navigation, and the footer now has a distinct copyright/back-to-top row. This remains Phase 1; no merge or pull was performed.

Revision validation: lint, TypeScript, production build and all 6 browser tests passed. Visual checks covered 1440px, 390px and 320px widths with no horizontal overflow and confirmed the loaded Doto hero font. The portrait annotation moves below the image on mobile for readability.

## Missing content

Hero/about portraits, all project screenshots and personal photographs, résumé, email, confirmed technology learning statuses, milestone dates and detailed project roles/features/results/links. Use honest labeled placeholders. No fake screenshots, dates, email or proficiency claims. Exact reserved paths are in docs/ASSETS.md.

## Phase 2 implementation

- Completed all nine homepage sections, preserving the Doto headline and readable Geist Mono typography.
- Featured Paddock Labs spread and three additional editorial project layouts, with honest descriptions and screenshot placeholders.
- About story and structured personal-information window; separate editable content for projects, technologies, education and interests.
- Authentic Devicon logos hosted locally, grouped by category. No proficiency claims were inferred; statuses remain null. License and attribution retained.
- Education timeline includes only the three supplied milestones and no invented years.
- Playground has functional text/weight controls and a keyboard-focusable geometric hover/focus experiment; these lightweight starting points will be refined in Phase 3.
- Personal-interest gallery with captions and photo placeholders, plus a working LinkedIn contact CTA, clearly unavailable email/résumé and footer social links.
- Reusable SectionHeading, ProjectCard, MacWindow and MediaFrame components. Supplied image paths render actual media when configured; no fabricated photographs or screenshots.

## Phase 2 validation

- npm run lint: passed with zero warnings.
- npm run typecheck: passed after correcting an HTMLImageElement type annotation in the new browser test.
- npm run build: passed; homepage and not-found route prerendered.
- Production Playwright suite: all 8 desktop/mobile tests passed, covering navigation, reduced motion, section/project/milestone/gallery presence, working typography input/weight controls and loaded technology images.
- Additional layout checks: 1440, 768, 390 and 320px widths fit without horizontal overflow. Desktop work/about/expertise/playground and mobile work screenshots were inspected.
- Media remains intentionally absent; real photo rendering is wired but actual supplied-photo behavior cannot yet be validated. WebGL and case-study pages are not implemented in this phase.

## Branch dependency and next handoff

The requested glass refinements are now implemented in Phase 3, including appropriate Phase 1/2 component updates. Typography, contrast, responsive behavior and opaque fallbacks are preserved.

Remote main was still the initial README when the user explicitly requested Phase 2. This branch transparently depends on Phase 1 commit f3a79ad; no merge or pull was performed. Sanupa should merge Phase 1 before Phase 2. Phase 2 was handed off; the user subsequently requested Phase 3 as a separate checkpoint.

Reusable cloud install_script and start_skill were previously saved as a draft. They remain applicable: npm ci, npm run dev, build/type/lint checks and production Playwright tests. Saving these does not publish the environment.

## Phase 3 implementation

- Interactive technology categories and selectable logo buttons; macOS-style detail panel shows description, usage, honest learning-status placeholders and related project links. No new proficiency claims.
- Keyboard/tap-expandable education milestones with selected, hover and focus states. No fabricated years.
- Project preview buttons expand honest notes; zoom, arrow microinteractions and cursor-follow labels are fine-pointer enhancements. Full case studies remain Phase 5.
- Reusable Motion reveal wrapper; server content is initially visible. Reduced motion disables animated movement.
- Native dialog gallery for supplied photos only: focus containment, Escape/backdrop/close-button dismissal and return to opener. Current missing photos remain noninteractive placeholders.
- Header active-section tracking, refined navigation underline, and restrained glass surfaces on shared Phase 1/2 components. Opaque and reduced-transparency fallbacks preserve readability; footer socials and Doto/Geist Mono remain intact.
- Browser coverage for selection/filter resets, keyboard/touch expansion, reduced-motion availability, opaque fallback and gallery behavior using test-only artwork.

Initial Phase 3 validation passed lint, TypeScript, the production build and all 16 browser tests. Mobile selection now brings the detail panel into view and offers focus return to the selected technology. Visual layout checks fit 320, 390, 768 and 1440px. A compiled-CSS prefixing issue that dropped the standard blur declaration was found and corrected; a computed-blur assertion now covers it. Final validation after this correction passed lint, TypeScript, the production build and all 16 desktop/mobile browser tests, including the computed blur and opaque-fallback assertions. Main still held the initial README at branch creation; the user's request authorized continuing transparently from Phase 2 (`8c408c3`). No merge or pull was performed. Hand over Phase 3 and stop before Phase 4.

## Phase 4 implementation

- Primary expertise sculpture uses layered palette-colored torus geometry and a rounded core, R3F and Drei controls. It is isolated from all technology-selection controls.
- Lazy client scene mounts near the viewport after a WebGL2 capability check. A stable SVG fallback is visible during SSR, reduced motion and loading, and after capability errors, context loss, scene errors or a 12-second loading timeout.
- User rotation, keyboard buttons, reset, opt-in animation and static/interactive mode toggle. Demand rendering; optional animation stops offscreen and on document visibility change. Mobile DPR 1, desktop DPR capped at 1.5; no pan, zoom, shadows, textures, external environment maps or postprocessing.
- Touch scrolling remains available. Existing glass styles, Doto headline and expertise panel remain intact. The optional second Playground scene was not added; the existing functional experiments are retained.
- Tests cover reduced motion, unavailable WebGL and actual software-rendered draw calls, rotation, pause/resume offscreen, static view and context loss. All checks passed.

Main contained Phase 1 at branch creation, but Phases 2 and 3 were not merged. The explicit Phase 4 request authorized continuing transparently from Phase 3 (`6473ce6`); no merge or pull was performed. Stop at Phase 4 handoff, before project case studies in Phase 5.

### Phase 4 validation results

- npm run lint: passed with zero warnings.
- npm run typecheck: passed.
- npm run build: passed; the scene remains a separate client-loaded chunk.
- Production Playwright suite: all 22 tests passed, including desktop/mobile software-rendered 3D and missing-WebGL/reduced-motion branches. Rendered draw calls and stopped/resumed draws were checked, not merely canvas presence.
- Real-time 3D layout checks at 1440, 768, 390 and 320px: no horizontal overflow. Desktop and mobile sculpture screenshots inspected.
- Rendering tests used Chromium's software renderer with the major-performance-caveat rejection disabled only inside the test. Production keeps that rejection and can show the static fallback on unsuitable graphics hardware. Physical-device GPU performance has not been benchmarked.
- Optional second Playground 3D scene deliberately omitted to keep the page lightweight. Existing Playground experiments remain functional. All other Phase 4 scope completed.

## Phase 5 implementation

- Four statically generated `/projects/[slug]` pages include overview, problem, role, main features, stack, approach, challenges, results/progress and galleries.
- Case-study details are editable in case-studies.ts. Known project summaries and problem areas are used; role, shipped features, approach, challenges and results remain null and explicitly labeled until confirmed. No fake statistics or project links.
- Homepage preview links open actual case studies; inline notes remain separate controls. Next-project navigation wraps from NEX Installer back to Paddock Labs.
- Shared footer moved to root layout. Header links from nested routes return to homepage sections. Case-study contents anchors, back-to-work links, accessible main regions and custom 404 recovery are included.
- Gallery supports screenshots as well as personal photos, with correct labels and editable alt text. Current absent images remain noninteractive placeholders. Existing browser gallery fixture covers the screenshot variant without fabricating product assets.
- Individual metadata includes title, description, Open Graph and Twitter fields. No production domain invented; canonical URLs and sitemap remain Phase 6 work.

Phase 5 validation passed:

- npm run lint: zero warnings.
- npm run typecheck: passed.
- npm run build: passed; all four project pages were statically generated.
- Production Playwright suite: all 36 desktop/mobile tests passed, including four case studies, their metadata and next-project links, cross-page navigation, real 404 status, no-JavaScript content and screenshot-dialog fixtures. Existing homepage and 3D tests also passed.
- Additional visual/layout checks: all four case studies fit 1440, 768, 390 and 320px without horizontal overflow. Desktop overview/hero and mobile hero screenshots inspected.
- Real project screenshots, verified external project links and detailed personal contributions remain unavailable. Placeholder paths and editable fields are documented; no final content completeness or deployment claim is made.

 Main still included Phase 1 only, so this explicitly requested phase depends on Phase 4 (`9252149`). No merge or pull was performed; stop before Phase 6.

## Post-Phase-5 interface refinement

User requested tighter spacing, stronger header/footer scale, full-name branding with a rounded two-eye mark, uppercase Doto hero, complete rounded-state navigation, a more spatial technology presentation and a functional contact form.

Implemented on feat/interface-refinements, based on Phase 5 (5723348):

- Full-name header/footer identity, enlarged supporting layout, all eight navigation destinations and rounded active states.
- Reduced section/hero/project gaps; uppercase hero; existing glass palette preserved.
- Genuine technology icons arranged in a floating CSS 3D constellation; category filters/details remain keyboard-accessible. Stable hit areas and still icons for reduced motion/coarse pointers. Added verified portfolio frameworks/libraries.
- Validated name/email/topic/message form, prepared-message copy mode, and a server-side provisional Resend adapter with loading/error/success behavior. Errors preserve entered text. No false delivery success.
- Service credentials and recipient/sender are absent in both environment configuration and process variables. Asked the user for a public receiving email and service preference. Real sending remains blocked by this configuration; no real test emails were sent. Current UI clearly prepares unsent messages.

Validation completed: lint, TypeScript and the production build passed. All 50 Playwright-run automated checks passed, including browser workflows, contact-handler provider mocks, delivery failures, preparation/copy, complete navigation, all case studies and 3D fallbacks. Initial moving-hit-area and mobile-active-state defects were corrected; a tablet navigation overflow was also fixed. Additional checks fit 320, 390, 768, 1024 and 1440px, including nested-page header checks, and desktop/mobile screenshots were inspected. Real delivery remains unconfigured and untested; this is the only outstanding contact integration prerequisite. Phase 6 has not been started; no merges or pulls were performed.

## Navbar spacing correction

Grouped desktop navigation links at the start of the row instead of distributing them across its full width. Existing responsive link padding, small gaps, rounded active states and mobile menu are preserved.

Validation: npm run lint, npm run typecheck and npm run build passed. Six existing desktop/mobile rendering and navigation Playwright checks passed using installed Chrome via PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH. Initial validation found a missing esbuild dependency; npm ci restored the locked dependencies. The first browser attempt could not launch because bundled Chromium was absent; the Chrome rerun passed. No merge, pull or deployment performed.

## Animation refinement after Phase 5

User requested broader animation and particular attention to smooth, freely drifting Expertise icons without shared orbits. Implemented on the existing feat/interface-refinements branch; this does not begin Phase 6.

- Independent multi-axis icon/label drift with varied frequencies/phases, subtle rotation/depth and damped pointer response. Removed synchronized vertical bob/group tilt and heavy individual tile surfaces. Button targets stay stationary and selection works while drifting.
- Pause/Resume preserves motion time and position. requestAnimationFrame work stops offscreen and when the document is hidden; reduced-motion and coarse-pointer views stay still. Motion preference changes are handled live. The separate WebGL sculpture keeps all existing opt-in/fallback behavior.
- Staggered uppercase Doto hero, once-only editorial/gallery/case-study reveals, sliding navigation highlight, mobile-menu entrances, smooth milestone expansion and small project/contact/footer feedback.
- Playground shapes respond to pointer movement, tap/Enter, arrow keys, Escape and a reset button. No new dependency or fabricated content/assets.

Validation: npm run lint, npm run typecheck and npm run build passed. The full npm run test:e2e suite passed all 58 checks in installed Chrome, including desktop/mobile animation checks and actual software-rendered sculpture draw calls. PLAYWRIGHT_PORT=3100 ensured the fresh production server was tested without stopping the existing server on 3000. Layout checks fit 320, 390, 768, 1024 and 1440px; desktop and 390px screenshots were inspected. An initial 57/58 run exposed a scrolling-sensitive geometry assertion (0.2px viewport movement); measuring button geometry relative to its field corrected the test, and focused plus full reruns passed.

## Phase 6 — Quality Assurance

Preserved the complete homepage and all four case studies from merged main. Added automated axe accessibility audits, five-width cross-page layout/fragment/link checks, configured/unconfigured/preview SEO checks and contact regression tests. Fixed low-contrast definition labels, invalid generic-element ARIA labels, unreadable hover risks, stale contact drafts and unexpected-success response handling. Sending locks editable inputs. Added a user-operated floating-icon pause control.

Added explicit SITE_URL-based canonical/Open Graph URLs, robots and sitemap, with noindex/no sitemap entries before domain configuration and on Vercel previews. Configured production output was exercised using a temporary example origin in local tests only. No public origin or personal data was invented. Deployment/activation instructions and measured QA limitations are in docs/DEPLOYMENT.md and docs/QA.md.

Remaining content/integrations: actual photos/screenshots, résumé, confirmed public email/domain, project links/contributions/results/dates, learning statuses and real provider delivery configuration. Real-device/Safari/Firefox/assistive-technology and physical-GPU checks are not claimed. No real email, merge, pull or deployment performed.

Phase 6 final validation: lint, standalone type checking, production build and whitespace checks passed. Final production Playwright run: **74 passed, 0 failed, 0 skipped** across desktop/mobile, including the new accessibility/layout/link/contact/SEO regressions and retained 3D/gallery/case-study suite. A separate local configured-origin production build verified all five canonical/Open Graph URLs, indexing metadata, sitemap entries and robots output. The default unset-origin build was then restored. Phase 6 implementation/automated QA is complete for review; outstanding content, live integrations and real-device checks are recorded rather than claimed complete. Sanupa owns the merge/pull and any later deployment.

## Motion and navigation corrective refinement

Branch `fix/motion-and-centered-navigation` starts from merged main `6a68728`, including Phase 6. Investigation found the hero was revealed as a block, section bodies were often static, several panels/dialogs lacked entrances and every logo shared a vertical-only motion. Blanket hover/focus and coarse-pointer rules also suppressed logo movement. Navigation spread its links with full-width space-between.

Implemented word-staggered hero and portrait entrances, viewport body reveals, independent logo drift and explicit pause retention, a compact centered navigation group with equal padding and a moving rounded marker, project frame/border/arrow cues, button/social SVG movement, expertise content transition, animated timeline expansion, staggered mobile links, real-gallery dialog/photo entrances, contact focus/status motion and pointer/tap/keyboard Playground rearrangement. Existing opt-in 3D animation and visibility/reduced-motion controls are preserved. All content, case studies and SEO/contact integrations remain intact. Full effects and access/performance contracts are documented in docs/MOTION.md.

A word-wrap regression discovered during visual inspection was corrected before final validation. The early browser run used the pre-fix build and was stopped; its partial results are not counted as a passing suite. Missing personal media and live email/domain configuration remain the previously documented prerequisites; no merge, pull, deployment or real email is performed.

Final motion validation: `npm run lint`, `npm run typecheck`, `npm run build` and `git diff --check` passed. The final production Playwright run completed with **82 passed, 0 failed, 0 skipped**, covering motion timing/directions/pause, nav geometry/indicator, panel/timeline/Playground interactions, gallery entrances, reduced motion, all retained accessibility/layout/SEO/contact/case-study checks and actual 3D draw/pause/fallback behavior. Screenshots of 1440px desktop, 768px tablet and 390px mobile menu were inspected. No horizontal overflow at 320, 390, 768, 1024 or 1440px. Real-image gallery motion is tested using explicitly test-only media because no personal gallery images are supplied. Physical GPU/real-device performance and live email/deployment are not claimed.


## Bubbles, type, themes and sizing

User clarified that logos should roam freely through a specified space like water bubbles, not stay near fixed slots. Replaced fixed oscillation with bounded positions/velocities, edge reflection, gentle separation/steering, sphere-like highlights and individual hover/focus freezing. Categories and selected information stay intact. Explicit pause, offscreen/background suspension, reduced-motion/static/no-JS layouts are retained. A data attribute preserves the bubble layout across React selection/pause rerenders.

Added stepped word reveals to main section phrases including Contact, a persistent light/dark control on the right of the navbar (explicitly authorized beyond the earlier light-only brief), measured-header sticky offsets, viewport-limited case-study contents and smaller titles/sculpture stages. Persistent section/preview borders and content-only case-study reveals address disappearing boundaries. Labels remain readable. New tests cover bounds, theme persistence/dark accessibility, type activation and NEX Installer sidebar clearance; earlier fixed-slot animation tests were updated to the new roaming/pause behavior.

All previous content, case studies, SEO and contact workflows are preserved. Real media and live deployment/domain/email prerequisites remain as documented. No merge, pull, deployment or real email is performed.

Validation: lint, standalone type checking, production build and whitespace checks passed. Full production regression: **88 passed, 0 failed, 0 skipped**. After the localized randomized-start placement change, rebuilt and reran bubble/theme/motion checks: **14 passed**. After the final noninteractive anchor focus-style correction, rebuilt and reran foundation/navigation/bubble/theme checks: **14 passed**. These affected reruns also verify dark-mode accessibility/persistence and measured sidebar clearance. A resume assertion was corrected to bring the field back onscreen, respecting intentional offscreen suspension. Inspected light bubble-field, dark case-study and 320px dark-mobile visuals; responsive regression checks remain green. No physical-device/GPU or live integration/deployment claim is made.

## Caret typing, dark default, social logos and retro computer

Branch `feat/caret-retro-computer-contact` starts from merged main `325c4bc`. Headings now reserve their final layout and type continuously by character with one advancing caret, rather than animate separate words. Dark is the default; saved explicit light preferences still win. Footer social links and the Contact LinkedIn action include platform logos with accessible text.

Expertise now uses the user-supplied Sketchfab Retro computer by Urpo, with attribution, explicit load/close controls, a direct model link and no automatic third-party request. A reduced-motion preference change unloads the viewer. The provider controls rendering; live model/license verification was blocked by the environment's outbound policy. Embed tests mock the provider and verify URL, credit, activation and unloading; they do not claim live 3D performance. The previous local sculpture is no longer mounted and its old GPU-specific tests were replaced by tests of the new integration.

User corrected the address to sanupar07@gmail.com. It is now the public Contact email and prepared-draft mailto target; .env.example suggests it as CONTACT_TO_EMAIL. No real email is sent. Direct website delivery still needs secure Resend configuration, while the email-app handoff works without API keys. docs/EMAIL-SETUP.md explains domain verification, secure variables, the free-tier caveat, free mailto and hosted-form alternatives. Current provider quotas/pricing could not be independently retrieved under the network policy.

Validation: lint, standalone type checking, production build and whitespace checks passed. Full final regression: **88 passed, 0 failed, 0 skipped**. A final SVG knockout adjustment makes the LinkedIn logo work on both primary buttons and page surfaces; after rebuilding, all **4 affected caret/social/contact checks passed** again. The caret test scrubs the real character and pseudo-element animations and verifies exactly one visible advancing caret. Sketchfab requests are mocked in embed checks; live model rendering is not verified. No real email, deployment, merge or pull occurred.


## Local computer and About paragraph loop

Replaced the Sketchfab iframe with original procedural CRT desktop/keyboard/mouse geometry, reusing the local lazy Three.js lifecycle. It appears without a load action and auto-rotates while visible/foreground. Pause, drag/rotation, reset, static mode, context-loss handling, reduced motion and static computer SVG fallback are retained. No external model requests/downloads or iframe remain. It is a reference-inspired interpretation, not an exact reproduction of Urpo's mesh.

Added 12 editable paragraphs drawn only from supplied identity/education/interests. About types each with the existing caret, holds five seconds after typing, fades for 450ms and advances/wraps. Pause and manual previous/next support reading; offscreen/background suspend remaining timers. Reduced motion remains still and manually navigable. Reserved height avoids paragraph-length jumps. The changing text does not announce constantly to screen readers. Existing email, theme, bubble field and case studies are preserved.

Validation: lint, standalone type checking, production build and whitespace checks passed. Final full production Playwright suite: **96 passed, 0 failed, 0 skipped**, including deterministic About timing/manual/reduced-motion tests, actual local computer draw calls/rotation/offscreen pause/context-loss recovery, and retained accessibility/route/layout/contact/theme/bubble regressions. A rendered local-computer screenshot was inspected; the runtime page contained zero iframes. The early timing test had real-time setup drift; freezing its clock and resetting the paragraph removed that test flakiness before the final passing run. No physical GPU/device performance or exact-reference reproduction is claimed. No merge, pull, deployment or real email occurred.

## Typing speed and footer social refinement

User requested faster typing and smaller/repositioned footer social links. Shared caret text now completes in approximately 1.5 seconds regardless of text length; About uses the same duration and retains its five-second hold and fade. Footer social labels are 14px, logos 16px and arrows 14px, with tighter spacing and bottom alignment beside the brand/tagline on desktop; mobile stays left aligned. Touch targets remain 44px. Validation: production build, lint, whitespace checks and all 8 affected About/caret/social/contact browser checks passed across desktop/mobile. This update continues the active local-computer/About branch because its merge has not yet appeared on remote main.

## Crimson workspace universe and portrait

Branch `feat/crimson-work-universe` starts from merged main `bfa6ca8` (includes the local computer/About loop and faster typing). The user's new direction supersedes the earlier mono-only supporting typography: locally bundled Geist now carries body/interface copy; Doto remains the display face. Navigation is smaller, with a single row on wider screens, a compact two-row tablet layout and the existing mobile disclosure. Removed the developer/creative navbar tagline. Buttons and selected accents use the supplied #A60321. Case-study typography, spacing, controls and overview media are scaled down.

The homepage Work section now presents a space-themed doorway instead of screenshot cards. `/work` is a dedicated viewport-sized scene with projected project endpoints, quiet star/debris motion, varied timed satellite crossings and small star-dissolve effects. Wheel, swipe, keyboard, range and previous/next controls navigate depth; the index offers direct travel or direct case-study links. Names and compact technology labels keep the scene sparse. Case studies remain intact, and their return links select the corresponding universe destination. Related technology links now reach the real case studies rather than removed homepage card anchors. The main page retains normal scrolling.

The renderer uses local Canvas 2D and semantic HTML links, bounded DPR, a 30fps ambient budget, pause/reduced-motion behavior and hidden-tab suspension. The semantic fallback remains usable without JavaScript or Canvas. Short/narrow screens keep controls and labels within the viewport. No new external model or scene dependencies were added.

A cropped halftone/crimson interpretation of the supplied real outdoor portrait is bundled and selected for the hero; other missing media remains labeled. The shared sound provider synthesizes short low-volume hover/activation tones after enabling sound and browser user activation. The speaker control remembers mute and is available inside the workspace. No audio downloads are needed.

Updated the retired card/notes assertions to cover the doorway and retained journey behavior. New browser coverage exercises universe travel, keyboard/range/swipe inputs, project/index navigation, return position, pause/reduced motion, no-JavaScript case-study access and actual audio-oscillator creation/muting. The existing About timing test now skips the long idle period then runs timers normally, preserving its pause assertion while avoiding 30 seconds of unrelated nearby WebGL frames. Updated the old navbar-radius assertion to verify the requested compact height and removed tagline instead.

Validation: `npm run lint`, `npm run typecheck`, production build and whitespace checks passed. The full production Chromium desktop/mobile suite completed with **108 passed, 0 failed, 0 skipped**. After the final localized intro-fade cleanup, rebuilt and reran all workspace tests plus workspace axe and responsive route/link checks: **14 passed, 0 failed, 0 skipped**. Separate light-mode axe checks on the homepage and Paddock Labs reported zero violations. Desktop/mobile homepage, portrait, portal, case-study and universe screenshots were inspected, including 320px and landscape layouts. No merge, pull, deployment or real email occurred; physical-device/GPU and live-delivery limits remain as documented.

## Continuous cinematic experience

`feat/cinematic-portfolio` is based on the delivered crimson branch `4f0dddc`. The new request explicitly replaces the separate-page Work doorway with a continuous homepage journey. Completed: transparent portrait, ten independently orbiting local AI logos, floating adaptive glass navigation, full-viewport native-scroll entrance, same-scene camera dolly on Enter, four distinct actual Three.js project objects, reversible forward camera travel, atmospheric exit into About, and preserved case studies/remaining sections. `/work` remains a redirect for older URLs; return links go directly to the corresponding homepage destination. No main merge/pull or deployment was performed.

Root causes addressed: the prior canvas renderer capped object scale, clamped screen coordinates and hid nodes at arbitrary front-of-camera distances, causing stuck/sideways motion and abrupt disappearance. It also used a separate wheel target/body lock and remounted the scene through page navigation. Replaced that implementation with one native scroll progress controller and a real perspective camera; object geometry stays in world space and is clipped only by the camera/frustum. HTML descriptions fade by camera distance and invisible controls are inert. Enter/exit use the same mounted scene. Rotation/ambient animation uses delta time and stops offscreen, when paused, or in background tabs. The decorative canvas explicitly passes native pointer/touch scrolling through to the document. The floating navbar's extra top gap is included in case-study offsets. Local SVG namespaces were corrected for reliable logo loading. A mobile test now waits for the Enter scroll to settle before asserting unrelated seek positions.

No new runtime dependencies were introduced: existing Next.js, Motion, Three.js and React Three Fiber are sufficient. The imported SVG asset collection is MIT-licensed and locally bundled with credits. The 158 KiB transparent portrait is derived from the existing supplied-photo halftone treatment. Architecture and fallback behavior are documented in docs/CINEMATIC.md. Physical-device/Safari/GPU performance and measured 60 FPS remain unverified; software-renderer tests are not physical-device evidence.

Validation: lint, standalone type checking, production build and whitespace checks passed. Full desktop/mobile production regression: **104 passed, 0 failed, 0 skipped**. After final keyboard/return-position/input cleanup, rebuilt and reran the affected journey, homepage axe and responsive route checks: **12 passed**. Two additional native-input regressions passed on desktop/mobile after the last build. Direct Chromium mobile input testing verified a real touch swipe, rapid forward/reverse seeking, About exit/re-entry and context-loss fallback, with no page errors. Desktop Hero/entrance/project/exit and mobile Hero/project screenshots were inspected. An intermediate mobile test race was corrected by waiting for native Enter scrolling to settle before seeking; the final affected run had no failures or retries. All project destinations and the existing site functionality remain available in reduced-motion/no-JS/missing-WebGL modes.

## Website-first project pages and Paddock proposal

Branch `feat/project-site-showcase` depends on cinematic commit `6b17835`. All project routes now share an opening reserved for the authentic website hero, followed by a centered Visit action and URL, then project information. Portfolio navigation and the previous portfolio-styled title/overview media are removed from the opening. Paddock Labs uses the user-supplied https://www.paddocklab.lk destination; other URLs remain missing rather than invented.

Paddock content now summarizes the supplied 22 October 2026 SDGP supervisor proposal: motivation, intended users, single ESP32-S3/GNSS/IMU/microSD baseline, approval-dependent pedal sensing, Python/C/C++/React proposed stack, coaching methodology, pilot/evaluation targets, constraints and budget. Proposed capabilities and targets remain labeled as such. Sanupa's individual role is unspecified. The PDF's supervisor/procurement instructions were treated as document content, not tasks to execute; supplier appendices/contact details are not republished. See docs/PADDOCK-PROPOSAL.md for source mapping.

**Outstanding asset blocker:** the screenshot is visible inline in chat but has no downloadable image reference/local file. HTTPS capture of www.paddocklab.lk is denied by the environment's enforced restricted allowlist (proxy CONNECT 403). The authentic hero image is therefore not integrated; the template explicitly marks the image pending. Do not describe this part as complete or replace it with generated artwork/an unverified embedded iframe. A downloadable PNG/JPG attachment is needed to finish. Other project hero captures and URLs are also still required.

Validation: lint, type checking, production build and whitespace checks passed. Final affected desktop/mobile run completed with **40 passed, 0 failed, 0 skipped**, covering case-study routes, return navigation, proposal provenance/Visit-link behavior, no-JavaScript content, theme persistence, sidebar offsets, accessibility scans and five-width layouts. Earlier test expectations for the old navbar/placeholder wording were updated to the new contract. Actual hero-image integration and live-site rendering remain unverified/pending as stated above.

### Case-study visual refinement

Continues `feat/project-site-showcase` after the user requested stronger padding, typography and crimson visualizations. Added a consistent editorial reading width/section rhythm, stronger headings, crimson landmarks and sidebar/technology-tag accents, refined Visit actions and a three-stage proposal architecture diagram (capture → analysis → coaching). The repeated inline screenshot still has no downloadable image reference in the workspace; actual hero integration remains blocked pending the original PNG/JPG file. No replacement screenshot was generated.

Visual refinement validation: lint, types, build and whitespace checks passed; 34 case-study/quality browser checks passed, followed by 4 passing Paddock accessibility/responsive checks after adding the diagram. The rendered desktop information section was visually inspected. The authentic hero screenshot remains unintegrated pending an accessible image file.

## Supplied hero images and EatWhat README content

`feat/project-content-images` starts from verified merged main `d2437b2`. Paddock's authentic `paddock-hero.png` is now selected. After the user added EatWhat's image, fetched `879af6f` and copied its `public/images/projects/eat-what.png` blob byte-for-byte without merging/pulling main or changing shared history. The screenshot blocker is resolved for both projects. Their measured dimensions are stored alongside image paths, and the shared Next Image component reserves the correct aspect ratio and displays the full capture on narrow screens. No generated/recreated screenshot is used.

Both Visit URLs are connected: Paddock Labs to https://www.paddocklab.lk and EatWhat to the user-confirmed https://eat-what-orcin.vercel.app/. EatWhat now has README-sourced overview, documented feature/stack labels, private/unanimous voting flow, transactional PostgreSQL/serverless architecture, technical challenges and release/catalogue limitations, with its supplied GitHub repository link. The content source is not treated as instructions to run database migrations, configure secrets or deploy EatWhat. Individual role and live deployment verification remain unspecified. Paddock's proposal-based content stays explicitly proposed rather than measured. A data-driven flow model prevents its logger diagram and proposed labels from leaking into other projects.

Validation: lint, type check and production build passed. Affected Chromium desktop/mobile suite: **44 passed, 0 failed, 0 skipped**, including image loading/aspect ratios, Visit destinations, source-specific labels/content, no-JS case-study access, return navigation, axe scans, five-width layouts and theme/sidebar checks. Desktop captures for both project openings and mobile EatWhat were inspected. Final copy edits were rebuilt. These checks validate portfolio content/rendering, not the external applications' functionality or deployment.

## Minimal Home, terminal navigation and separate section pages

`feat/terminal-page-structure` starts from verified merged main `97807e4`. The user's latest direction supersedes the previous single-page Hero/Work coupling: Home now shows only the existing name and short introduction over a fading dot pattern. Each navbar section has a real route: /work, /about, /expertise, /journey, /playground, /beyond and /contact. The actual cutout/AI orbits move to About, alongside the existing About loop/profile content. Other section components, both actual project captures, sourced case studies and contact behavior are preserved.

Removed the face/pet mark from shared branding. Added deterministic `cd ..` back links with destinations and accessible names, `cd ~` Home links, route/file-style labels, path-derived active navbar states, and plain no-JavaScript route navigation. Case studies return to the selected Work destination; the end of Work offers an explicit About link. Known legacy homepage section hashes redirect to their new pages in JavaScript, preserving query strings. Section metadata and the configured-origin sitemap include the new routes. There is no Work/photo/3D scene mounted on Home and its footer is hidden for the requested minimal composition.

Tests were migrated to each component's owning route rather than removing interaction coverage. Expanded axe/route/layout checks to all twelve public pages and added minimal-Home, real route navigation, parent-link, old-link and JavaScript-disabled phone checks. Initial failures were old one-page assumptions (a motion assertion evaluated a departed page, the computer test scrolled to the removed Contact section, and a global Home-link selector matched header/footer). Those checks now exercise the correct routes/offscreen target and scoped navigation. See docs/PAGE-STRUCTURE.md.

Validation: lint, standalone type checking, production build and whitespace checks passed. The full desktop/mobile production run finished with 126 passing checks and two strict-selector failures in the Work camera test: the newly added About exit link shared the existing control's label prefix. After making that selector exact, both affected camera tests passed in a focused rerun; all 128 checks have passed across these runs. Axe scanned all twelve routes, and supplemental light-theme Home/About scans had zero violations. Desktop Home/About and phone Home screenshots were inspected. Physical-device performance and live email delivery remain outside this verification. No merge or deployment was performed.

## Compact floating menu refinement

User-requested follow-up on `feat/terminal-page-structure` (main still at 97807e4). Replaced the wide header with a compact bottom pill and expandable menu, keeping every route, current-page state, sound/theme controls, Escape/outside dismissal and no-JavaScript navigation. Added pathname-keyed whole-page content fade, reduced-motion fallback, layered translucent menu texture and lighter Home introduction typography. Kept the existing introduction wording because the requested replacement was identical. Existing project-opening behavior and `cd ..` links remain.

Validation: lint, standalone types, final production build and whitespace checks passed. Initial full 128-check regression had 124 passes, three retry passes and one outdated theme-test failure (it queried a preference inside the closed menu after reload). The theme test now opens Menu after reload. Two retry errors came from overlapping Playwright artifact folders during a supplemental run; subsequent runs were isolated. Mobile Work travel revealed possible dock/control overlap, fixed by reserving 110px plus safe-area spacing above the dock. The final rebuilt affected desktop/mobile run completed all 68 checks successfully: 67 passed directly, one existing About animation timing check passed on retry. This includes all twelve route axe scans, five-width layouts, theme/menu/no-JS/fade behavior and Work camera travel. Supplemental expanded-menu scans in dark desktop and light mobile had zero violations. Desktop and phone screenshots were inspected. No merge/deployment or real email was performed.

## Editorial About and planetary Work

Implemented the user's next visual revision on `feat/planetary-about-experience`, based on merged main 2f8427f. Home note uses Doto; dock shortcut always goes Home; removed terminal command labels. About now has an editorial introduction, actual portrait at right, generated signature redesign based on the supplied reference, and a local interactive origami bird with fly-in/perch/fly-away loop. Removed the former About paragraph loop from runtime and its now-obsolete timing tests, replacing them with editorial layout/signature/reduced-motion checks. Orbit logos retain automatic motion and reduced-motion support without pause UI.

Work uses Jupiter/Saturn/Neptune/Mars-inspired local textured spheres, alternating positions and increased depth spacing, with meteor fragments, crater/shadow/light details and retained ambient satellite/star effects. Removed initial entry rings, selected-work counters and manual universe pause. Selecting a project triggers a camera approach before navigating to the preserved project page; fallback/modified links still behave normally. Added a local outlined black pointer cursor for fine pointers. Planet maps are stylized procedural materials, not astronomical imagery. Existing content, live Visit URLs and project-source provenance remain.

Validation: lint, standalone types and production builds passed. Initial full regression completed 121 passes with nine failures from duplicate Work-return labels, the bird's missing image role, a 320px orbit overflow and the mobile orbit test observing a portrait below the viewport. Corrected these; the rebuilt affected desktop/mobile suite returned **70 passed, zero failed/skipped**, including all twelve route axe audits, five-width layouts, bird draw calls/reduced-motion teardown, case-study navigation, images and zoom transitions. Direct mesh interaction then exposed the previous renderer's disabled pointer events and enlarged invisible link area; removed that obstruction and strengthened the test to click an uncovered sphere surface. The rebuilt Work suite returned **12 passed, zero failed/skipped**, covering actual planet surface selection on desktop and mobile, camera travel, native wheel/touch, reduced-motion/no-JS/WebGL fallbacks and orbit visibility. Desktop About/Work and 320px About screenshots were inspected; the final narrow layout measured exactly 320px scroll width. Final localized camera-heading and still-planet refinements were rebuilt and checked separately before delivery. Physical-device/Safari performance and live email remain outside this validation. No merge/pull or deployment was performed.

Final delivery build and localized zoom/still-fallback regression: **4 passed, zero failed/skipped**. All authorized changes are on this feature branch; main remains untouched.

## Spacing, compact type and blue Home bird

User-requested follow-up on the existing planetary branch (main still at 2f8427f). Removed visible route-title strips while preserving accessible h1s, reduced heading/body/Home-note sizes, normalized text spacing, shrank the pointer, centered Work entry and removed its numbered controls. Enlarged About's portrait, placed the signature beside the contact link, shortened the copy and added factual framework/tool documentation links. Combined the footer into one copyright/social-logo row without arrows. Replaced the About origami scene with a small local SVG blue bird on Home, with opt-in synthesized hover/focus/click and departure chirps, reduced-motion and visibility safeguards. No real-device listening test is claimed.

Validation: lint, standalone types and production builds passed. Initial desktop/mobile About/quality/Work run completed 48 passing checks and two failures in the new footer test, caused by using a single-element assertion on three social links. Corrected that test selector. The rebuilt focused suite returned **8 passed**, covering About copy/layout/signature, smaller Home typography, reduced-motion bird, absent title strips/number buttons, centered Work entry, compact footer and actual oscillator creation only after sound opt-in. All twelve route axe scans and five-width responsive checks passed in the earlier run, as did planet travel, direct surface selection/zoom, native scrolling and no-JS/WebGL fallbacks. Desktop Home/About screenshots were inspected. Final portrait enlargement was rebuilt and covered by a final layout rerun. No merge, deployment or physical listening test was performed.

The final portrait scale initially exposed a narrow image overflow; constrained the scaled image to its frame. Delivery build and the final desktop/mobile five-width route/layout rerun passed: **2 passed, zero failed/skipped**. The earlier eight focused checks also passed without retries.

## Supplied flock animation and top-gap cleanup

Follow-up on the current unmerged planetary branch. Read the uploaded Compute Birds HTML; adapted its original three-triangle mesh, flapping, flock separation/alignment/cohesion and pointer repulsion to a compact Home flock. Runtime uses Three.js/WebGL with a small bounded CPU flock (16 mobile / 24 desktop), allowing browsers without WebGPU, instead of mounting the supplied 8,192-agent WebGPU demo, inspector and full-window sky. Retains static/reduced-motion/no-WebGL fallback, optional sound and renderer visibility/lifecycle cleanup. Removed leftover top padding from section, About and case-study shells. Expertise redesign is intentionally not implemented: user requested creative design suggestions first.

Validation: lint, standalone types and production build passed; **42 affected desktop/mobile checks passed** with no failures/skips, including all route axe/layout audits, actual flock draw calls and advancing animation, reduced-motion teardown and existing audio opt-in. Inspected Home visually and enlarged the three-triangle geometry for readability. Localized geometry/context-loss refinements were rebuilt and checked with the flock/audio rerun. Expertise was left intact apart from spacing; design options are supplied in the handoff. No merge/deployment was performed.

Final localized flock/audio rerun: **4 passed, zero failed/skipped**. Final build and lint pass.

## Name habitat, portrait crown and concept previews

Authorized follow-up on current planetary branch. Enlarged the flock and added an elliptical name habitat; introduced seven-second English hold followed by typing/reveal, five-second hold and 450ms fade across seven scripts. Local subset fonts preserve Arabic/Indic shaping; transliterations remain editable owner-review drafts. Accessible name remains stable and reduced motion retains the initial identity. Removed portrait scaling/crop and added crown headroom; inspected the complete hairline render.

Added `/concepts` review gallery with eight rotatable Three.js direction sketches and thirty Playground proposals across six groups, using one selected scene and offscreen/background/reduced-motion controls. Added standalone offline HTML concept board and visual preview captures. These are explicitly schematic proposals, not thirty completed experiments, and existing Expertise/Playground routes remain intact. Initial 18 focused checks passed; final expanded audits caught a test-clock setup drift during navigation, corrected by pausing the clock before page load for deterministic seven-second timing. Validation results follow below.

Final validation: lint, standalone types and production build passed. Expanded route/gallery run completed 50 passes plus a timing retry; its remaining timing assertion was test-clock drift across asynchronous React phase commits. The corrected deterministic test freezes time before navigation and advances typing/holding/fading individually. Final name/gallery desktop/mobile rerun: **10 passed, zero failed/skipped**, including all seven scripts, seven-second initial hold, reduced motion, 320px script widths, portrait headroom, 8/30 catalogue and category counts and concept-route axe scans. Earlier full route axe/layout checks and existing bird/audio checks passed. Final actual Three.js contact-sheet screenshots and the standalone board are in docs/previews. No merge or deployment performed.

## English Home and live starfield

The new branch `feat/home-starfield` starts at GitHub main dc6b7ef. It includes the earlier pure black background changes across dark pages and Work, with saved light mode retained. Home now uses a single English name, a local stardust backdrop and one transparent 2D canvas. Removed the name cycle, bird renderer, fallback bird and chirps. No planets appear on Home. After 3–6 seconds a visible star bursts, followed by randomized intervals of 7–15 seconds. The burst and decaying 360 ms shake share a clock. The dock stays steady. The top-right button pauses the starfield, hidden tabs suspend it and reduced motion gives a static sky.

Separate fixes address compile and lint errors on the starting branch, including mismatched Journey and Playground tags, missing Expertise pause state and unused imports. Restored the accessible control group in Expertise after the automated audit identified a missing role.

Inspected desktop and phone Chromium renders. Checked randomized timing, visible star origins, camera offsets and visibility cleanup with a simulated frame clock. Lint, standalone typecheck, production build and whitespace checks passed. Browser checks used Chromium desktop and mobile emulation.

Of 66 targeted Playwright checks, 62 passed on the first complete run. All four affected Expertise audits passed on the rebuilt site after the group role fix. No merge or production deployment performed.
