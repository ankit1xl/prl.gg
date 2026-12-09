import { inventory } from "@/content/inventory";
import type { CategoryKey } from "@/content/types";

/**
 * Which top-level header menu is highlighted for a page. The homepage (/) maps
 * to "Home"; every other page maps to at most one menu.
 */
type MenuLabel = "Home" | "Product" | "Solutions" | "Resources" | "Company" | "Ecosystem" | "Deals" | "Pricing";

const BY_CATEGORY: Record<CategoryKey, MenuLabel> = {
  platform: "Product",
  "url-shortening": "Product",
  "slugs-destinations": "Product",
  analytics: "Product",
  "utm-campaigns": "Product",
  "qr-codes": "Product",
  security: "Product",
  organization: "Product",
  bulk: "Product",
  additional: "Product",
  "use-cases": "Solutions",
  industries: "Solutions",
  guides: "Resources",
  resources: "Resources",
  library: "Resources",
  developers: "Resources",
  company: "Company",
  about: "Company",
  customers: "Company",
  business: "Company",
  corporate: "Company",
  trust: "Company",
  support: "Company",
  legal: "Company",
  reporting: "Company",
  "pricing-contact": "Company",
  ecosystem: "Ecosystem",
  deals: "Deals",
};

/** Pages in the "company" category that belong to a different menu. */
const BY_SLUG: Record<string, MenuLabel> = {
  features: "Product",
  products: "Product",
  services: "Product",
  "how-it-works": "Product",
  "compare/traditional-url-shortener": "Product",
  "use-cases": "Solutions",
  industries: "Solutions",
  solutions: "Solutions",
  "whats-new": "Resources",
  explore: "Resources",
  pricing: "Pricing",
};

const categoryOf = new Map<string, CategoryKey>();
for (const c of inventory) for (const [slug] of c.rows) categoryOf.set(slug, c.key);

export function activeMenuFor(pathname: string): MenuLabel | null {
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  if (!slug) return "Home"; // only the site root highlights "Home"
  if (BY_SLUG[slug]) return BY_SLUG[slug]; // includes non-inventory pages such as /explore
  const cat = categoryOf.get(slug);
  return cat ? BY_CATEGORY[cat] : null;
}
