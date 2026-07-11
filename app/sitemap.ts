import type { MetadataRoute } from "next";
import { APPLIANCES } from "@/lib/appliances";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const statics = [
    "",
    "/cost-to-run",
    "/ev-charging-cost",
    "/electricity-rates",
    "/methodology",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
  }));

  const appliancePages = APPLIANCES.map((a) => ({
    url: `${site.url}/cost-to-run/${a.slug}`,
    lastModified: now,
  }));

  return [...statics, ...appliancePages];
}
