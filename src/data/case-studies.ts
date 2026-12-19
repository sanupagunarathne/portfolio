export type CaseStudy = {
  source?: string;
  sourceKind?: "proposal" | "readme" | "spec";
  flow?: { label: string; title: string; description: string }[];
  problem: string;
  role: string | null;
  features: string[] | null;
  approach: string | null;
  challenges: string[] | null;
  progress: string | null;
  gallery: { id: string; title: string; caption: string; image: string | null; aspect: string; alt: string }[];
};

// Null means unverified, not unfinished or unsuccessful. Replace only with supplied facts.
const pending = { role: null, features: null, approach: null, challenges: null, progress: null };
function gallery(slug: string, title: string): CaseStudy["gallery"] {
  return [1, 2].map(index => ({
    id: `${slug}-${index}`, title: `${title} — ${String(index).padStart(2, "0")}`,
    caption: "Project screenshot to be provided.", image: null, aspect: "landscape",
    alt: `${title} project screenshot ${index}; update this description when the image is supplied.`,
  }));
}

export const caseStudies: Record<string, CaseStudy> = {
  "paddock-labs": {
    sourceKind: "proposal",
    flow: [
      {label:"01 / CAPTURE",title:"Kart logger",description:"GNSS + IMU → ESP32-S3 → local microSD"},
      {label:"02 / UNDERSTAND",title:"Session analysis",description:"Wi-Fi / USB transfer → validation → lap and corner comparison"},
      {label:"03 / IMPROVE",title:"Driver coaching",description:"Instructor-reviewed evidence → practice priorities → dashboard"}
    ],
    role: "AI & ML lead on the Paddock Labs SDGP team (role confirmed by Sanupa). In the proposal, machine learning covers the exploratory decision-tree/random-forest coaching comparison, evaluated against the instructor-reviewed rule baseline with whole sessions and drivers held out. Specific contributions within this role are still to be documented.",
    source: "Source: Kart Telemetry and Personalized Driver Coaching — SDGP supervisor proposal, 22 October 2026, prepared by Rusith Weerasiri on behalf of the project team. The proposal describes intended work, not completed field tests. It does not list individual roles; Sanupa's role as AI & ML lead is confirmed by Sanupa.",
    problem: "The proposal records an initial stakeholder discussion suggesting reliance on manual lap-time records in Sri Lankan karting. That finding still needs broader validation. Lap times and averages alone do not explain corner-by-corner losses or driver inputs. The proposed platform investigates accessible telemetry and personalized feedback for beginner drivers, amateur drivers, instructors and track operators.",
    features: [
      "Self-powered, removable GNSS/IMU logger with timestamped microSD records that survive interrupted wireless transfer.",
      "Session import over Wi-Fi or USB, driver/kart association, quality flags and device/session administration.",
      "Valid lap and sector timing, speed profiles, corner entry/minimum/exit speeds and consistency comparisons.",
      "Approval-dependent contactless brake and accelerator pedal-travel sensing, calibrated as travel percentages rather than force or throttle-valve opening.",
      "Instructor-reviewed coaching rules, with at most two practice priorities per session, each linked to measurements, a reference and data-quality evidence.",
      "Exploratory decision-tree/random-forest coaching comparison against the rule baseline, using reviewed real sessions and grouped validation.",
      "Web dashboard for session summaries, lap comparison, corner detail, coaching evidence and progress history. The proposal reports a prepared Figma wireframe."
    ],
    approach: "Use one acquisition clock and local recorder: the ESP32-S3 handles sensing, timestamps, quality monitoring and raw logs; an existing laptop validates sessions, aligns laps, extracts features and generates coaching. Proposed implementation choices are C/C++ firmware, Python processing/ML and API, React, and a relational metadata store. Retain raw data for reproducibility. Build iteratively, gating progress on operator permission, sensor feasibility and logging quality. Compare clean, comparable sessions with instructor references; hold out whole sessions and drivers when evaluating generalization.",
    challenges: [
      "Track access, kart configuration, mounting permission and consenting adult participation remain to be agreed; pedal sensing is conditional on explicit approval.",
      "Verify the quoted GNSS/IMU module identities, actual sampling rates, calibration and vibration filtering. Ordinary GNSS may not resolve small lateral racing-line differences.",
      "AS5600 encoders are rotary-angle candidates, not drop-in changing-gap sensors. Mounting geometry, magnets and repeatability need bench validation.",
      "Validate the complete power/charging arrangement and local recording reliability before assembly and field use.",
      "Separate driver improvement from normal practice effects and avoid overclaiming ML results from a small dataset. Withhold pedal-specific advice if pedals are not measured.",
      "Wearable pods, a dedicated hub, temperature/RPM/steering sensing and track-wide streaming are extensions. The baseline excludes actuation, engine control, wiring splices and guaranteed optimal racing lines."
    ],
    progress: "The proposal reports initial scoping discussions, supplier quotations and a prepared Figma wireframe. It does not establish secured track access or completed field testing. The pilot plan is 5–10 consenting adult drivers, at least two sessions and 6–10 clean laps per driver where feasible. Proposed acceptance targets include at least 99% expected records, mean absolute lap error no more than 0.25 s, speed error no more than 2 km/h, pedal repeatability within 5 percentage points, and at least 80% instructor acceptance across at least 30 reviewed corner cases. These are evaluation targets, not measured results. The calculated baseline budget is LKR 40,044 with a proposed LKR 41,000 ceiling, excluding unquoted track-session fees. Website availability does not verify telemetry or coaching performance.",
    gallery: []
  },
  eatwhat: {
    sourceKind: "readme",
    source: "Source: EatWhat project README. Features and implementation details below are described by that README; they have not been independently verified against the running app. Individual contributions are not specified.",
    role: null,
    flow: [
      {label:"01 / GATHER",title:"Create a table",description:"Set group size and preferences; invite friends by code or link."},
      {label:"02 / DECIDE",title:"Vote privately",description:"Everyone marks ready, then works through the same meal deck."},
      {label:"03 / REVEAL",title:"Find common ground",description:"Reveal a unanimous match after every participant finishes."}
    ],
    problem: "Group dining decisions need to balance different budgets, cuisines and preferences without one participant dominating the choice. EatWhat provides a shared, mobile-first workflow where every participant can vote privately and the group sees an outcome only once everyone has finished.",
    features: [
      "Create a room with participant count, a per-person budget in Sri Lankan rupees, maximum distance, cuisine and an optional vegetarian preference. Join with a six-character code or invite link.",
      "Lobby readiness is explicit: the exact group size must join and everyone must mark ready before the host can start. Invite copying includes a manual fallback.",
      "Private, immutable Yes/Pass votes on the same filtered meal deck, with horizontal swipes and always-available button controls. Responses expose only the participant's own voted meal IDs and others' completion status.",
      "Wait for everyone to finish all meals. A match requires unanimous yes votes; the first matching meal in the common catalogue wins. No-match and no-meals outcomes are explicit.",
      "Host-only restart clears readiness and votes. Reloads restore membership and votes; returning home keeps the seat, while Back to room resumes the saved room.",
      "Room updates poll every 1.5 seconds, pause in hidden tabs and report temporary connection loss. PostgreSQL persists rooms across server instances.",
      "Mobile-first controls, visible keyboard focus, text/icon status cues and a short match reveal that respects reduced motion. Photography is served locally."
    ],
    approach: "The README describes a native Node.js HTTP API with a static HTML/CSS/JavaScript frontend, rather than a framework-based rebuild. Local server.js serves both API and assets; on Vercel, api/index.js exports the handler without opening a listener, and rewrites route only /api/* to it. Rooms are PostgreSQL JSONB records keyed by room codes. Parameterized SQL, SELECT FOR UPDATE and transactions protect concurrent joins, readiness changes and votes; atomic inserts retry code collisions. A reused pg pool is capped at three connections per function instance, with a Neon pooled endpoint recommended. HTTP-only cookies identify participants, with Secure cookies in production. Database initialization is an explicit, idempotent migration, separate from request handling.",
    challenges: [
      "Coordinating readiness, immutable private votes and unanimous results across participants without exposing another person's selections.",
      "Preserving concurrent room mutations across server instances through transactions and row locks, while keeping connection use appropriate for serverless hosting.",
      "Keeping home, room URLs, reload recovery and explicit resume behavior consistent. Clearing participant cookies loses the associated identity; account recovery is not included.",
      "Migrating from SQLite to PostgreSQL without implying old rooms were imported. The README says the migration creates the table but does not copy SQLite room history.",
      "Keeping the illustrative catalogue honest: prices, distances and venues are examples. There is no restaurant API or geolocation; Get directions opens a Maps search for the winning cuisine, not a verified fictional venue.",
      "Live deployment, production abuse controls and real restaurant discovery remain outside the README's verified release evidence."
    ],
    progress: "The README documents the room, lobby, voting, result, reconnect and PostgreSQL implementation, plus API/integration and browser regression scripts. It says local verification used Node 26, while Node 24 verification is configured in CI. Live PostgreSQL, browser workflow, CI and Vercel deployment checks require a suitable environment and remain to be verified before release. The catalogue remains illustrative; real restaurant discovery, geolocation, account recovery and production abuse rate limiting are not included.",
    gallery: []
  },
  "cse-analyzer": {
    sourceKind: "spec",
    source: "Source: the project's README and written specification. Features below are what the specification requires; this portfolio has not audited the running app. The repository is private because it holds personal investment records, none of which are reproduced here. Sanupa's role as sole developer is confirmed by Sanupa.",
    role: "Sole developer (confirmed by Sanupa). The details above describe the specified design rather than an audit of the running app.",
    flow: [
      {label:"01 / FETCH",title:"One local gateway",description:"A Node.js module makes the only requests to the CSE's unofficial API, refreshing last traded prices once a minute while the market is open."},
      {label:"02 / VERIFY",title:"Sourced, validated data",description:"Zod validates every response and JSON file; report figures keep their file, page, period, unit and Group/Company basis."},
      {label:"03 / ANALYSE",title:"Explainable research",description:"Ratios, valuation ranges and investor checklists are calculated from source data, each showing its inputs and reasons."}
    ],
    problem: "Researching listed Sri Lankan companies for the long term means piecing together prices, annual reports, dividend announcements and macro data from many places, and it is easy to mix Group and Company figures or trust a number without knowing where it came from. The analyzer brings that research into one private place with strict data rules: never invent or silently estimate a value, label everything Verified, Estimated, Unavailable or Not applicable, and keep the source of every figure.",
    features: [
      "Companies: every CSE-listed company, with All, Selected and Holdings tabs, card and table views, search, sector filters and sorting.",
      "Company profiles with tabs for overview, business, up to ten years of financials, dividends, valuation, investor analysis, crisis resilience, outlook, management, awards and sources.",
      "Live market data from one whole-market request per minute during trading hours (09:30–14:30, Asia/Colombo), a rate-limited manual refresh, and one saved closing price per trading day, with gaps never filled by estimates.",
      "Dividend intelligence: per-share history, yield, payout and sustainability, a calendar from announcement through XD and payment dates, and gross, withholding tax and net income.",
      "Annual-report processing that checks assets equal liabilities plus equity, that totals add up and that overlapping years agree, before anything is saved.",
      "Valuation with ranges and editable assumptions (historical P/E and P/B, Graham Number, DCF, dividend discount model, margin of safety), skipping methods that do not suit a company, such as ordinary DCF for banks.",
      "Investor analysis against Benjamin Graham's seven defensive tests and the approaches of Warren Buffett and Peter Lynch, plus macro and quantitative views inspired by George Soros and Jim Simons, each criterion marked Pass, Moderate, Not fulfilled, Insufficient data or Not applicable, with reasons.",
      "Read-only portfolio and transaction history using weighted average cost, realized and unrealized results, scrip dividends, splits and rights issues; money is handled without floating-point errors."
    ],
    approach: "A React, TypeScript (strict) and Vite front end with Tailwind CSS, shadcn/ui and Recharts, served alongside one small Node.js + TypeScript server; a single command starts both. All CSE code sits in one server module so it is easy to repair if the unofficial API changes; responses are validated, and on failure the last good data is kept and its age shown. Financial calculations live in a shared module and are derived from stored source data rather than stored themselves. JSON is written to a temporary file and renamed, so a crash cannot corrupt data. Records change only through scripts that validate input, with automated Vitest tests on separate test data.",
    challenges: [
      "The CSE API is unofficial, so every endpoint, field and spelling is treated as something to verify, with gentle retries and no attempt to bypass refusals.",
      "Keeping per-share history comparable across splits and similar events while also preserving the originally reported figures.",
      "Comparing banks and finance companies fairly: they get their own template, and tests such as current ratio or free cash flow are not applied to them.",
      "Never calculating a result from missing or meaningless inputs, such as a P/E for a loss-making company, which is shown as Not applicable."
    ],
    progress: "The app is in active development and runs only on its owner's computer, so there is no public demo. It is built in stages, from the CSE API test and app shell through companies, portfolio, dividends, annual reports, valuation and investor analysis. Stage-by-stage completion has not been audited for this portfolio. It is not affiliated with the Colombo Stock Exchange and is not investment advice.",
    gallery: []
  },
  "fuel-fleet": {
    sourceKind: "readme",
    source: "Source: the public fuel-feet repository's README, requirements, architecture, financial-rules and implementation-checklist documents. Features below are as those documents describe them; this portfolio has not audited the running app. The client's rates and business figures are not reproduced, and the screenshot's figures are blurred. Role confirmed by Sanupa.",
    role: "Sole developer (confirmed by Sanupa). The details above come from the repository's documentation rather than an audit of the running app.",
    flow: [
      {label:"01 / RECORD",title:"Trips, crew and costs",description:"Each completed trip, expense, advance and salary payment is entered against one vehicle and its actual crew."},
      {label:"02 / CALCULATE",title:"Exact money rules",description:"Revenue and crew pay follow the loaded one-way distance with rates effective for the trip's month, stored as integer cents."},
      {label:"03 / REPORT",title:"Month-end clarity",description:"One read service feeds the dashboard and the PDF/XLSX reports, so totals reconcile with stored records."}
    ],
    problem: "A fuel transportation business that carries IOC-owned fuel needs to know what each bowser actually earns: trip-sheet revenue, what each driver and conductor is owed and has been paid, which repairs and highway tolls hit which vehicle, and the month's operating profit. Spreadsheets make historical rates, crew changes and corrections easy to get wrong.",
    features: [
      "Vehicles with registration, status, regular crew and their full trip, expense and financial history; inactive vehicles keep every record.",
      "Employees with driver and conductor roles, effective-dated vehicle assignments, substitutes on the trip form, and pay history that survives crew replacements.",
      "Trip sheets with drafts, confirmation, correction and voiding with history, earnings previews, and protection against duplicate references and retried submissions.",
      "Salaries with partial payments, dated advances, balances carried into the next month and employee statements.",
      "Expenses for maintenance, repairs and highway bills tied to exactly one vehicle, optionally to a trip, with private receipt attachments.",
      "A dashboard for the current Colombo month with revenue, operating profit, crew earnings and vehicle expenses, plus vehicle profitability and charts behind a disclosure.",
      "Reports for vehicle profit, fleet performance, employee earnings and payments, downloadable as PDF or Excel, with an administrator audit trail."
    ],
    approach: "An npm-workspaces monorepo: a React, TypeScript, Vite and Tailwind web app with React Router, TanStack Query and Recharts; an Express API with Drizzle and versioned PostgreSQL migrations; and a shared package of Zod contracts. Supabase provides private sign-in with TOTP multi-factor authentication and private document storage. Money is stored as integer cents with exact arithmetic, trips keep snapshots of the crew and rates actually applied, and financial changes run in transactions with version checks and idempotency keys. Drizzle was chosen after the cloud environment blocked the native Prisma schema engine.",
    challenges: [
      "Applying rate changes from the start of a month while trips entered later still use the rates for the month they were driven.",
      "Keeping historical crew, rates and calculations intact when people leave, substitutes drive, or a confirmed trip is corrected.",
      "Allocating partial payments and advances to the right earnings month and carrying excess advances forward.",
      "Making uploads to private storage and database records converge, even when an upload is retried or fails halfway.",
      "Several financial policies, such as rounding and payment allocation, are recorded as open owner decisions rather than assumed."
    ],
    progress: "The repository's checklist marks foundation, interface, authentication, database, business workflows, dashboard and exports, and hardening as complete or verified in development. Hosted deployment is prepared for review: owner approval, confirmed pricing and policies, provider provisioning and staging validation are still pending, so there is no public site.",
    gallery: []
  },
  "follow-checker": {
    sourceKind: "readme",
    source: "Source: the public instagram-follow-checker repository's README and extension manifest. Features below are as the README describes them; this portfolio has not audited the running app. Role confirmed by Sanupa.",
    role: "Sole developer (confirmed by Sanupa). The details above come from the repository's documentation rather than an audit of the running app.",
    flow: [
      {label:"01 / IMPORT",title:"Your own export",description:"Select the followers and following JSON files from Instagram's export; both lists are detected automatically."},
      {label:"02 / VALIDATE",title:"Strict parsing",description:"Known schemas only, normalized usernames, deduplication and all-or-nothing imports with clear warnings."},
      {label:"03 / COMPARE",title:"Sets, not guesses",description:"Not following back, not followed back and mutuals, with search, sorting and CSV export."}
    ],
    problem: "People want to know who doesn't follow them back, but most tools ask for an Instagram login or upload personal data to someone else's server. This app answers the question from the person's own data export, entirely inside their browser, and is honest that a single export cannot show who unfollowed.",
    features: [
      "One upload area that accepts split followers files, the following file or a single combined file, and detects each list automatically.",
      "A parser that recognizes specific relationship schemas only, rejects unknown records, reports skipped and invalid entries, and never extracts usernames from URLs.",
      "Usernames trimmed, stripped of a leading @, compared case-insensitively and deduplicated within and across files.",
      "Results for Not following me back, I do not follow back and Mutual follows, with search, A–Z sorting, 50-row pages and safe profile links.",
      "CSV export of every matching account with spreadsheet-formula protection.",
      "A fictional demo dataset, a Clear all data action, and no backend, database, storage, login or Instagram API.",
      "A Manifest V3 Chrome and Edge extension that opens the same app in a tab, requests no permissions and blocks network connections through its content security policy."
    ],
    approach: "A React 19 and Vite app with plain CSS. Parsing, comparison, file reading and CSV generation live in pure JavaScript modules separate from React so they can be unit-tested without a browser. A Map deduplicates accounts and Sets make the three comparisons fast. Request version numbers in a ref stop a slow file read from restoring cleared data. Vitest covers schemas, limits and CSV security; Playwright covers the import, compare, filter, export and clear workflow on desktop and mobile, and checks that no external requests are made.",
    challenges: [
      "Supporting Instagram's changing export formats without guessing: unsupported files raise an error instead of producing a misleading result.",
      "Rejecting a whole selection if any split file fails, because a partial import would make the comparison wrong.",
      "Keeping imported data in memory only and making Clear reliable even while a file is still being read.",
      "Native extension installation could not be tested in the cloud browser, which blocks extensions; the README leaves it to be verified locally."
    ],
    progress: "The README documents the web app, unit and browser tests, and a GitHub Actions workflow that builds the extension ZIP. No store listing has been published, Firefox, Safari and mobile are not supported, and native Chrome/Edge installation remains to be verified locally. There is no public website link.",
    gallery: []
  },
  "campus-slot": { ...pending, problem: "Organizing campus room bookings. Campus Slot addresses that application area; the particular booking rules and user requirements are not yet supplied.", gallery: gallery("campus-slot", "Campus Slot") },
  "nex-installer": { ...pending, problem: "Setting up software and fonts on Windows without relying on an online installation workflow. NEX Installer explores this as an offline installer concept.", gallery: gallery("nex-installer", "NEX Installer") },
};
