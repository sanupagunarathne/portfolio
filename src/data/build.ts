// "How I build": each technology appears at the stage where a project actually uses it.
// Every stage paraphrases a supplied source (proposal, README) or this repository's own implementation.
// Edit wording here; do not add reasons, results or roles the sources do not state.

export type BuildStage = { id: string; name: string; does: string; tools: string[]; decision: string; mine?: string };
export type BuildSystem = {
  slug: string; title: string; question: string; evidence: string; evidenceKind: "proposal" | "readme" | "spec" | "implemented";
  caseStudy: string | null; stages: BuildStage[];
};

export const buildSystems: BuildSystem[] = [
  {
    slug: "paddock-labs", title: "Paddock Labs", caseStudy: "/projects/paddock-labs", evidenceKind: "proposal",
    question: "How could a kart session turn into specific coaching for the next one?",
    evidence: "Proposed architecture from the SDGP supervisor proposal (22 October 2026). Planned, not field-tested. My role: AI & ML lead.",
    stages: [
      { id: "capture", name: "Capture", does: "A removable logger on the kart samples position and motion against one clock.", tools: ["ESP32-S3", "GNSS", "IMU", "C/C++ firmware"], decision: "Write timestamped records to local microSD first, so a session survives an interrupted wireless transfer." },
      { id: "transfer", name: "Transfer & validate", does: "Sessions move to an existing laptop and are checked before anything is analysed.", tools: ["Wi-Fi / USB", "Python"], decision: "Keep the raw data alongside processed results, for reproducibility." },
      { id: "analyse", name: "Analyse", does: "Valid laps are aligned; sectors, speed profiles and corner entry, minimum and exit speeds are extracted.", tools: ["Python", "Decision tree / random forest (exploratory)"], decision: "Evaluate any model by holding out whole sessions and drivers, and compare it against a rule baseline.", mine: "My area · AI & ML lead" },
      { id: "coach", name: "Coach", does: "Instructor-reviewed rules turn measurements into practice priorities.", tools: ["Rule baseline", "Instructor review"], decision: "At most two priorities per session, each linked to a measurement, a reference and data-quality evidence." },
      { id: "present", name: "Present", does: "A dashboard for session summaries, lap comparison, corner detail and progress history.", tools: ["React", "Relational database", "Figma wireframe"], decision: "Withhold pedal-specific advice whenever pedals were not measured." },
    ],
  },
  {
    slug: "fuel-fleet", title: "Fuel Fleet Management System", caseStudy: "/projects/fuel-fleet", evidenceKind: "readme",
    question: "How does a fleet owner know what each bowser really earned this month?",
    evidence: "Architecture from the public repository's README and design documents; verified in development there, not re-run here. Individual role not stated.",
    stages: [
      { id: "sign-in", name: "Sign in", does: "A privately provisioned owner signs in, with no public sign-up.", tools: ["Supabase Auth", "TOTP MFA"], decision: "The API requires a verified second factor and an enabled profile before any business data is returned." },
      { id: "record", name: "Record", does: "Trips, crew, expenses, advances and salary payments are entered against one vehicle.", tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query"], decision: "Duplicate trip references and retried submissions are caught with idempotency keys." },
      { id: "calculate", name: "Calculate", does: "Revenue and crew pay follow the loaded one-way distance and the rates for the month the trip was driven.", tools: ["Zod", "Shared contracts"], decision: "Money is stored as integer cents with exact arithmetic, and confirmed trips keep a snapshot of the crew and rates applied." },
      { id: "store", name: "Store", does: "An Express API writes to PostgreSQL through Drizzle and versioned migrations.", tools: ["Express", "Drizzle", "PostgreSQL"], decision: "Financial changes run in transactions with version checks, so a stale edit returns a conflict instead of overwriting." },
      { id: "report", name: "Report", does: "The dashboard and PDF/Excel reports read from one shared service.", tools: ["Recharts", "PDFKit", "ExcelJS"], decision: "Using the same read service for the screen and the exports keeps their totals reconciled." },
    ],
  },
  {
    slug: "eatwhat", title: "EatWhat", caseStudy: "/projects/eatwhat", evidenceKind: "readme",
    question: "How does a group pick one meal without one person deciding for everyone?",
    evidence: "Architecture as described by the project README; not independently re-verified here. Individual role not specified.",
    stages: [
      { id: "client", name: "Interface", does: "A mobile-first static frontend for creating a table, joining by code or link, and voting.", tools: ["HTML", "CSS", "JavaScript"], decision: "Swipe gestures always have button equivalents, with visible keyboard focus." },
      { id: "api", name: "API", does: "A native Node.js HTTP handler serves both the API and assets locally.", tools: ["Node.js", "Vercel"], decision: "On Vercel the same handler is exported without opening a listener; only /api/* is routed to it." },
      { id: "state", name: "State", does: "Each room is a PostgreSQL JSONB record keyed by its room code.", tools: ["PostgreSQL", "Neon", "pg"], decision: "Transactions with SELECT … FOR UPDATE protect concurrent joins, readiness changes and votes." },
      { id: "sync", name: "Sync", does: "Clients poll for room updates every 1.5 seconds.", tools: ["Polling", "Page Visibility"], decision: "Polling pauses in hidden tabs, and temporary connection loss is reported to the person." },
      { id: "identity", name: "Identity", does: "Participants are recognised by HTTP-only cookies; reloads restore membership and votes.", tools: ["HTTP-only cookies"], decision: "Responses expose only a participant's own votes and everyone else's completion status." },
    ],
  },
  {
    slug: "cse-analyzer", title: "My CSE Intelligent Analyzer", caseStudy: "/projects/cse-analyzer", evidenceKind: "spec",
    question: "How do you research a stock market without ever trusting a number you can't trace?",
    evidence: "Architecture from the project's README and specification. Runs only on its owner's computer; not audited here. My role: sole developer.",
    stages: [
      { id: "fetch", name: "Fetch", does: "One local server module is the only code that talks to the CSE's unofficial API.", tools: ["Node.js", "TypeScript"], decision: "One whole-market request a minute while the market is open, and a rate-limited manual refresh." },
      { id: "validate", name: "Validate", does: "Every API response and every data file is checked against a schema.", tools: ["Zod"], decision: "If a response changes shape, keep the last good data, show its age and warn." },
      { id: "store", name: "Store", does: "Company research, daily closing prices and records are plain JSON files on the owner's machine.", tools: ["JSON files", "Node.js fs"], decision: "Write to a temporary file and rename it, so a crash can never leave a half-written file." },
      { id: "calculate", name: "Calculate", does: "Ratios, valuations and investor checklists are derived from sourced figures in one shared module.", tools: ["TypeScript", "Vitest"], decision: "Never calculate from missing or meaningless inputs: a P/E for a loss is Not applicable." },
      { id: "present", name: "Present", does: "A dark, desktop-first research interface with charts and company profiles.", tools: ["React", "Vite", "Tailwind CSS", "Recharts"], decision: "Every value is labelled Verified, Estimated, Unavailable or Not applicable." },
    ],
  },
  {
    slug: "portfolio", title: "This portfolio", caseStudy: null, evidenceKind: "implemented",
    question: "How can a site feel alive and still work for everyone?",
    evidence: "Implemented in this site's own code. Verified by the build and automated tests, not by real-device lab testing.",
    stages: [
      { id: "render", name: "Render", does: "Pages are server-rendered, so content and navigation are readable before JavaScript loads.", tools: ["Next.js", "React", "TypeScript"], decision: "Interactive pieces are small client components; everything else stays on the server." },
      { id: "style", name: "Style", does: "One token set drives the light and dark themes, glass surfaces and the crimson accent.", tools: ["Tailwind CSS", "CSS"], decision: "Glass surfaces fall back to opaque ones when transparency is reduced." },
      { id: "motion", name: "Motion", does: "Typing captions, reveals and page fades.", tools: ["Motion", "CSS"], decision: "Reduced-motion preferences turn animation off rather than shortening it." },
      { id: "simulate", name: "Simulate", does: "The Playground runs hand-written canvas simulations: a Fourier transform, a speed-profile model, Verlet cloth and reaction–diffusion.", tools: ["Canvas 2D", "TypeScript"], decision: "Only the chosen experiment loads; it caps pixel ratio, pauses off screen and in background tabs, and starts paused for reduced motion." },
      { id: "verify", name: "Verify", does: "Browser tests cover routes, layout overflow, keyboard use, motion and accessibility scans.", tools: ["Playwright", "axe-core", "ESLint"], decision: "Automated checks are reported as automated: they are not a substitute for real-device testing." },
    ],
  },
];
