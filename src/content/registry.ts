import { ECOSYSTEM } from "@/lib/ecosystem";
import { inventory } from "./inventory";
import { pages } from "./pages";
import type { CategoryKey, PageEntry } from "./types";

const bySlug = new Map(pages.map((p) => [p.slug, p]));
const categoryOf = new Map<string, CategoryKey>();
for (const c of inventory) for (const [slug] of c.rows) categoryOf.set(slug, c.key);

export const allPages = pages;

export function getPage(slug: string): PageEntry | undefined {
  return bySlug.get(slug);
}

export function hrefOf(slug: string) {
  return slug ? `/${slug}` : "/";
}

export function getCategory(key: CategoryKey) {
  return inventory.find((c) => c.key === key)!;
}

/** Child listing for hub pages. */
export function getHubChildren(slug: string): { label: string; items: PageEntry[] }[] {
  const group = (keys: CategoryKey[]) =>
    keys.map((k) => {
      const c = getCategory(k);
      return { label: c.label, items: c.rows.map(([s]) => bySlug.get(s)).filter((p): p is PageEntry => !!p && p.slug !== slug) };
    });
  switch (slug) {
    case "product":
      return group(["url-shortening", "slugs-destinations", "analytics", "utm-campaigns", "qr-codes", "security", "organization", "bulk", "additional"]).map((g) => ({
        ...g,
        items: g.items.filter((p) => p.template === "feature"),
      }));
    case "use-cases":
      return group(["use-cases"]);
    case "industries":
      return group(["industries"]);
    case "platform":
      return group(["platform"]);
    case "resources":
      return group(["guides", "resources"]);
    case "developers":
      return group(["developers"]);
    case "solutions":
      return group(["use-cases", "industries"]);
    case "customers":
      return group(["customers"]);
    case "guides":
      return group(["guides"]);
    case "blog":
      // Every explainer-style article across the site.
      return [{ label: "Articles", items: pages.filter((p) => p.template === "resource" && p.indexable !== false) }];
    case "insights":
      return [
        { label: "Comparisons", items: pages.filter((p) => p.template === "compare") },
        { label: "Analysis", items: pages.filter((p) => p.template === "resource" && (p.category === "analytics" || p.category === "resources") && p.slug !== "resources/faq") },
      ];
    case "trust":
      return group(["trust"]);
    case "legal":
      return group(["legal"]);
    case "deals":
      return group(["deals"]);
    case "ecosystem": {
      const pick = (label: string, names: readonly string[]) => ({
        label,
        items: names.map((n) => bySlug.get(`ecosystem/${n}`)).filter((p): p is PageEntry => !!p),
      });
      return [
        pick("Customer Ecosystem", ECOSYSTEM.customer),
        pick("Business Ecosystem", ECOSYSTEM.business),
        pick("Technology Ecosystem", ECOSYSTEM.technology),
        pick("Corporate & Governance", ECOSYSTEM.corporate),
      ];
    }
    case "site-map":
      return inventory.map((c) => ({
        label: c.label,
        items: c.rows.map(([s]) => bySlug.get(s)).filter((p): p is PageEntry => !!p && p.slug !== "site-map"),
      }));
    default:
      return [];
  }
}

export function getBreadcrumbs(page: PageEntry): { name: string; href: string }[] {
  const crumbs = [{ name: "Home", href: "/" }];
  const cat = getCategory(page.category);
  if (cat.parent && cat.parent !== page.slug) {
    const parent = bySlug.get(cat.parent);
    if (parent) crumbs.push({ name: parent.title, href: hrefOf(parent.slug) });
  }
  crumbs.push({ name: page.title, href: hrefOf(page.slug) });
  return crumbs;
}

export function categoryOfSlug(slug: string) {
  return categoryOf.get(slug);
}
