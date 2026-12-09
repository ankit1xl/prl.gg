import type { Metadata } from "next";
import "@/styles/premium-kit.css";
import "./prl.css";
import { PrlLanding } from "@/components/landing/prl/PrlLanding";
import { FaqList } from "@/components/page/blocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { HOME_FAQS } from "@/content/home-faqs";
import { getPage } from "@/content/registry";
import { site } from "@/lib/site";

const description =
  "See everything PRL.gg does on one page: short branded links, custom slugs, QR codes, UTM parameters, link analytics, passwords, expiry dates and campaigns.";

export const metadata: Metadata = {
  title: "PRL.gg Overview: Short Links, Smarter Redirects, Total Control",
  description,
  alternates: { canonical: "/prl" },
  openGraph: { url: "/prl", title: "PRL.gg Overview | Short Links, Smarter Redirects, Total Control", description },
};

/* FAQ answers come from existing content only: the home page FAQs plus the pricing page's answers about cost. */
const PRICING_QUESTIONS = ["How Much Does PRL.gg Cost?", "Are Plan Names Published?"];

/** Cached so the year is computed at build/revalidation time, not during each prerender. */
async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function PrlOverviewPage() {
  const pricingFaqs = (getPage("pricing")?.faqs ?? []).filter((f) => PRICING_QUESTIONS.includes(f.q));
  const faqs = [...HOME_FAQS, ...pricingFaqs];
  const year = await copyrightYear();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "PRL.gg Overview", item: `${site.url}/prl` },
          ],
        }}
      />
      <PrlLanding year={year} faq={<FaqList faqs={faqs} title="Questions About PRL.gg" />} />
    </>
  );
}
