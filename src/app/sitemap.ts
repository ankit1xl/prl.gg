import type { MetadataRoute } from "next";
import { allPages } from "@/content/registry";
import { site } from "@/lib/site";
import { FAIR_PRICE_PUBLISHED } from "@/content/fair-price";
import { verifiedAwards } from "@/content/recognition";

export default function sitemap(): MetadataRoute.Sitemap {
  const top = new Set(["features", "use-cases", "industries", "platform", "pricing", "resources"]);
  return [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    // Standalone pages (own app/ routes). The Fair Price page is a draft and stays out until approved.
    { url: `${site.url}/prl`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/ama`, changeFrequency: "weekly", priority: 0.6 },
    ...(FAIR_PRICE_PUBLISHED ? [{ url: `${site.url}/pricing/fair-price-guarantee`, changeFrequency: "monthly" as const, priority: 0.6 }] : []),
    // Recognition (/about/awards) joins once a verified award is published; until then it is noindex like its inventory entry.
    ...(verifiedAwards.length ? [{ url: `${site.url}/about/awards`, changeFrequency: "monthly" as const, priority: 0.5 }] : []),
    ...allPages
      .filter((p) => p.indexable !== false)
      .map((p) => ({
        url: `${site.url}/${p.slug}`,
        changeFrequency: "monthly" as const,
        priority: top.has(p.slug) || p.slug.startsWith("features/") ? 0.8 : 0.6,
      })),
  ];
}
