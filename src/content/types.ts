/**
 * Content schema for every page on the PRL.gg marketing site.
 *
 * Every page in the site (except the homepage, which has its own bespoke
 * layout) is described by one `PageEntry`. The catch-all route renders it
 * through the template named in `template`.
 *
 * Accuracy rule: any statement about what PRL.gg *does* must be backed by a
 * capability id listed in `capabilities` (see ./capabilities.ts). Educational
 * statements about the wider industry are allowed, but must not be phrased as
 * PRL.gg functionality.
 */

export type CategoryKey =
  | "company"
  | "platform"
  | "url-shortening"
  | "slugs-destinations"
  | "analytics"
  | "utm-campaigns"
  | "qr-codes"
  | "security"
  | "organization"
  | "bulk"
  | "use-cases"
  | "industries"
  | "guides"
  | "resources"
  | "developers"
  | "pricing-contact"
  | "legal"
  | "additional"
  | "about"
  | "customers"
  | "library"
  | "business"
  | "corporate"
  | "trust"
  | "support"
  | "deals"
  | "ecosystem"
  | "reporting";

export type Template =
  | "feature" // a product capability page
  | "topic" // an explanatory page about one aspect of a capability
  | "use-case" // a job / channel / workflow
  | "industry" // a vertical
  | "guide" // a step-by-step how-to
  | "resource" // glossary-style or educational article
  | "developer" // future API / developer direction (never claims live API)
  | "company" // about, why, etc.
  | "legal"
  | "contact"
  | "hub" // lists child pages (features, use-cases, industries, ...)
  | "compare"; // generic, competitor-neutral comparison

export type SearchIntent = "informational" | "commercial" | "navigational" | "transactional";

/** Which interactive frontend demo (if any) is embedded on the page. */
export type DemoKey = "shortener" | "utm" | "qr" | "analytics" | "protection" | "bulk";

export interface Section {
  heading: string;
  /** One or more paragraphs. */
  body: string[];
  /** Optional bullet list rendered after the paragraphs. */
  bullets?: string[];
  /** Optional ordered steps (used heavily by guides). */
  steps?: { title: string; body: string }[];
  /** Optional callout rendered as a highlighted note. */
  note?: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface PageEntry {
  /** Route without leading slash, e.g. "product/url-shortening". */
  slug: string;
  category: CategoryKey;
  template: Template;
  /** The H1. */
  title: string;
  /** <title> — unique across the site, ideally ≤ 60 chars, without the " | PRL.gg" suffix (added automatically). */
  seoTitle: string;
  /** Meta description — unique, 120–160 chars. */
  description: string;
  /** Short label above the H1. */
  eyebrow: string;
  /** Lead paragraph under the H1 (1–3 sentences). */
  intro: string;
  /** Who the page is for. */
  audience: string;
  intent: SearchIntent;
  /** Verified capability ids from ./capabilities.ts that this page relies on. */
  capabilities: string[];
  /** Main body. 3–6 sections. */
  sections: Section[];
  /** 3–5 FAQs, unique to this page. */
  faqs: Faq[];
  /** Slugs of 3–5 related pages that exist in the inventory. */
  related: string[];
  demo?: DemoKey;
  /**
   * "verified" — everything on the page is grounded in the reference site.
   * "needs-client-input" — the page exists, but some facts must be supplied by
   * PRL.gg before launch (it says so on the page; see docs/content-gap-report.md).
   */
  status: "verified" | "needs-client-input";
  /** Set false only for pages that intentionally must not be indexed yet. */
  indexable?: boolean;
}
