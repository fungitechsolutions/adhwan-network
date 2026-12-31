import type { MetadataRoute } from "next";
import { events } from "@/constants/events";
import { companyInfo } from "@/utils/company-info";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/gallery", ...events.map((e) => `/events/${e.id}`)].map(
    (path) => ({ url: `${companyInfo.siteUrl}${path}` }),
  );
}
