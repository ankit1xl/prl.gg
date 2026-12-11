import { inventory } from "@/content/inventory";
import { allPages, getPage, hrefOf } from "@/content/registry";

/** Minimal, serialisable page record used by site search and /explore. */
export interface SearchPage {
  title: string;
  href: string;
  section: string;
}

export interface SearchGroup {
  label: string;
  pages: SearchPage[];
}

// Every entry must be a real page slug (getStartHere drops unknown slugs silently).
const START_HERE = ["product", "how-it-works", "ecosystem/integrations", "pricing", "product/link-security", "contact"];

/** Every page, grouped by inventory section, in inventory order. */
export function getSearchGroups(): SearchGroup[] {
  const seen = new Set<string>();
  const groups: SearchGroup[] = [];
  for (const c of inventory) {
    const pages: SearchPage[] = [];
    for (const [slug, h1] of c.rows) {
      if (seen.has(slug)) continue;
      const page = getPage(slug);
      if (!page && slug !== "") continue;
      seen.add(slug);
      pages.push({ title: slug === "" ? "Home" : page?.title ?? h1, href: hrefOf(slug), section: c.label });
    }
    if (pages.length) groups.push({ label: c.label, pages });
  }
  const rest = allPages.filter((p) => !seen.has(p.slug)).map((p) => ({ title: p.title, href: hrefOf(p.slug), section: "More" }));
  if (rest.length) groups.push({ label: "More", pages: rest });
  // The directory itself is always reachable.
  groups[0]?.pages.push({ title: "Explore", href: "/explore", section: groups[0].label });
  return groups;
}

export function getStartHere(): SearchPage[] {
  return START_HERE.map(getPage)
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map((p) => ({ title: p.title, href: hrefOf(p.slug), section: "Start Here" }));
}
