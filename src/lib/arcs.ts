export type Arc = {
  slug: string;
  title: string;
  start: string; // ISO date, inclusive
  end?: string;  // omit on the current, still-running arc
  overrides?: { include?: string[]; exclude?: string[] }; // post IDs
};

export const arcs: Arc[] = [
  { slug: "early-posting", title: "Early Posting", start: "2024-02-13", end: "2024-03-20" },
  { slug: "easter-dinner", title: "Easter Dinner", start: "2024-03-20", end: "2024-04-04" },
  { slug: "ethan", title: "Familial Separation (Ethan)", start: "2024-04-15", end: "2024-05-09" },
  { slug: "emo-coven", title: "Emo Roommate Coven", start: "2024-06-08", end: "2024-08-01" },
  { slug: "moirails", title: "Housesitting With Milton (Moirails)", start: "2024-08-01", end: "2024-09-22" },
  { slug: "monastery", title: "Monastery", start: "2024-09-29", end: "2024-10-20" },
  { slug: "applejack", title: "Applejack Vore", start: "2024-10-21", end: "2024-11-16" },
  { slug: "thanksgiving", title: "Thanksgiving Dinner", start: "2024-11-17", end: "2024-12-01" },
  { slug: "kfc", title: "KFC Assistant Manager", start: "2024-12-07", end: "2025-01-17" },
  { slug: "ohio-apartment", title: "Ohio Apartment", start: "2025-01-18", end: "2025-06-09" },
  { slug: "superhell", title: "Muppet Superhell", start: "2025-07-08", end: "2025-08-16" },
  { slug: "norman-light", title: "Norman Light", start: "2025-08-17", end: "2026-06-19" },
  { slug: "jessica", title: "Jessica Right", start: "2026-09-09", end: "2026-11-08" },
  { slug: "joker-returns", title: "He's Back", start: "2026-11-23" }
];
