/**
 * Fair Price Guarantee (/pricing/fair-price-guarantee): every rate, tier and country value lives here.
 *
 * STATUS: DRAFT. The owner has not yet confirmed that PRL.gg offers country-based discounts, and PRL.gg
 * publishes no plan names or prices (see capabilities.ts → "plans"). Until the owner approves:
 *   - DISCOUNTS_APPROVED stays false, so no percentage is shown anywhere ("Rate To Be Confirmed");
 *   - FAIR_PRICE_PUBLISHED stays false, so the page is noindex, out of sitemap.xml and shows a draft notice.
 * The tier bands below are SUGGESTED bands for the owner to confirm.
 *
 * GDP per capita comes from the World Bank (NY.GDP.PCAP.CD), saved in ./data/world-bank-gdp-per-capita.json.
 * Refresh it with: node --experimental-strip-types scripts/update-gdp.ts
 */
import gdp from "./data/world-bank-gdp-per-capita.json";

/** Owner approval of the discount percentages. While false, "Rate To Be Confirmed" replaces every percentage. */
export const DISCOUNTS_APPROVED = false;

/** Owner approval of the policy as a whole (including legal review). While false: noindex, no sitemap entry, draft notice. */
export const FAIR_PRICE_PUBLISHED = false;

export type TierId = "standard" | "tier-1" | "tier-2" | "tier-3" | "review";

export interface Tier {
  id: TierId;
  label: string;
  /** Inclusive lower bound of GDP per capita (US$); null for the review tier. */
  minGdp: number | null;
  /** Exclusive upper bound; null when open-ended. */
  maxGdp: number | null;
  /** Discount in percent. null = decided case by case. Placeholder values are never shown until DISCOUNTS_APPROVED. */
  discount: number | null;
}

/** Suggested bands (owner to confirm). Discounts for tiers 1–3 are unknown, so they are 0 placeholders kept hidden. */
export const TIERS: Tier[] = [
  { id: "standard", label: "Standard", minGdp: 30000, maxGdp: null, discount: 0 },
  { id: "tier-1", label: "Tier 1", minGdp: 12000, maxGdp: 30000, discount: null },
  { id: "tier-2", label: "Tier 2", minGdp: 4000, maxGdp: 12000, discount: null },
  { id: "tier-3", label: "Tier 3", minGdp: null, maxGdp: 4000, discount: null },
  { id: "review", label: "Individual Review", minGdp: null, maxGdp: null, discount: null },
];

export const tierById = (id: TierId) => TIERS.find((t) => t.id === id)!;

export function tierFor(gdpPerCapita: number | null): TierId {
  if (gdpPerCapita == null) return "review";
  if (gdpPerCapita >= 30000) return "standard";
  if (gdpPerCapita >= 12000) return "tier-1";
  if (gdpPerCapita >= 4000) return "tier-2";
  return "tier-3";
}

export interface CountryRow {
  name: string;
  /** ISO 3166-1 alpha-2 */
  code: string;
  /** ISO 3166-1 alpha-3 (shown in the table) */
  code3: string;
  region: string;
  gdpPerCapita: number | null;
  /** Year of the GDP value. */
  year: number | null;
  tier: TierId;
}

export const COUNTRIES: CountryRow[] = gdp.countries.map((c) => ({ ...c, tier: tierFor(c.gdpPerCapita) }));

export const GDP_SOURCE = {
  source: gdp.source,
  indicator: gdp.indicator,
  indicatorName: gdp.indicatorName,
  url: gdp.url,
  fetchedAt: gdp.fetchedAt,
  /** Most common data year across countries. */
  dataYear: (() => {
    const n = new Map<number, number>();
    for (const c of gdp.countries) if (c.year) n.set(c.year, (n.get(c.year) ?? 0) + 1);
    return [...n.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  })(),
};

/** Text for a tier's rate, honouring DISCOUNTS_APPROVED. */
export function rateText(t: Tier): string {
  if (t.id === "review") return "Case By Case";
  if (t.id === "standard") return "List Price";
  if (!DISCOUNTS_APPROVED || t.discount == null) return "Rate To Be Confirmed";
  return `${t.discount}% Off`;
}
