export type NavLink = {
  id: string;
  label: string;
};

export type Event = {
  id: string;
  name: string;
  tagline: string;
  date: string;
  venue: string;
  city: string;
  description: string;
  imageSrc: string;
};

export type Band = {
  id: string;
  name: string;
  bio: string;
  intro: string[];
  imageSrc: string;
  tags?: string[];
  darkThumbBg?: boolean;
};

export type SponsorLogo = {
  id: string;
  name: string;
};
