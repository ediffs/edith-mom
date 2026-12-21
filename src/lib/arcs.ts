type Resource = {
  name: string
  link: string
}

export type Arc = {
  slug: string;
  title: string;
  description?: string;
  start: string; // ISO date, inclusive
  end?: string;  // omit on the current, still-running arc
  resource?: Resource
};

export const arcs: Arc[] = [
  { slug: "early-blogging", title: "Early Blogging", start: "2024-02-13", end: "2024-03-04", description: "We are introduced to Kermit, following his separation from the Ohio polycule. We learn of his hatred of women, horses, and his ex Error." },
  { slug: "easter-dinner", title: "Easter Dinner", start: "2024-03-05", end: "2024-04-04", description: "Kermit begins feuding with Tumblr user bruciemilf, leading to him harrassing his Aunt Kimberley. More ex-polycule drama unfolds.", resource: { name: "u/ThrowawayWeirdNephew - Easter Dinner AITAH", link: "https://www.reddit.com/r/AmItheAsshole/comments/1bjzn2s/aita_for_refusing_to_host_easter_dinner_if_nephew/" }},
  { slug: "ethan", title: "Ethan", start: "2024-04-15", end: "2024-05-05", description: "Kermit's family becomes fractured after the Easter Dinner incident. Kermit becomes obsessed with a coworker, and discovers a new kin identity.", resource: { name: "Strange Aeons - Into The Muppet Joker's Twisted Mind", link: "https://www.youtube.com/watch?v=lYtY8q8gj40" } },
  { slug: "the-brotherhood-i", title: "The Brotherhood - Part I", start: "2024-05-05", end: "2024-06-07", description: "The Brotherhood begins to grow in size, which allows Kermit to begin forming his religion. However, his newfound fame comes with enemies who will stop at nothing to take him down."},
  { slug: "the-brotherhood-ii", title: "The Brotherhood - Part II", start: "2024-06-08", end: "2024-07-12", description: "Kermit continues battling his enemies, GonzoBatman1 and Mr. Strange, all while trying to write his masterpiece. His misogynistic beliefs are called into question.", resource: {name: "The Kermiad", link: "https://docs.google.com/presentation/d/16dtMVdtggH3IFSIH8uM6P2t-x96oWLFgGwTouvPCRZw/edit"} },
  { slug: "emo-coven-i", title: "Emo Roommate Coven - Part I (Religion)", start: "2024-07-12", end: "2024-07-27", description: "Hoping to find reprieve from his collapsing home life, Kermit moves into an apartment with a group of emos who follow a strange religion.", resource: {name: "u/Alternative_Studio20 - Property Management AITAH", link: "https://www.reddit.com/r/AITAH/comments/1e5m192/wibta_if_i_told_property_management_about_my/"}},
  { slug: "emo-coven-ii", title: "Emo Roommate Coven - Part II (Ritual)", start: "2024-07-27", end: "2024-08-01", description: "The ritual commences as Kermit exacts his revenge.", resource: {name: "u/Alternative_Studio20 - Update I Guess", link: "https://www.reddit.com/user/Alternative_Studio20/comments/1eqwu39/update_i_guess/"} },
  { slug: "emo-coven-iii", title: "Emo Roommate Coven - Part III (Wrath)", start: "2024-08-01", end: "2024-08-16", description: "After escaping the fallout from the Emo Coven, Kermit & Milton are asked to housesit for Mother's friend. Athena seeks refuge after incurring Sage's wrath.", resource: { name: "Strange Aeons - The Emo Roommate Coven Haunting Tumblr", link: "https://youtu.be/57Sjinlb9AY" } },
  { slug: "posession", title: "Posession", start: "2024-08-16", end: "2024-09-29", description: "Kermit makes amends for his sins, while Milton enters the woods and meets a strange entity. Emily is haunted by the ghost of the Kermit plush." },
  { slug: "monastery-i", title: "Monastery - Part I", start: "2024-09-29", end: "2024-10-12", description: "After facing struggles with her inner greed, Kermit decides to join a Monastery and becomes a novice monk. Milton is kidnapped." },
  { slug: "monastery-ii", title: "Monastery - Part II", start: "2024-10-12", end: "2024-10-21", description: "Upon escaping the fruit cult, everyone takes refuge at Sara's house. Something is amiss at the Monastery." },
  { slug: "obedient-servant", title: "Your Obedient Servant", start: "2024-10-21", end: "2024-11-01", description: "Kermit falls into Athena's grasp once again, and is challenged to a duel by Milton." },
  { slug: "applejack-vore", title: "Applejack Vore Pilgrimage", start: "2024-11-01", end: "2024-12-01", description: "Kermit begins regenerating his kintypes after losing them at the Monastery, before embarking on a great pilgrimage.", resource: {name: "u/ThrowawayWeirdNephew - Thanksgiving", link: "https://www.reddit.com/user/ThrowawayWeirdNephew/comments/1h5eb5o/thanksgiving/"} },
  { slug: "kfc", title: "KFC Assistant Manager", start: "2024-12-07", end: "2025-01-17", description: "Kermit becomes an Assistant Manager at KFC, Milton and Gordon's relationship becomes strained." },
  { slug: "apartment-i", title: "Ohio - Part I (Tenants)", start: "2025-01-18", end: "2025-03-28", description: "Kermit moves to an apartment in Ohio, where he forms a bond with his landlord, Marsha." },
  { slug: "apartment-ii", title: "Ohio - Part II (Cannibals)", start: "2025-01-18", end: "2025-06-09", description: "Emily travels to Ohio for a few days of soul searching. Kermit escapes the asbestos basement." },
  { slug: "apartment-iii", title: "Ohio - Part III (Dolls)", start: "2025-06-09", end: "2025-07-06", description: "Kermit prepares for his duel with Strange Æons as the day looms ahead.", resource: { name: "Muppet Joker Vs Strange Æons Fight", link: "https://www.youtube.com/watch?v=oSHQVnsWdPc"} },
  { slug: "burial", title: "Burial", start: "2025-07-06", end: "2025-08-16", description: "In the days following Kermit's death, the world mourns. Milton's plurality becomes more apparent."  },
  { slug: "superhell", title: "Muppet Superhell", description: "Kermit suffers in Muppet Superhell.", start: "2025-07-08", end: "2025-08-16", resource: { name: "Muppet Superhell (Tumblr Community)", link: "https://www.tumblr.com/communities/muppet-superhell"} }, // "start" and "end" don't actually do anything here
  { slug: "norman-light-i", title: "Norman Light - Part I", start: "2025-08-17", end: "2025-12-04", description: "After posting on the Muppet Joker blog puts a continuous strain on his marriage, Norman Light, author of the blog, decides to step away." },
  { slug: "norman-light-ii", title: "Norman Light - Part II", start: "2025-12-04", end: "2026-06-19", description: "Norman Light becomes trapped in the Kermit Doll's clutch, where he must fight to escape." },
  { slug: "jessica-right", title: "Jessica Right", start: "2026-09-09", end: "2026-11-10", description: "Author reveal (again)! 21-year old Jessica Right is a regular nursing student. She's just a regular girl." },
  { slug: "he's-back", title: "He's Back", start: "2026-11-23", description: "The Muppet Joker as we know them is back." }
];

export function superhellNext() {
  for (let i = 0; i < arcs.length; i++) {
    if (arcs[i].slug == "superhell") {
      return arcs[i + 1].slug;
    }
  }
}
