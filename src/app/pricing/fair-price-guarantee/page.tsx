import type { Metadata } from "next";
import "@/styles/premium-kit.css";
import "./fair-price.css";
import { FairPrice } from "@/components/fair-price/FairPrice";
import { FAIR_PRICE_PUBLISHED } from "@/content/fair-price";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

const description =
  "PRL.gg's proposed Fair Price Guarantee: country-based pricing linked to World Bank GDP per capita. Find your country's tier; rates are still to be confirmed.";

export const metadata: Metadata = {
  title: "Fair Price Guarantee",
  description,
  alternates: { canonical: "/pricing/fair-price-guarantee" },
  // Draft policy: kept out of search results until the owner approves it (FAIR_PRICE_PUBLISHED).
  robots: FAIR_PRICE_PUBLISHED ? undefined : { index: false, follow: true },
  openGraph: { url: "/pricing/fair-price-guarantee", title: "Fair Price Guarantee | PRL.gg", description },
};

export default function FairPriceGuaranteePage() {
  return (
    // data-section/data-in/data-no-motion: this page runs its own animations, so the site-wide motion layer leaves it alone.
    <div className="ls-page fp-page" data-section="" data-in="" data-no-motion="">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Pricing", item: `${site.url}/pricing` },
            { "@type": "ListItem", position: 3, name: "Fair Price Guarantee", item: `${site.url}/pricing/fair-price-guarantee` },
          ],
        }}
      />
      <FairPrice />
    </div>
  );
}
