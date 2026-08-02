export interface MapLocation {
  id: string;
  name: string;
  type: "festival" | "venue" | "landmark";
  coordinates: [number, number];
  event?: string;
  date?: string;
  address?: string;
  description?: string;
}

export const PIN_COLORS: Record<MapLocation["type"], string> = {
  festival: "#0070f3",
  venue: "#50e3c2",
  landmark: "#7928ca",
};

export const TYPE_LABEL: Record<MapLocation["type"], string> = {
  festival: "Festival",
  venue: "Venue",
  landmark: "Location",
};

export const mapLocations: MapLocation[] = [
  {
    id: "rewind-fest",
    name: "Rewind Fest",
    type: "festival",
    coordinates: [83.4648, 27.6939],
    event: "Rewind Fest 2024",
    date: "14 Feb 2024",
    address: "Butwal Stadium, Butwal-10",
    description:
      "The Edge's landmark 25th anniversary celebration. 2,400 attendees, one unforgettable night.",
  },
  {
    id: "chill-music-fest",
    name: "Chill Music Fest",
    type: "festival",
    coordinates: [83.4521, 27.7012],
    event: "Chill Music Fest 2023",
    date: "2023",
    address: "Devinagar, Butwal-4",
    description:
      "Adhwan Network's debut production. 2,700 attendees and the moment western Nepal took notice.",
  },
  {
    id: "adhwan-hq",
    name: "Adhwan Network",
    type: "landmark",
    coordinates: [83.4601, 27.6974],
    address: "Kailash Path, Butwal-14, Rupandehi",
    description: "Home base. Where every production begins.",
  },
];
