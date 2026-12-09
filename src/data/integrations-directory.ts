import { getPage, hrefOf } from "@/content/registry";

/*
 * Integrations Directory data (/ecosystem/integrations).
 *
 * PRL.gg publishes no official third-party connectors (see the "ecosystem/integrations" content entry).
 * So every entry here is a real way PRL.gg connects with other tools today, and each one is an existing
 * page in the content registry: name = page title, summary = page description, href = page route.
 * This file only adds grouping (META). An entry whose page is missing is dropped, never invented.
 * Keywords are terms the source page itself uses, so search never surfaces a tool the page doesn't mention.
 */

/** How the connection works. Labels describe the mechanism only; none claims an official connector. */
export type IntegrationKind = "Copy & Paste" | "File" | "Built In" | "Extension" | "Future API";

export const KINDS: { id: IntegrationKind; blurb: string }[] = [
  { id: "Copy & Paste", blurb: "Short or profile links you paste into another app, like any URL." },
  { id: "File", blurb: "Files you move between PRL.gg and other tools: CSV/Excel uploads, exports, PNG/SVG QR codes." },
  { id: "Built In", blurb: "PRL.gg features whose output other tools can read, such as UTM tags and scan data." },
  { id: "Extension", blurb: "The official PRL.gg browser extension." },
  { id: "Future API", blurb: "No public API exists yet. These pages explain the position and how to register interest." },
];

export type CategoryId = "sharing" | "profiles" | "qr" | "files" | "analytics" | "browser" | "developers";

/** `icon` is a lucide-react icon name, resolved in the client component (no logos). */
export interface CategoryDef {
  id: CategoryId;
  name: string;
  blurb: string;
  icon: "Share2" | "UserRound" | "QrCode" | "FileSpreadsheet" | "ChartColumn" | "Puzzle" | "Code2";
}

export interface Meta {
  category: CategoryId;
  kind: IntegrationKind;
  keywords: string[];
  /** Position in the "Most Popular" order (1 first). Editorial ordering, not usage data. */
  popular?: number;
}

export interface DirectoryItem {
  slug: string;
  href: string;
  name: string;
  summary: string;
  audience: string;
  category: CategoryId;
  kind: IntegrationKind;
  keywords: string[];
  /** 0 when not ranked. */
  popular: number;
}

export const CATEGORIES: CategoryDef[] = [
  { id: "sharing", name: "Sharing & Messaging", blurb: "Short links in chats, email, SMS and social posts.", icon: "Share2" },
  { id: "profiles", name: "Social Profiles", blurb: "One profile page for every bio link.", icon: "UserRound" },
  { id: "qr", name: "QR Codes & Print", blurb: "PNG and SVG QR codes for design, print and websites.", icon: "QrCode" },
  { id: "files", name: "Spreadsheets & Files", blurb: "CSV and Excel in, link exports out.", icon: "FileSpreadsheet" },
  { id: "analytics", name: "UTM & Analytics Tools", blurb: "Campaign tags your analytics tool can read.", icon: "ChartColumn" },
  { id: "browser", name: "Browser Extension", blurb: "Shorten the page you are on.", icon: "Puzzle" },
  { id: "developers", name: "Developers & API", blurb: "What works in apps today and the API position.", icon: "Code2" },
];

/** Grouping only, keyed by content slug. Everything else comes from the page itself. */
export const META: Record<string, Meta> = {
  // Sharing & Messaging
  "features/link-sharing": { category: "sharing", kind: "Copy & Paste", keywords: ["whatsapp", "email", "sms", "instagram", "facebook", "linkedin", "newsletter", "share"], popular: 1 },
  "url-shortening/sharing-links-across-channels": { category: "sharing", kind: "Copy & Paste", keywords: ["whatsapp", "email", "sms", "instagram", "facebook", "linkedin", "channels"] },
  "use-cases/whatsapp-marketing": { category: "sharing", kind: "Copy & Paste", keywords: ["whatsapp", "messaging", "chat"], popular: 4 },
  "use-cases/email-campaigns": { category: "sharing", kind: "Copy & Paste", keywords: ["email", "newsletter"] },
  "url-shortening/short-links-for-sms": { category: "sharing", kind: "Copy & Paste", keywords: ["sms", "text message", "whatsapp"] },
  "use-cases/social-media-marketing": { category: "sharing", kind: "Copy & Paste", keywords: ["instagram", "facebook", "linkedin", "discord", "social"] },
  // Social Profiles
  "platform/profiles": { category: "profiles", kind: "Built In", keywords: ["bio", "profile", "link in bio"], popular: 6 },
  "profiles/social-icons-and-blocks": { category: "profiles", kind: "Built In", keywords: ["social icons", "bio", "profile"] },
  "url-shortening/short-links-in-social-bios": { category: "profiles", kind: "Copy & Paste", keywords: ["instagram", "bio", "link in bio", "social"] },
  // QR Codes & Print
  "features/qr-code-generator": { category: "qr", kind: "File", keywords: ["qr code", "png", "svg", "print", "download"], popular: 2 },
  "qr-codes/png-vs-svg": { category: "qr", kind: "File", keywords: ["qr code", "png", "svg", "print", "design"] },
  "developers/qr-codes-in-websites": { category: "qr", kind: "File", keywords: ["qr code", "html", "website", "png", "svg"] },
  "analytics/qr-scan-tracking": { category: "qr", kind: "Built In", keywords: ["qr code", "scans", "print", "analytics"] },
  // Spreadsheets & Files
  "features/bulk-link-creation": { category: "files", kind: "File", keywords: ["csv", "excel", "spreadsheet", "bulk"], popular: 3 },
  "bulk/csv-upload": { category: "files", kind: "File", keywords: ["csv", "excel", "spreadsheet", "upload", "bulk"] },
  "bulk/sample-file-and-column-guide": { category: "files", kind: "File", keywords: ["csv", "excel", "spreadsheet", "columns", "template"] },
  "bulk/importing-utm-places": { category: "files", kind: "File", keywords: ["csv", "excel", "utm", "spreadsheet"] },
  "organization/exporting-links": { category: "files", kind: "File", keywords: ["export", "spreadsheet", "download"] },
  "bulk/upload-history": { category: "files", kind: "Built In", keywords: ["csv", "upload", "bulk", "history"] },
  // UTM & Analytics Tools
  "features/utm-tracking": { category: "analytics", kind: "Built In", keywords: ["utm", "analytics", "campaign"], popular: 7 },
  "tools/utm-builder": { category: "analytics", kind: "Built In", keywords: ["utm", "campaign", "analytics"] },
  "utm/hide-long-utm-urls": { category: "analytics", kind: "Built In", keywords: ["utm", "campaign", "short link"] },
  // Browser Extension
  "features/browser-extension": { category: "browser", kind: "Extension", keywords: ["browser extension", "browser", "download"], popular: 5 },
  "guides/install-the-browser-extension": { category: "browser", kind: "Extension", keywords: ["browser extension", "browser", "install"] },
  // Developers & API
  "developers/short-links-in-apps": { category: "developers", kind: "Copy & Paste", keywords: ["android", "ios", "apps", "developers"] },
  "developers/link-creation-at-scale-today": { category: "developers", kind: "File", keywords: ["csv", "excel", "bulk", "developers", "api"] },
  "developers/api-roadmap": { category: "developers", kind: "Future API", keywords: ["api", "developers", "roadmap"], popular: 8 },
  "developers/register-api-interest": { category: "developers", kind: "Future API", keywords: ["api", "webhook", "developers"] },
};

export const DIRECTORY: DirectoryItem[] = Object.entries(META).flatMap(([slug, m]) => {
  const page = getPage(slug);
  if (!page) return [];
  return [{
    slug,
    href: hrefOf(slug),
    name: page.title,
    summary: page.description,
    audience: page.audience,
    category: m.category,
    kind: m.kind,
    keywords: m.keywords,
    popular: m.popular ?? 0,
  }];
});

/** Ranked entries, most popular first. */
export const POPULAR: DirectoryItem[] = DIRECTORY.filter((i) => i.popular > 0).sort((a, b) => a.popular - b.popular);

export function categoryName(id: string): string {
  return CATEGORIES.find((c) => c.id === id)?.name ?? id;
}

export function categoryCount(id: string): number {
  return DIRECTORY.filter((i) => i.category === id).length;
}

/** "0-9" for names starting with a digit, else the upper-case first letter. */
export function letterOf(name: string): string {
  const c = name.trim().charAt(0).toUpperCase();
  return /[0-9]/.test(c) ? "0-9" : c;
}

export const LETTERS: string[] = ["0-9", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

export function hasLetter(l: string): boolean {
  return DIRECTORY.some((i) => letterOf(i.name) === l);
}

/** Categories that have at least one entry (a category never renders empty). */
export const USED_CATEGORIES: CategoryDef[] = CATEGORIES.filter((c) => categoryCount(c.id) > 0);

/** Candidate "Top searches". The component shows only terms that return at least one result. */
export const SEARCH_TERMS = ["whatsapp", "qr code", "csv", "utm", "email", "excel", "svg", "instagram", "browser extension", "api", "sms", "link in bio"];
