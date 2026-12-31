import type { Metadata } from "next";
import type { ShowEvent } from "@/types";
import { companyInfo } from "@/utils/company-info";

const url = (path: string) => new URL(path, companyInfo.siteUrl).href;
const ORGANIZATION = url("/#organization");

const shareImage = {
  url: "/assets/share.jpg",
  width: 1200,
  height: 630,
  alt: "Concert crowd with raised hands, and the words We bring the big stage to Butwal",
};

/** Canonical link and share cards for a page. Child pages replace these whole. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: Metadata["title"];
  description: string;
  path: string;
  image?: { url: string; alt: string };
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: companyInfo.name,
      type: "website",
      locale: "en_US",
      url: path,
      description,
      images: [image ?? shareImage],
    },
    twitter: { card: "summary_large_image" },
  };
}

export const eventDate = (e: ShowEvent) =>
  [e.day, e.year].filter(Boolean).join(" ");

/** "26 Dec" and "2026" to "2026-12-26". Null when only the year is known. */
function isoDate(e: ShowEvent) {
  if (!e.day) return null;
  const date = new Date(`${e.day} ${e.year} UTC`);
  return Number.isNaN(date.getTime()) ? null : date.toISOString().slice(0, 10);
}

export const organizationData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION,
      name: companyInfo.name,
      url: companyInfo.siteUrl,
      logo: url("/assets/logo.png"),
      email: companyInfo.contactEmail,
      description:
        "Event and entertainment company from Butwal, Nepal, behind festivals, concerts and club nights.",
      founder: { "@type": "Person", name: "Ashok Thapa" },
      address: {
        "@type": "PostalAddress",
        streetAddress: companyInfo.addressLine1,
        addressLocality: "Butwal",
        addressRegion: "Lumbini Province",
        addressCountry: "NP",
      },
      sameAs: [
        companyInfo.instagramLink,
        companyInfo.facebookLink,
        companyInfo.tiktokLink,
        companyInfo.youtubeLink,
      ],
    },
    {
      "@type": "WebSite",
      "@id": url("/#website"),
      name: companyInfo.name,
      url: companyInfo.siteUrl,
      publisher: { "@id": ORGANIZATION },
    },
  ],
};

/** Breadcrumbs, plus the event itself when its exact date is confirmed. */
export function eventData(e: ShowEvent) {
  const startDate = isoDate(e);
  const page = url(`/events/${e.id}`);
  const [place, town] = e.venue.split(", ");
  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "Home", item: companyInfo.siteUrl },
      { name: e.title, item: page },
    ].map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
  };
  const event = {
    "@type": "MusicEvent",
    name: e.title,
    description: e.summary,
    url: page,
    image: url(e.image),
    startDate,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: place,
      address: {
        "@type": "PostalAddress",
        addressLocality: town,
        addressRegion: "Lumbini Province",
        addressCountry: "NP",
      },
    },
    performer: e.lineup.map((name) => ({ "@type": "PerformingGroup", name })),
    organizer: {
      "@type": "Organization",
      "@id": ORGANIZATION,
      name: companyInfo.name,
      url: companyInfo.siteUrl,
    },
  };
  return {
    "@context": "https://schema.org",
    "@graph": startDate ? [event, breadcrumbs] : [breadcrumbs],
  };
}
