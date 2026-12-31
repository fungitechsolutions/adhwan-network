import type { MetadataRoute } from "next";
import { events } from "@/constants/events";
import { companyInfo } from "@/utils/company-info";

export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = companyInfo;
  return [
    { url: siteUrl },
    { url: `${siteUrl}/gallery` },
    ...events.map((e) => ({
      url: `${siteUrl}/events/${e.id}`,
      images: [`${siteUrl}${e.image}`],
    })),
  ];
}
