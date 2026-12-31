export type NavLink = {
  href: string;
  label: string;
};

export type ShowEvent = {
  id: string;
  title: string;
  kind: string;
  /** Day and month. Leave out when only the year is confirmed. */
  day?: string;
  year: string;
  nepaliDate?: string;
  venue: string;
  summary: string;
  lineup: string[];
  partners?: string;
  image: string;
  imageAlt: string;
  /** YouTube video id. */
  videoId: string;
  /** On the tape in the rewind section. */
  featured?: boolean;
};
