export type Arc = {
  slug: string;
  title: string;
  description?: string;
  start: string; // ISO date, inclusive
  end?: string;  // omit on the current, still-running arc
  overrides?: { include?: string[]; exclude?: string[] }; // post IDs
};

export const arcs: Arc[] = [
  { slug: "introduction", title: "Introduction & Early Blogging", start: "2024-02-13", end: "2024-03-04", description: "We are introduced to Kermit, following his separation from the Ohio polycule. We learn of his hatred of women, horses, and his ex Error." }, //
  { slug: "easter-dinner", title: "Easter Dinner", start: "2024-03-05", end: "2024-04-04", description: "Kermit begins feuding with Tumblr user bruciemilf, leading to the pregnancy allegations and harrasment of Aunt Kimberley. More familial and ex-polycule drama unfolds." },
  { slug: "familial-separation", title: "Familial Separation", start: "2024-04-15", end: "2024-05-09", description: "Kermit's family becomes fractured after the Easter Dinner incident. Kermit's fascination with his coworker Ethan deepens." },
  { slug: "emo-coven", title: "Emo Roommate Coven", start: "2024-06-08", end: "2024-08-01", description: "Hoping to find solace from his collapsing home life, Kermit moves into an apartment with a group of emos who follow a strange religion." }, //
  { slug: "moirails", title: "Housesitting With Milton (Moirails)", start: "2024-08-01", end: "2024-09-22", description: "After escaping the fallout from the Emo Coven, Kermit and Milton are asked to housesit for a family friend. This (predictably) goes badly." }, // 182 pages
  { slug: "monastery", title: "Monastery", start: "2024-09-29", end: "2024-10-20", description: "Kermit joins a monastery." },
  { slug: "applejack", title: "Applejack Vore", start: "2024-10-21", end: "2024-11-16" },
  { slug: "thanksgiving", title: "Thanksgiving Dinner", start: "2024-11-17", end: "2024-12-01" },
  { slug: "kfc", title: "KFC Assistant Manager", start: "2024-12-07", end: "2025-01-17" },
  { slug: "ohio-apartment", title: "Ohio Apartment", start: "2025-01-18", end: "2025-06-09" },
  { slug: "superhell", title: "Muppet Superhell", start: "2025-07-08", end: "2025-08-16", description: "After being defeated by Mr. Strange in the duel at Dashcon 2, Kermit is canonically killed and sent to Muppet Superhell, the 10th ring of hell constructed just for him." },
  { slug: "norman-light", title: "Norman Light", start: "2025-08-17", end: "2026-06-19", description: "After realizing that posting on the Muppet Joker blog is putting continuous strain on his marriage, Norman Light, author of the blog, decides to step away." },
  { slug: "jessica", title: "Jessica Right", start: "2026-09-09", end: "2026-11-10", description: "Author reveal (again)! 21-year old Jessica Right is a regular nursing student. Most importantly, she's just a girl. Or is there something more sinister below the surface?" },
  { slug: "joker-returns", title: "He's Back", start: "2026-11-23", description: "The Muppet Joker as we know him is back, ready to peel back the layers of deception throughout the narrative." }
];
