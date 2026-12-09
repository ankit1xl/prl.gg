import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Puzzle } from "lucide-react";
import { getBreadcrumbs, getPage } from "@/content/registry";
import { Breadcrumbs, CtaBand, FaqList } from "@/components/page/blocks";
import { IntegrationsDirectory } from "@/components/IntegrationsDirectory";
import { JsonLd } from "@/components/seo/JsonLd";
import { TypeText } from "@/components/ui/TypeText";
import { site } from "@/lib/site";
import { DIRECTORY, KINDS, LETTERS, SEARCH_TERMS, USED_CATEGORIES } from "@/data/integrations-directory";

/* Integrations Directory. Upgrades the existing /ecosystem/integrations route in place (served here instead of
   the [...slug] catch-all; see OWN_ROUTE there). /integrations, /apps and /apps-directory redirect here
   (next.config.ts); integrations.prl.gg is rewritten here by the proxy. Every entry links to an existing page. */

const SLUG = "ecosystem/integrations";
const PATH = `/${SLUG}`;
const COUNT = DIRECTORY.length;
const title = `Integrations Directory: ${COUNT} Ways PRL.gg Connects`;
const description = `Browse ${COUNT} ways PRL.gg works with the tools you use: WhatsApp, email, CSV and Excel files, PNG/SVG QR codes and UTM analytics. No official connectors yet.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    title: `${title} | PRL.gg`,
    description,
    siteName: "PRL.gg",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PRL.gg | Personal Redirect Link" }],
  },
  twitter: { card: "summary_large_image", title: `${title} | PRL.gg`, description, images: ["/og-image.png"] },
};

export default function IntegrationsPage() {
  const page = getPage(SLUG);
  if (!page) notFound();
  const crumbs = getBreadcrumbs(page);
  const categoryTotal = USED_CATEGORIES.length;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site.url}${c.href === "/" ? "" : c.href}` })),
            },
            {
              "@type": "CollectionPage",
              "@id": `${site.url}${PATH}`,
              url: `${site.url}${PATH}`,
              name: "PRL.gg Integrations",
              description,
              isPartOf: { "@type": "WebSite", name: "PRL.gg", url: site.url },
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: COUNT,
                itemListElement: DIRECTORY.map((d, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: d.name,
                  url: `${site.url}${d.href}`,
                  description: d.summary,
                })),
              },
            },
          ],
        }}
      />

      <section className="relative overflow-hidden border-b border-line bg-offwhite">
        <div className="aurora" aria-hidden />
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="container-x relative py-8 sm:py-12 lg:py-14">
          <Breadcrumbs items={crumbs} />
          <div className="mx-auto mt-6 max-w-3xl text-center sm:mt-8">
            <p className="eyebrow"><Puzzle className="size-3.5" aria-hidden /> integrations.prl.gg</p>
            <h1 className="mt-4 text-[34px] font-extrabold leading-[1.08] sm:text-5xl lg:text-[52px]"><TypeText text="PRL.gg Integrations" /></h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-500 sm:mt-5 sm:text-xl">
              {COUNT} ways PRL.gg works with the tools you already use, in {categoryTotal} categories, each explained on its own page.
              PRL.gg does not publish official connectors for third-party apps yet, so apart from the PRL.gg browser extension
              there is nothing to install: links, files and UTM tags do the connecting.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-offwhite" aria-label="Integrations directory">
        <IntegrationsDirectory
          items={DIRECTORY}
          categories={USED_CATEGORIES}
          kinds={KINDS.filter((k) => DIRECTORY.some((d) => d.kind === k.id))}
          letters={LETTERS}
          searchTerms={SEARCH_TERMS}
          productName="PRL.gg"
        />
      </section>

      <section className="border-t border-line bg-surface">
        <div className="container-x">
          <FaqList faqs={page.faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
