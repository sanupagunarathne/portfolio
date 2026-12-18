// Each project borrows a colour from its own interface, so pages feel like the product they describe.
export const projectAccents: Record<string, string> = {
  "paddock-labs": "#ff5a36",
  "cse-analyzer": "#2fd18b",
  "fuel-fleet": "#e8335f",
  eatwhat: "#f5a524",
  "follow-checker": "#ff7a1a",
  "campus-slot": "#4f8cff",
  "nex-installer": "#9b6bff",
};
export const accentFor = (slug: string) => projectAccents[slug] ?? "#a60321";
