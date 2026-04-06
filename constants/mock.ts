import type { Band, Event, SponsorLogo } from "@/types"

export const events: { rewindFest: Event; liveForLife: Event } = {
  rewindFest: {
    id: "rewind-fest",
    name: "Rewind Fest",
    tagline: "Analog heart. Digital edge.",
    date: "Sat, Aug 22, 2026",
    venue: "The Forge Grounds",
    city: "Bengaluru, IN",
    description:
      "A night of brutal grooves, rewind-heavy sets, and sharp-edged production. Bring the boots. Leave the soft.",
    imageSrc: "/placeholders/event-banner-1.svg",
  },
  liveForLife: {
    id: "live-for-life",
    name: "Live for Life",
    tagline: "A benefit show for artists.",
    date: "Fri, Nov 13, 2026",
    venue: "Warehouse 09",
    city: "Mumbai, IN",
    description:
      "A community-first fundraiser with an uncompromising lineup. All proceeds support working musicians and crews.",
    imageSrc: "/placeholders/event-banner-2.svg",
  },
}

export const bands: Band[] = [
  {
    id: "chakra",
    name: "Chakra",
    bio: "Ritual rhythm meets industrial melody — a live set that hits like a strobe.",
    imageSrc: "/placeholders/band-1.svg",
    tags: ["Alt", "Industrial", "Live"],
  },
  {
    id: "amadhyam",
    name: "Amadhyam",
    bio: "Raw, percussive, and unpolished in the best way. Brutalism with heart.",
    imageSrc: "/placeholders/band-2.svg",
    tags: ["Experimental", "Post", "Festival"],
  },
]

export const sponsorLogos: SponsorLogo[] = [
  { id: "sponsor-1", name: "Axial" },
  { id: "sponsor-2", name: "Neon Yard" },
  { id: "sponsor-3", name: "Hardline" },
  { id: "sponsor-4", name: "Rust & Gold" },
  { id: "sponsor-5", name: "MonoWorks" },
  { id: "sponsor-6", name: "Night Circuit" },
]

