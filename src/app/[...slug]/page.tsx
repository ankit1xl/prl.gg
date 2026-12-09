import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarClock, Globe2, LogIn, Rocket } from "lucide-react";
import { allPages, getBreadcrumbs, getHubChildren, getPage } from "@/content/registry";
import type { PageEntry } from "@/content/types";
import { PageJourney } from "@/components/page/PageJourney";
import { site } from "@/lib/site";
import { Demo } from "@/components/demos";
import { Breadcrumbs, ContentSection, CtaBand, FaqList, HubListing, RelatedPages, SiteMapListing, StatusNotice, categoryIcon } from "@/components/page/blocks";
import { ComparisonTable } from "@/components/page/ComparisonTable";
import { ContactForm } from "@/components/page/ContactForm";
import { HeroMockup } from "@/components/page/HeroMockup";
import { JsonLd } from "@/components/seo/JsonLd";
import { TypeText } from "@/components/ui/TypeText";
import { Tilt3D } from "@/components/ui/Tilt3D";
import { META } from "@/data/integrations-directory";


/** Standalone pages (own app/ routes, outside the content inventory) listed on the site map. */
const SITE_MAP_EXTRAS = {
  label: "Overview & Policies",
  items: [
    { slug: "prl", title: "PRL.gg Overview" },
    { slug: "ama", title: "Ask Me Anything (AMA)" },
    { slug: "pricing/fair-price-guarantee", title: "Fair Price Guarantee (Draft)" },
  ],
};

/** Inventory slugs served by their own app/ route instead of this catch-all. */
const OWN_ROUTE = new Set(["about/awards", "ecosystem/integrations"]);

/** Pages listed in the Integrations Directory link back to it first in their "Related" row. */
const INTEGRATIONS = "ecosystem/integrations";

export function generateStaticParams() {
  return allPages.filter((p) => !OWN_ROUTE.has(p.slug)).map((p) => ({ slug: p.slug.split("/") }));
}

function resolve(slug: string[]) {
  return getPage(slug.map(decodeURIComponent).join("/"));
}

export async function generateMetadata({ params }: PageProps<"/[...slug]">): Promise<Metadata> {
  const page = resolve((await params).slug);
  if (!page) return {};
  const url = `/${page.slug}`;
  return {
    title: page.seoTitle,
    description: page.description,
    alternates: { canonical: url },
    robots: page.indexable === false ? { index: false, follow: true } : undefined,
    openGraph: { type: "article", url, title: `${page.seoTitle} | PRL.gg`, description: page.description, siteName: "PRL.gg", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PRL.gg | Personal Redirect Link" }] },
    twitter: { card: "summary_large_image", title: `${page.seoTitle} | PRL.gg`, description: page.description, images: ["/og-image.png"] },
  };
}

const CONTACT_FORM_PAGES: Record<string, string> = {
  contact: "sales",
  "contact/sales": "sales",
  "contact/media": "other",
  "contact/partners": "partnership",
  "bulk-and-api-enquiries": "bulk-api",
  "support/contact": "support",
  "partners/become-a-partner": "partnership",
  "vendors/become-a-vendor": "other",
  "affiliates/join": "partnership",
  feedback: "other",
  "feedback/complaints": "support",
};

export default async function Page({ params }: PageProps<"/[...slug]">) {
  const page = resolve((await params).slug);
  if (!page) notFound();

  const relatedSlugs = page.slug in META ? [INTEGRATIONS, ...page.related.filter((s) => s !== INTEGRATIONS)] : page.related;
  const related = relatedSlugs.map(getPage).filter((p): p is PageEntry => !!p).slice(0, 4);
  const crumbs = getBreadcrumbs(page);
  const Icon = categoryIcon[page.category];
  const article = !["hub", "legal", "contact"].includes(page.template);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": page.template === "guide" ? "HowTo" : "WebPage",
          name: page.title,
          description: page.description,
          url: `${site.url}/${page.slug}`,
          isPartOf: { "@type": "WebSite", name: "PRL.gg", url: site.url },
          ...(page.template === "guide"
            ? { step: page.sections.flatMap((s) => s.steps ?? []).map((st, i) => ({ "@type": "HowToStep", position: i + 1, name: st.title, text: st.body })) }
            : {}),
        }}
      />

      {/* Hero */}
      <section className={`relative overflow-hidden border-b border-line ${page.template === "feature" ? "bg-surface" : "bg-offwhite"}`}>
        <div className="aurora" aria-hidden />
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="container-x relative py-8 sm:py-12 lg:py-16">
          <Breadcrumbs items={crumbs} />
          <div className="mt-6 grid grid-cols-1 items-center gap-8 sm:mt-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
            <div className="min-w-0">
              <p className="eyebrow"><Icon className="size-3.5" aria-hidden /> {page.eyebrow}</p>
              <h1 className="mt-4 text-[34px] font-extrabold leading-[1.08] sm:text-5xl lg:text-[52px]"><TypeText text={page.title} /></h1>
              <p className="mt-4 text-lg leading-relaxed text-ink-500 sm:mt-5 sm:text-xl">{page.intro}</p>
              <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
                {page.template === "contact" ? (
                  <a href={site.links.bookCall} className="btn-primary">Book A Call <CalendarClock className="size-4" aria-hidden /></a>
                ) : (
                  <a href={site.links.signup} className="btn-primary">Create A Short Link <ArrowRight className="size-4" aria-hidden /></a>
                )}
                <a href={page.template === "contact" ? site.links.signup : site.links.bookCall} className="btn-ghost">
                  {page.template === "contact" ? "Get Started" : "Talk To Sales"}
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full min-w-0 max-w-md pr-5 pb-5 sm:pr-8 lg:max-w-none">
              <Tilt3D max={9} className="relative">
                {/* Stacked panels behind the mockup give it real depth */}
                <div aria-hidden className="absolute inset-0 rounded-[var(--radius-card)] border border-line bg-surface/50" style={{ transform: "translateZ(-90px) translate(30px, 30px)" }} />
                <div aria-hidden className="absolute inset-0 rounded-[var(--radius-card)] border border-line bg-surface/70" style={{ transform: "translateZ(-45px) translate(15px, 15px)" }} />
                <div className="relative"><HeroMockup page={page} /></div>
                <span className="glass-dark absolute -top-4 right-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-white sm:-right-3 lg:right-0" style={{ transform: "translateZ(80px) translateX(calc(var(--tx, 0) * -14px))" }}>
                  <Icon className="size-3.5 text-gold-400" aria-hidden /> {page.eyebrow}
                </span>
                <span className="glass absolute -bottom-3 left-4 hidden items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ink-900 sm:inline-flex" style={{ transform: "translateZ(60px) translateX(calc(var(--tx, 0) * -10px))" }}>
                  <span className="size-2 animate-pulse rounded-full bg-emerald-500" /> PRL.gg
                </span>
              </Tilt3D>
            </div>
          </div>
        </div>
      </section>

      {page.template === "contact" && CONTACT_FORM_PAGES[page.slug] && (
        <section className="border-b border-line bg-surface py-10 sm:py-16" aria-labelledby="contact-form-title">
          <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
            <div className="min-w-0">
              <h2 id="contact-form-title" className="text-3xl font-extrabold sm:text-4xl"><TypeText text={"Send Us A Message"} /></h2>
              <p className="mt-3 max-w-2xl text-ink-500">Tell us what you need and the right person will reply.</p>
              <div className="mt-6"><ContactForm defaultTopic={CONTACT_FORM_PAGES[page.slug]} /></div>
            </div>
            <aside className="space-y-4">
              <ContactCard icon={CalendarClock} title="Book A Call With Sales" body="Pick a time or meet now on Google Meet." href={site.links.bookCall} cta="Book A Call" />
              <ContactCard icon={Rocket} title="Create An Account" body="Sign up and create your first Personal Redirect Link." href={site.links.signup} cta="Get Started" />
              <ContactCard icon={LogIn} title="Already A Customer?" body="Log in and open Support to send a request and follow its status." href={site.links.login} cta="Log In" />
            </aside>
          </div>
        </section>
      )}

      {page.demo && (
        <section className="bg-offwhite py-10 sm:py-16" aria-label="Interactive preview">
          <div className="container-x">
            <Demo name={page.demo} />
          </div>
        </section>
      )}

      <PageJourney page={page} />

      <div className="container-x py-10 sm:py-16">
        {page.status === "needs-client-input" && <div className="mb-8 max-w-3xl sm:mb-10"><StatusNotice /></div>}

        {article ? (
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
            <article className="min-w-0">
              {page.sections.map((s, i) => <ContentSection key={s.heading} s={s} index={i} numbered={page.template === "guide"} />)}
              {page.slug === "compare/traditional-url-shortener" && <div className="py-6"><ComparisonTable /></div>}
            </article>
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-6">
                <nav aria-label="On this page" className="rounded-2xl border border-line bg-surface p-5">
                  <p className="text-xs font-semibold tracking-wider text-ink-400 uppercase">On This Page</p>
                  <ul className="mt-3 space-y-2 text-sm">
                    {page.sections.map((s) => (
                      <li key={s.heading}>
                        <a className="text-ink-700 hover:text-emerald-700" href={`#${s.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}>{s.heading}</a>
                      </li>
                    ))}
                    {page.faqs.length > 0 && <li><a className="text-ink-700 hover:text-emerald-700" href="#faq-title">FAQ</a></li>}
                  </ul>
                </nav>
                <div className="rounded-2xl bg-forest-900 p-5 text-white">
                  <p className="font-display text-lg font-bold">Try It In PRL.gg</p>
                  <p className="mt-1 text-sm text-mist/75">Shorten, customise, track and protect your links.</p>
                  <a href={site.links.signup} className="btn-gold mt-4 w-full !py-2.5">Get Started</a>
                </div>
              </div>
            </aside>
          </div>
        ) : page.template === "contact" ? (
          CONTACT_FORM_PAGES[page.slug] ? (
            <div className="max-w-3xl">
              {page.sections.map((s, i) => <ContentSection key={s.heading} s={s} index={i} />)}
            </div>
          ) : (
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_420px]">
              <div className="min-w-0">
                {page.sections.map((s, i) => <ContentSection key={s.heading} s={s} index={i} />)}
              </div>
              <aside className="space-y-4">
                <ContactCard icon={CalendarClock} title="Book A Call With Sales" body="Pick a time or meet now on Google Meet." href={site.links.bookCall} cta="Book A Call" />
                <ContactCard icon={Rocket} title="Create An Account" body="Sign up and create your first Personal Redirect Link." href={site.links.signup} cta="Get Started" />
                <ContactCard icon={LogIn} title="Already A Customer?" body="Log in and open Support to send a request and follow its status." href={site.links.login} cta="Log In" />
                {page.slug === "pricing" && (
                  <ContactCard icon={Globe2} title="Fair Price Guarantee" body="A proposed country-based pricing approach, linked to World Bank GDP per capita. Rates are still to be confirmed." href="/pricing/fair-price-guarantee" cta="See The Draft Policy" />
                )}
              </aside>
            </div>
          )
        ) : page.template === "legal" ? (
          <article className="mx-auto max-w-3xl">
            {page.sections.map((s, i) => <ContentSection key={s.heading} s={s} index={i} />)}
          </article>
        ) : (
          <>
            <div className="max-w-3xl">
              {page.sections.map((s, i) => <ContentSection key={s.heading} s={s} index={i} />)}
            </div>
            <div className="mt-12">
              {page.slug === "site-map" ? <SiteMapListing groups={[...getHubChildren(page.slug), SITE_MAP_EXTRAS]} /> : <HubListing groups={getHubChildren(page.slug)} />}
            </div>
          </>
        )}

        {/* FAQ: centred on every page type */}
        <FaqList faqs={page.faqs} />
      </div>

      <RelatedPages pages={related} />
      {page.template !== "legal" && <CtaBand />}
    </>
  );
}

function ContactCard({ icon: I, title, body, href, cta }: { icon: typeof LogIn; title: string; body: string; href: string; cta: string }) {
  return (
    <div className="card flex gap-4 p-5">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><I className="size-5" aria-hidden /></span>
      <div>
        <h2 className="text-base font-bold"><TypeText text={title} /></h2>
        <p className="mt-1 text-sm text-ink-500">{body}</p>
        <a href={href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:underline">{cta} <ArrowRight className="size-4" aria-hidden /></a>
      </div>
    </div>
  );
}
