// A /now page (after Derek Sivers' nownownow.com convention): what Sanupa is focused on at this point.
// Update `edited` whenever the content changes. Optional fields that are null stay hidden on the page.

export const now = {
  edited: "2026-12-16",
  summary: [
    ["Based in", "Sri Lanka"],
    ["Studying", "BSc (Hons) Software Engineering, University of Westminster, at IIT Sri Lanka"],
    ["Building", "Paddock Labs (AI & ML lead), a CSE research app and this portfolio"],
    ["Reach me", "Email or LinkedIn"],
  ] as [string, string][],
  focus: [
    { label: "Studying", title: "Software Engineering at IIT", body: "Working through the BSc (Hons) Software Engineering degree at Informatics Institute of Technology, Sri Lanka, awarded by the University of Westminster.", href: "/journey", link: "The path so far" },
    { label: "Team project · AI & ML lead", title: "Paddock Labs", body: "AI & ML lead in the SDGP team proposing kart telemetry and evidence-based driver coaching, where machine learning is weighed against instructor-reviewed coaching rules. It is at the proposal stage: no field results yet.", href: "/projects/paddock-labs", link: "Read the case study" },
    { label: "Ongoing", title: "This portfolio", body: "Designing and building this site in public: a living starfield, a stack map, a transit-line journey and a lab of working simulations, each usable with reduced motion.", href: "/build#portfolio", link: "How it is built" },
  ],
  // Fill these in with your own words; they are hidden while null.
  learning: null as string | null,
  openTo: null as string | null,
  lab: [
    { title: "Exploding starfield", where: "Home", href: "/", note: "A canvas sky where a nearby star bursts with a flash, flare and shockwave; it freezes on pause and stays still for reduced motion." },
    { title: "Circles that draw", where: "Playground", href: "/playground", note: "Draw a shape and a discrete Fourier transform rebuilds it from 256 spinning circles." },
    { title: "Racing line lab", where: "Playground", href: "/playground", note: "Draw a lap and get a lap time from a curvature-based speed profile." },
    { title: "Stack map", where: "Expertise", href: "/expertise", note: "Every technology wired to the projects that use it, with no ratings." },
  ],

  offScreen: ["Investing", "Building businesses", "Tennis", "Graphic design"],
};
