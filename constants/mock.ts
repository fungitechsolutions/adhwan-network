import type { Band, Event, SponsorLogo } from "@/types";

export const events: { rewindFest: Event; liveForLife: Event } = {
  rewindFest: {
    id: "rewind-fest",
    name: "Rewind Fest",
    tagline: "Analog heart. Digital edge.",
    date: "Sat, Aug 22, 2026",
    venue: "The Forge Grounds",
    city: "Butwal, NP",
    description:
      "A night of brutal grooves, rewind-heavy sets, and sharp-edged production. Bring the boots. Leave the soft.",
    imageSrc: "/assets/rewind-fest.png",
  },
  liveForLife: {
    id: "live-for-life",
    name: "Live for Life",
    tagline: "A benefit show for artists.",
    date: "Fri, Nov 13, 2026",
    venue: "Warehouse 09",
    city: "Butwal, NP",
    description:
      "A community-first fundraiser with an uncompromising lineup. All proceeds support working musicians and crews.",
    imageSrc: "/assets/live-for-life.png",
  },
};

export const bands: Band[] = [
  {
    id: "chakra",
    name: "Chakra",
    bio: "Ritual rhythm meets industrial melody — a live set that hits like a strobe.",
    intro: [
      "Chakra formed in the basement rehearsal rooms of Kathmandu's Kavre district in 2019, born from a shared obsession with texture, repetition, and the kind of sound that doesn't ask for your attention — it takes it. The four-piece built their early reputation playing underground venues where the PA was held together by duct tape and the crowd was twenty people deep before the first note landed.",
      "Their live show is a physical thing. Layers of processed percussion sit beneath guitar work that owes more to industrial music than anything you'd call rock, while the vocals arrive like a secondary instrument — melodic when it needs to be, abrasive when it doesn't. Chakra doesn't perform songs so much as construct environments. By the time a set ends, the room feels different from when it started.",
    ],
    imageSrc: "/assets/chakra.png",
    tags: ["Alt", "Industrial", "Live"],
  },
  {
    id: "amadhyam",
    name: "Amadhyam",
    bio: "Raw, percussive, and unpolished in the best way. Brutalism with heart.",
    intro: [
      "Amadhyam is a Kathmandu-based experimental outfit that has spent the better part of five years refusing to be categorised. Their output spans dense percussive compositions, post-rock instrumental passages, and occasional detours into spoken word — sometimes all within the same track. The name itself resists translation, which suits them fine.",
      "Live, they operate as a unit that communicates more through dynamics than volume. The quiet passages hit as hard as the loud ones. Amadhyam has shared bills with some of Nepal's most respected festival acts while steadfastly avoiding anything that resembles a conventional setlist. Their appearance at this year's event marks their first major western Nepal date, and if their Kathmandu shows are anything to go by, it will not be forgotten quickly.",
    ],
    imageSrc: "/assets/amadhyam.png",
    tags: ["Experimental", "Post", "Festival"],
    darkThumbBg: true,
  },
];

export const sponsorLogos: SponsorLogo[] = [
  { id: "sponsor-1", name: "Axial" },
  { id: "sponsor-2", name: "Neon Yard" },
  { id: "sponsor-3", name: "Hardline" },
  { id: "sponsor-4", name: "Rust & Gold" },
  { id: "sponsor-5", name: "MonoWorks" },
  { id: "sponsor-6", name: "Night Circuit" },
];
