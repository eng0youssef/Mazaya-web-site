import type { MetadataRoute } from "next";
import { SYSTEM_MODULES } from "@/data/mazaya-data";
import { SITE_URL } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const systemRoutes: MetadataRoute.Sitemap = SYSTEM_MODULES.map((module) => {
    const priority =
      module.slug === "mazaya-max"
        ? 0.95
        : ["mazaya-glass", "mazaya-restaurant", "mazaya-moto"].includes(module.slug)
        ? 0.9
        : 0.85;

    return {
      url: `${SITE_URL}/systems/${module.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority,
    };
  });

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...systemRoutes,
    {
      url: `${SITE_URL}/videos`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];
}
