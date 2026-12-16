// A /now page (after Derek Sivers' nownownow.com convention): what Sanupa is focused on at this point.
// Update `edited` whenever the content changes. Optional fields that are null stay hidden on the page.

export const now = {
  edited: "2026-12-16",
  summary: [
    ["Based in", "Sri Lanka"],
    ["Studying", "BSc (Hons) Software Engineering, University of Westminster, at IIT Sri Lanka"],
    ["Building", "Paddock Labs (AI & ML lead) and this portfolio"],
    ["Reach me", "Email or LinkedIn"],
  ] as [string, string][],
  focus: [
    { label: "Studying", title: "Software Engineering at IIT", body: "Working through the BSc (Hons) Software Engineering degree at Informatics Institute of Technology, Sri Lanka, awarded by the University of Westminster.", href: "/journey", link: "The path so far" },
    { label: "Team project · AI & ML lead", title: "Paddock Labs", body: "AI & ML lead in the SDGP team proposing kart telemetry and evidence-based driver coaching, where machine learning is weighed against instructor-reviewed coaching rules. It is at the proposal stage: no field results yet.", href: "/projects/paddock-labs", link: "Read the case study" },
    { label: "Ongoing", title: "This portfolio", body: "Designing and building this site in public: a planetary Work universe, a locally modelled computer and a living starfield, each with a fallback for reduced motion and missing WebGL.", href: "/build#portfolio", link: "How it is built" },
  ],
  // Fill these in with your own words; they are hidden while null.
  learning: null as string | null,
  openTo: null as string | null,
  lab: [
    { title: "Starfield", where: "Home", href: "/", note: "A canvas sky where a nearby star bursts every few seconds; it freezes on pause and stays still for reduced motion." },
    { title: "Planetary Work universe", where: "Work", href: "/work", note: "Native scrolling drives one camera through four textured planets, one per project." },
    { title: "Retro computer", where: "Expertise", href: "/expertise", note: "A CRT, keyboard and mouse modelled in code, with drag, reset and static-view controls." },
    { title: "Small experiments", where: "Playground", href: "/playground", note: "Pointer and tap experiments that rearrange themselves as you interact." },
  ],
  offScreen: ["Photography", "Motorcycling", "Tennis", "Graphic design"],
};
