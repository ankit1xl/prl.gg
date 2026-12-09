/**
 * Awards & recognition for PRL.gg (/about/awards). Single source of truth for the page.
 *
 * RULE: add an entry to `verifiedAwards` only when the award has really been issued and can be checked:
 * exact title, issuer, year and a public proof link. Owner confirmed on 2026-12-09: no awards yet.
 * `recognitionPlatforms` are review platforms where PRL.gg MAY be reviewed in future. They are not awards
 * and carry no rating; no outbound links and no trademarked logos (text monograms only).
 */

export interface Recognition {
  id: string;
  status: "verified" | "potential";
  /** Issuing organisation or platform name. */
  platform: string;
  /** Two-letter monogram shown in the medallion. */
  mark: string;
  /** Award title (verified) or badge title (potential). */
  title: string;
  category: string;
  description: string;
  /** Verified awards only. */
  year?: number;
  /** Verified awards only: public page where the award can be checked. */
  proofUrl?: string;
}

/** PRL.gg's type of business, used in category text. */
export const BUSINESS_CATEGORY = "Link Management";

/** Verified awards. Empty until an award is issued and can be verified. */
export const verifiedAwards: Recognition[] = [];

/** Review platforms where customers may review PRL.gg in future (no ratings verified). */
export const recognitionPlatforms: Recognition[] = [
  { id: "g2", status: "potential", platform: "G2", mark: "G2", title: "Software Reviews", category: BUSINESS_CATEGORY, description: "A peer review marketplace where verified users rate B2B software." },
  { id: "capterra", status: "potential", platform: "Capterra", mark: "Ca", title: "Software Reviews", category: BUSINESS_CATEGORY, description: "A software directory with user reviews to help businesses compare tools." },
  { id: "getapp", status: "potential", platform: "GetApp", mark: "GA", title: "Software Reviews", category: BUSINESS_CATEGORY, description: "A business app discovery site with user reviews and comparisons." },
  { id: "software-advice", status: "potential", platform: "Software Advice", mark: "SA", title: "Software Reviews", category: BUSINESS_CATEGORY, description: "A software review and advisory platform for business buyers." },
  { id: "clutch", status: "potential", platform: "Clutch", mark: "Cl", title: "B2B Service Reviews", category: BUSINESS_CATEGORY, description: "A B2B ratings and reviews platform based on verified client interviews." },
  { id: "goodfirms", status: "potential", platform: "GoodFirms", mark: "GF", title: "B2B Service Reviews", category: BUSINESS_CATEGORY, description: "A research and review platform for service providers and software." },
  { id: "designrush", status: "potential", platform: "DesignRush", mark: "DR", title: "Agency Directory", category: BUSINESS_CATEGORY, description: "A B2B marketplace that lists and ranks agencies by service." },
];

/** Kinds of recognition PRL.gg is working towards. None have been awarded. */
export const recognitionThemes: { title: string; description: string; platforms: string[] }[] = [
  { title: "Industry Awards", description: "Independent industry programmes that recognise link management software.", platforms: ["G2", "Clutch"] },
  { title: "Best Service Provider", description: "Recognition earned through verified client feedback on delivery and support.", platforms: ["Clutch", "GoodFirms"] },
  { title: "Best Link Management Company", description: "Category listings for link management providers.", platforms: ["DesignRush", "Clutch"] },
  { title: "B2B Service Excellence", description: "Signals of consistent quality for business customers.", platforms: ["Clutch", "GoodFirms"] },
  { title: "Customer Choice Awards", description: "Recognition driven by what real users say in public reviews.", platforms: ["Capterra", "GetApp", "Software Advice"] },
  { title: "Industry Rankings", description: "Category rankings that compare providers on public review data.", platforms: ["G2", "DesignRush"] },
  { title: "Software & Platform Review Recognition", description: "Badges awarded by software review platforms to well reviewed products.", platforms: ["G2", "Capterra", "GetApp"] },
];
