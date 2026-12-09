import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, Boxes, Building2, ChevronRight, Code2, FileText, FolderKanban, Handshake, Heart, Info, Landmark, Layers, LifeBuoy, Link2, Lock, Mail, Megaphone, Network, Newspaper, QrCode, ShieldCheck, Sparkles, Tag, Tags, Upload, Users } from "lucide-react";
import type { CategoryKey, Faq, PageEntry, Section } from "@/content/types";
import { hrefOf } from "@/content/registry";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAccordion } from "./FaqAccordion";
import { toTitleCase } from "@/lib/text";
import { TypeText } from "@/components/ui/TypeText";

export const categoryIcon: Record<CategoryKey, typeof Link2> = {
  company: Sparkles,
  platform: Layers,
  "url-shortening": Link2,
  "slugs-destinations": Tags,
  analytics: BarChart3,
  "utm-campaigns": FolderKanban,
  "qr-codes": QrCode,
  security: Lock,
  organization: Boxes,
  bulk: Upload,
  "use-cases": Users,
  industries: Building2,
  guides: BookOpen,
  resources: FileText,
  developers: Code2,
  "pricing-contact": Mail,
  legal: FileText,
  additional: Sparkles,
  about: Heart,
  customers: Users,
  library: Newspaper,
  business: Handshake,
  corporate: Landmark,
  trust: ShieldCheck,
  support: LifeBuoy,
  deals: Tag,
  ecosystem: Network,
  reporting: Megaphone,
};

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-xs text-ink-500">
        <ol className="flex flex-wrap items-center gap-1">
          {items.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="size-3.5 text-ink-400" aria-hidden />}
              {i === items.length - 1 ? (
                <span aria-current="page" className="font-medium text-ink-700">{c.name}</span>
              ) : (
                <Link href={c.href} className="hover:text-emerald-700">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site.url}${c.href === "/" ? "/" : c.href}` })),
        }}
      />
    </>
  );
}

export function SectionHeading({ eyebrow, title, intro, center = false }: { eyebrow?: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl"><TypeText text={toTitleCase(title)} /></h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-ink-500">{intro}</p>}
    </div>
  );
}

export function StatusNotice() {
  return (
    <div className="flex gap-3 rounded-2xl border border-gold-400/50 bg-gold-100 p-4 text-sm text-gold-700" role="note">
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
      <p>
        Some details on this page haven&apos;t been published by PRL.gg yet. They&apos;ll be added here once confirmed. For anything you need now,{" "}
        <a href={site.links.bookCall} className="font-semibold underline">book a call with the PRL.gg team</a>.
      </p>
    </div>
  );
}

export function ContentSection({ s, index, numbered }: { s: Section; index: number; numbered?: boolean }) {
  const anchor = s.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return (
    <section id={anchor} className="scroll-mt-24 border-t border-line py-8 first:border-t-0 first:pt-0 sm:py-10">
      <h2 className="flex items-baseline gap-3 text-2xl font-extrabold sm:text-[28px]">
        {numbered && <span className="font-mono text-sm font-bold text-gold-600">{String(index + 1).padStart(2, "0")}</span>}
        <TypeText text={s.heading} />
      </h2>
      <div className="prose-prl mt-4 max-w-none text-[17px]">
        {s.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      {s.bullets && s.bullets.length > 0 && (
        <ul className="mt-2 grid gap-2.5">
          {s.bullets.map((b, i) => (
            <li key={i} className="flex gap-3 text-[16px] leading-relaxed">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
      {s.steps && s.steps.length > 0 && (
        <ol className="mt-4 grid gap-3">
          {s.steps.map((st, i) => (
            <li key={i} className="flex gap-4 rounded-2xl border border-line bg-surface p-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-forest-900 font-display text-sm font-bold text-white">{i + 1}</span>
              <div>
                <h3 className="text-base font-bold"><TypeText text={st.title} /></h3>
                <p className="mt-1 text-[15px] leading-relaxed">{st.body}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
      {s.note && (
        <p className="mt-5 rounded-2xl border-l-4 border-emerald-500 bg-emerald-50 px-4 py-3 text-[15px] text-ink-700">{s.note}</p>
      )}
    </section>
  );
}

export function FaqList({ faqs, title = "Frequently Asked Questions" }: { faqs: Faq[]; title?: string }) {
  if (!faqs.length) return null;
  return (
    <section aria-labelledby="faq-title" className="mx-auto w-full max-w-3xl py-10 text-center sm:py-12">
      <h2 id="faq-title" className="scroll-mt-24 text-2xl font-extrabold sm:text-3xl"><TypeText text={toTitleCase(title)} /></h2>
      <div className="mt-6">
        <FaqAccordion faqs={faqs} />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </section>
  );
}

export function PageCard({ page }: { page: PageEntry }) {
  const Icon = categoryIcon[page.category];
  return (
    <Link href={hrefOf(page.slug)} className="card group flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-[var(--shadow-lift)]">
      <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon className="size-5" aria-hidden /></span>
      <h3 className="mt-4 text-[17px] font-bold group-hover:text-emerald-700"><TypeText text={page.title} /></h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-500">{page.description}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700"> Read More <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden /></span>
    </Link>
  );
}

export function RelatedPages({ pages }: { pages: PageEntry[] }) {
  if (!pages.length) return null;
  return (
    <section aria-labelledby="related-title" className="border-t border-line bg-surface py-12 sm:py-16">
      <div className="container-x">
        <h2 id="related-title" className="text-2xl font-extrabold sm:text-3xl"><TypeText text={"Related"} /></h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pages.map((p) => <PageCard key={p.slug} page={p} />)}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ heading = "Your next link should do more.", body = "Create smarter links, understand your audience, and take control of every redirect with PRL.gg." }: { heading?: string; body?: string }) {
  return (
    <section className="bg-offwhite py-12 sm:py-16">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[30px] bg-forest-900 px-5 py-10 text-center sm:px-12 sm:py-12">
          <div className="pointer-events-none absolute -top-24 left-1/2 size-80 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" aria-hidden />
          <h2 className="relative mx-auto max-w-2xl text-3xl font-extrabold text-white sm:text-4xl"><TypeText text={toTitleCase(heading)} /></h2>
          <p className="relative mx-auto mt-4 max-w-xl text-mist/80">{body}</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <a href={site.links.signup} className="btn-gold">Create Your First Link <ArrowRight className="size-4" aria-hidden /></a>
            <a href={site.links.bookCall} className="btn border border-white/20 text-white hover:border-gold-400">Talk To Sales</a>
          </div>
          <p className="relative mt-5 text-xs text-mist/60">Custom slugs · QR code on every link · Analytics from click one</p>
        </div>
      </div>
    </section>
  );
}

export function HubListing({ groups }: { groups: { label: string; items: PageEntry[] }[] }) {
  const nonEmpty = groups.filter((g) => g.items.length);
  return (
    <div className="space-y-14">
      {nonEmpty.map((g) => (
        <section key={g.label} aria-labelledby={`hub-${g.label}`}>
          {nonEmpty.length > 1 && <h2 id={`hub-${g.label}`} className="mb-5 text-xl font-extrabold"><TypeText text={g.label} /></h2>}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((p) => <PageCard key={p.slug} page={p} />)}
          </div>
        </section>
      ))}
    </div>
  );
}

export function SiteMapListing({ groups }: { groups: { label: string; items: Pick<PageEntry, "slug" | "title">[] }[] }) {
  return (
    <div className="columns-1 gap-10 sm:columns-2 lg:columns-3">
      {groups.map((g) => (
        <section key={g.label} className="mb-8 break-inside-avoid">
          <h2 className="mb-3 text-base font-extrabold"><TypeText text={g.label} /></h2>
          <ul className="space-y-1.5 text-sm">
            {g.items.map((p) => (
              <li key={p.slug}><Link href={hrefOf(p.slug)} className="text-ink-700 hover:text-emerald-700">{p.title}</Link></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
