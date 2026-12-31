import type { ShowEvent } from "@/types";

export const youtubeUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/**
 * Every show on the site, newest first. Only add what the organiser or a public
 * listing confirms; leave a field out rather than guess it.
 *
 * Sources: Adhwan Network's YouTube and TikTok, jaanuhos.com, katajaam.com,
 * arkoevent.com and meropicture.com. Club shows only have a video upload date,
 * so they carry a year and nothing more precise.
 */
export const events: ShowEvent[] = [
  {
    id: "bimbaakash-butwal",
    title: "10 Years of Bimbaakash",
    kind: "Concert",
    day: "26 Dec",
    year: "2026",
    venue: "Bodhi Villa, Tilottama",
    summary:
      "Bartika Eam Rai brought the tenth anniversary tour of Bimbaakash to Butwal, with Ankita Pun and Simma Rai in support.",
    lineup: ["Bartika Eam Rai", "Ankita Pun", "Simma Rai"],
    partners: "With Makadox Event and MEvents",
    image: "/assets/events/bimbaakash-stage.jpg",
    imageAlt: "3D stage design for the Bartika Eam Rai concert in Butwal",
    videoId: "QjZTtQM67NQ",
    featured: true,
  },
  {
    id: "rewind-fest-dashain",
    title: "Rewind Fest: Homecoming",
    kind: "Festival, Dashain edition",
    day: "10 Oct",
    year: "2026",
    nepaliDate: "Ashoj 24, 2083",
    venue: "BICC Ground, Butwal",
    summary:
      "Rewind Fest came back for Dashain with The Edge Band headlining and Chakra and Oriel Thapa on the bill.",
    lineup: ["The Edge Band", "Chakra", "Oriel Thapa"],
    image: "/assets/events/rewind-the-sequel-cassette.jpg",
    imageAlt: "Rewind Fest cassette artwork",
    videoId: "tWTCUH5RZ-M",
    featured: true,
  },
  {
    id: "rewind-fest-edge-25",
    title: "Rewind Fest: 25 Years of The Edge",
    kind: "Festival",
    day: "6 Jun",
    year: "2025",
    nepaliDate: "Jestha 23, 2082",
    venue: "Bodhi Villa, Tilottama",
    summary:
      "The Edge Band marked 25 years with a Rewind Fest night in Tilottama.",
    lineup: ["The Edge Band"],
    image: "/assets/events/rewind-fest-2025-stage.jpg",
    imageAlt: "Rewind Fest stage under gold lights, seen down the runway",
    videoId: "dhtHzQgGxiQ",
    featured: true,
  },
  {
    id: "chill-music-fest",
    title: "Chill Music Fest",
    kind: "Festival, Butwal leg",
    day: "24 Dec",
    year: "2024",
    venue: "Bodhi Villa, Tilottama",
    summary:
      "Christmas Eve with three bands, on a tour that also stopped in Jhapa and Kathmandu.",
    lineup: ["Kuma Sagar & The Khwopa", "Axix", "Jhilkey & The Company"],
    partners: "With PVE Network",
    image: "/assets/events/chill-fest-nepathya.jpg",
    imageAlt: "College visit ahead of Chill Music Fest",
    videoId: "sB79_HVJUk4",
  },
  {
    id: "sacar-the-concept",
    title: "Sacar Live",
    kind: "Club night",
    year: "2022",
    venue: "The Concept, Butwal",
    summary:
      "A club night with Sacar at The Concept.",
    lineup: ["Sacar"],
    image: "/assets/events/sacar-the-concept.jpg",
    imageAlt: "The crowd at Sacar's show at The Concept",
    videoId: "Fwh2OQ3YJBU",
  },
  {
    id: "mc-flo-the-concept",
    title: "MC Flo Live",
    kind: "Club night",
    year: "2021",
    venue: "The Concept, Butwal",
    summary:
      "One of Nepal's best-known rappers, up close at The Concept.",
    lineup: ["MC Flo"],
    image: "/assets/events/mc-flo-the-concept.jpg",
    imageAlt: "MC Flo on the mic at The Concept, Butwal",
    videoId: "nrd1eRoCSaI",
    featured: true,
  },
  {
    id: "linkin-park-tribute",
    title: "Linkin Park Tribute",
    kind: "Club night, in memory of Chester Bennington",
    year: "2021",
    venue: "The Concept, Butwal",
    summary:
      "Butwal musicians played Linkin Park in memory of Chester Bennington.",
    lineup: [],
    image: "/assets/events/linkin-park-tribute.jpg",
    imageAlt: "Two vocalists on stage at the Linkin Park tribute show",
    videoId: "RbUIHYt1zcE",
    featured: true,
  },
];

/** The announced next show. Add `date`, `venue` and `ticketUrl` once confirmed. */
export const nextShow: {
  title: string;
  image: string;
  imageAlt: string;
  videoId: string;
  date?: string;
  venue?: string;
  ticketUrl?: string;
} = {
  title: "Live for Life",
  image: "/assets/events/live-for-life.jpg",
  imageAlt: "Live for Life festival artwork: a pagoda under a night sky",
  videoId: "lOQkviImMnU",
};

/** Everyone on a line-up, once each, with the latest show they played. */
export const artists = [...new Set(events.flatMap((e) => e.lineup))].flatMap(
  (name) => {
    const show = events.find((e) => e.lineup.includes(name));
    return show ? [{ name, eventId: show.id }] : [];
  },
);

const mapSearch = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

type Venue = {
  name: string;
  area: string;
  mapUrl: string;
  lat: number;
  lon: number;
  /** Metres. Set when we only know the neighbourhood, not the building. */
  radius?: number;
};

const venueList: Venue[] = [
  {
    name: "BICC Ground",
    area: "Butwal",
    mapUrl: mapSearch("Butwal International Convention Center"),
    lat: 27.68415,
    lon: 83.47477,
  },
  {
    name: "Bodhi Villa",
    area: "Manglapur, Tilottama",
    mapUrl: mapSearch("Bodhi Villa Manglapur Tilottama"),
    lat: 27.60882,
    lon: 83.47264,
  },
  {
    name: "The Concept",
    area: "Mahadev Road, Butwal",
    mapUrl: mapSearch("The Concept Pub Butwal"),
    // Centre of ward 9. Set the exact spot and drop the radius once confirmed.
    lat: 27.69248,
    lon: 83.46272,
    radius: 450,
  },
];

export const venues = venueList.map((venue) => ({
  ...venue,
  shows: events
    .filter((e) => e.venue.startsWith(venue.name))
    .map((e) => e.title),
}));
