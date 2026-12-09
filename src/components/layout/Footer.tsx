import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, BarChart3, CalendarClock, CheckCircle2, LifeBuoy, Link2, Mail, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import { footerNav, legalNav, type NavColumn } from "@/lib/navigation";
import { specFooter } from "@/lib/spec-footer";
import { linkLabel } from "@/lib/page-names";
import { Logo } from "./Logo";
import { FooterGroup } from "./FooterGroup";
import { FooterBody, FooterProvider, FooterToggle } from "./FooterCollapse";
import "./footer-recognition.css";

// Every page is linked once: pages listed in the document section are dropped from the other rows.
const specHrefs = new Set(specFooter.flatMap((s) => s.columns.flatMap((c) => c.items.map((i) => i.href))));
const seen = new Set<string>(specHrefs);
const topColumns = footerNav
  .map((col) => ({
    ...col,
    items: col.items.filter((i) => {
      if (seen.has(i.href)) return false;
      seen.add(i.href);
      return true;
    }),
  }))
  .filter((col) => col.items.length);
const legalLinks = legalNav.filter((l) => !seen.has(l.href));

// Side columns: the last top column sits under the brand block, the "Use Cases" column on the right.
const rightColumn = topColumns.find((c) => c.heading === "Use Cases");
const leftColumn = topColumns.filter((c) => c !== rightColumn).at(-1);
const middleColumns = topColumns.filter((c) => c !== rightColumn && c !== leftColumn);

const VISIBLE = 8;

const featureCards = [
  { icon: Link2, title: "URL Shortener", sub: "Short Links, Your Way", tag: "Create", href: "/features/url-shortening" },
  { icon: BarChart3, title: "Link Analytics", sub: "Every Click, Counted", tag: "Track", href: "/features/link-analytics" },
  { icon: ShieldCheck, title: "Link Security", sub: "Passwords And Expiry", tag: "Secure", href: "/features/link-security" },
  { icon: LifeBuoy, title: "Help Centre", sub: "Guides And Answers", tag: "Support", href: "/support/help-centre" },
];

const whyPoints = ["Every Link In One Place", "Clicks Tracked In Real Time", "Branded, Custom Slugs", "Secure, Expiring Links"];

export function Footer() {
  return (
    <footer className="relative mt-10 bg-[#060b10] text-mist/75">
      <FooterProvider>
      {/* Top badge */}
      <div className="absolute inset-x-0 top-0 flex justify-center">
        <span className="-translate-y-1/2 rounded-b-2xl rounded-t-md bg-[#17693f] px-8 py-3 font-display text-sm font-bold italic text-white shadow-[0_10px_30px_-8px_rgb(16_185_129/0.6)]">
          Short Links, Smarter Redirects
        </span>
      </div>

      {/* Main grid. On phones one "Explore" row opens all the link groups; the brand block follows. */}
      <div className="footer-x grid gap-6 pt-16 pb-8 md:gap-12 md:pt-20 md:pb-14 lg:grid-cols-[320px_1fr_230px] lg:gap-10">
        <FooterToggle label={`Explore ${site.name}`} />
        {/* Link columns */}
        <FooterBody display="grid" className="grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-3 md:gap-y-10 lg:col-start-2 lg:row-start-1 xl:grid-cols-4">
          <div className="md:hidden">{leftColumn && <LinkColumn col={leftColumn} />}</div>
          {middleColumns.map((col) => <LinkColumn key={col.heading} col={col} />)}
        </FooterBody>

        {/* Right column */}
        <div className="max-md:contents lg:col-start-3 lg:row-start-1 lg:border-l lg:border-white/10 lg:pl-8">
          <div className="hidden md:block"><Heading>Why {site.name}</Heading>
          <ul className="space-y-3">
            {whyPoints.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 text-sm font-semibold text-white">
                <CheckCircle2 className="size-4 shrink-0 text-emerald-400" aria-hidden /> {p}
              </li>
            ))}
          </ul>
          <a href={site.links.bookCall} className="mt-4 flex items-center justify-center gap-2 rounded-full border border-white/15 py-3 text-sm font-semibold text-white transition hover:border-emerald-500">
            <span className="size-2 rounded-full bg-emerald-400" aria-hidden /> Talk To Sales <ArrowRight className="size-4" aria-hidden />
          </a>
          <a href={site.links.login} className="mt-4 flex items-center justify-between rounded-full bg-[#17693f] px-6 py-4 text-sm font-bold tracking-wider text-white uppercase shadow-[0_10px_30px_-10px_rgb(16_185_129/0.7)] transition hover:bg-emerald-500">
            Sign In <ArrowUpRight className="size-4" aria-hidden />
          </a>
          </div>
          {rightColumn && <FooterBody className="md:mt-10"><LinkColumn col={rightColumn} /></FooterBody>}
        </div>

      {/* Every page from the Master Website & Subdomain Architecture document */}
      {/* One masonry flow (CSS columns), so short columns don't leave empty space. */}
      <FooterBody id="site-directory" className="scroll-mt-24 lg:col-span-3 lg:row-start-2">
        <div className="columns-1 gap-x-10 border-t border-white/10 py-4 md:columns-3 md:py-12 lg:columns-5">
          {specFooter.flatMap((section) => section.columns.map((col) => ({ ...col, key: `${section.title}-${col.heading}` }))).map((col) => (
              <nav key={col.key} aria-label={col.heading} className="mb-0 break-inside-avoid md:mb-10">
                <FooterGroup heading={col.heading}>
                <ul className="space-y-3 text-sm">
                  {col.items.map((it) => (
                    <li key={it.href}><Link href={it.href} className="transition hover:text-emerald-400">{linkLabel(it.href, it.label, col.heading)}</Link></li>
                  ))}
                </ul>
                </FooterGroup>
              </nav>
          ))}
        </div>
      </FooterBody>

        {/* Brand column */}
        <div className="text-center md:text-left md:max-lg:order-first lg:col-start-1 lg:row-start-1 lg:border-r lg:border-white/10 lg:pr-10">
          <div className="mb-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left md:hidden">
            <p className="text-sm font-bold text-white">Why {site.name}</p>
            <ul className="mt-3 space-y-2 border-t border-white/10 pt-3">
              {whyPoints.map((p) => <li key={p} className="flex items-center gap-2.5 text-sm text-mist/90"><CheckCircle2 className="size-4 shrink-0 text-emerald-400" aria-hidden /> {p}</li>)}
            </ul>
          </div>
          <div className="flex justify-center md:justify-start"><Logo inverted /></div>
          <p className="mt-6 text-[15px] leading-relaxed text-mist/85">
            Create, customize, track, protect and share every link from one link management platform.
          </p>

          <h2 className="mt-7 mb-3 hidden text-xs font-bold tracking-[0.14em] !text-white uppercase md:block">Follow Us</h2>
          <ul className="mt-6 flex justify-center gap-2.5 md:mt-0 md:justify-start">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${site.name} on ${s.label}`} title={s.label}
                  style={{ "--brand": s.color } as CSSProperties}
                  className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/85 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white hover:shadow-[0_8px_20px_-6px_var(--brand)]">
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>

          <Link href="/about/awards" className="fx-recog">
            <span className="fx-recog-ico" aria-hidden>
              {/* Award ribbon */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="6" /><path d="M8.6 14 7 22l5-3 5 3-1.6-8" /></svg>
            </span>
            <span className="fx-recog-txt"><small>Recognition</small><b>View Our Recognition</b></span>
          </Link>

          <ul className="mt-8 hidden space-y-3 text-left md:block">
            {featureCards.map(({ icon: Icon, ...c }) => (
              <li key={c.href}>
                <Link href={c.href} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 transition hover:border-emerald-500/50">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-400"><Icon className="size-4" aria-hidden /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-white">{linkLabel(c.href, c.title)}</span>
                    <span className="block text-xs">{c.sub}</span>
                  </span>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-400">{c.tag}</span>
                </Link>
              </li>
            ))}
          </ul>

          <a href={`mailto:${site.email}`} className="mt-6 hidden items-center gap-3 border-y border-white/10 py-4 text-[15px] text-white transition hover:text-emerald-400 md:flex">
            <Mail className="size-4 text-emerald-400" aria-hidden /> {site.email}
          </a>

          <div className="mt-6 grid grid-cols-2 gap-3 md:hidden">
            <a href={`mailto:${site.email}`} className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-500"><Mail className="size-4" aria-hidden /> Email Us</a>
            <a href={site.links.bookCall} className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] py-3 text-sm font-semibold text-emerald-400 transition hover:border-emerald-500"><CalendarClock className="size-4" aria-hidden /> Talk To Sales</a>
          </div>
          <a href={site.links.signup} className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#1a7a4a] to-[#0f5a35] py-4 text-sm font-extrabold tracking-wider text-white uppercase shadow-[0_14px_30px_-12px_rgb(16_185_129/0.7)] md:hidden">
            Get Started <ArrowRight className="size-4" aria-hidden />
          </a>
                    {leftColumn && <div className="mt-8 hidden text-left md:block"><LinkColumn col={leftColumn} /></div>}
        </div>
      </div>

      {/* Legal links and payment methods */}
      <div className="border-t border-white/10">
        <div className="footer-x flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Legal">
            <ul className="flex flex-wrap items-center justify-center gap-y-2 text-sm md:justify-start">
              {legalLinks.map((l, idx) => (
                <li key={l.href} className="flex items-center">
                  {idx > 0 && <span className="mx-3 size-1 rounded-full bg-white/30" aria-hidden />}
                  <Link href={l.href} className="transition hover:text-emerald-400">{linkLabel(l.href, l.label)}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <span className="text-xs font-bold tracking-[0.14em] text-white uppercase">We Accept</span>
            <div className="flex justify-center md:justify-start"><PaymentCards /></div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <p className="footer-x py-5 text-center text-sm">
          © <CopyrightYear /> {site.name} · {site.fullName}. All rights reserved.{" "}
          <span className="mt-1 block font-semibold text-white md:ml-3 md:mt-0 md:inline">
            Made With{" "}
            <a href="https://mengo.si" target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline underline-offset-4 hover:text-emerald-300">mengo.si</a>
          </span>
        </p>
      </div>
      </FooterProvider>
    </footer>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="relative mb-5 border-b border-white/10 pb-3 text-xs font-bold tracking-[0.14em] !text-white uppercase">
      {children}
      <span className="absolute -bottom-px left-0 h-0.5 w-8 bg-emerald-500" aria-hidden />
    </h2>
  );
}

/** First eight links show; the rest open from the "All N Pages" pill, so every link stays in the page. */
function LinkColumn({ col }: { col: NavColumn }) {
  const shown = col.items.slice(0, VISIBLE);
  const rest = col.items.slice(VISIBLE);
  const item = (i: NavColumn["items"][number]) => (
    <li key={i.href}><Link href={i.href} className="transition hover:text-emerald-400">{linkLabel(i.href, i.label, col.heading)}</Link></li>
  );
  return (
    <nav aria-label={col.heading}>
      <FooterGroup heading={col.heading}>
      <ul className="space-y-3 text-sm">{shown.map(item)}</ul>
      {rest.length > 0 && (
        <details className="group mt-3">
          <summary className="inline-flex cursor-pointer list-none rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/20 [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">All {col.items.length} Pages</span>
            <span className="hidden group-open:inline">Show Less</span>
          </summary>
          <ul className="mt-3 space-y-3 text-sm">{rest.map(item)}</ul>
        </details>
      )}
      </FooterGroup>
    </nav>
  );
}

const iconProps = { className: "size-[18px]", fill: "currentColor", viewBox: "0 0 24 24", "aria-hidden": true } as const;
const socials = [
  { label: "Facebook", color: "#1877F2", href: site.social.facebook, icon: <svg {...iconProps}><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" /></svg> },
  { label: "Instagram", color: "#E4405F", href: site.social.instagram, icon: <svg {...iconProps}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" /></svg> },
  { label: "LinkedIn", color: "#0A66C2", href: site.social.linkedin, icon: <svg {...iconProps}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" /></svg> },
  { label: "X", color: "#1d9bf0", href: site.social.x, icon: <svg {...iconProps} className="size-4"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg> },
  { label: "YouTube", color: "#FF0000", href: site.social.youtube, icon: <svg {...iconProps}><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" /></svg> },
];

function PaymentCards() {
  const card = "grid h-9 w-14 place-items-center rounded-md";
  return (
    <ul className="flex flex-wrap justify-center gap-2 md:justify-start" aria-label="Accepted payment methods">
      <li className={`${card} bg-[#1f3b70]`} title="Mastercard"><svg viewBox="0 0 32 20" className="h-5" aria-label="Mastercard"><circle cx="12" cy="10" r="7" fill="#eb001b" /><circle cx="20" cy="10" r="7" fill="#f79e1b" fillOpacity=".9" /></svg></li>
      <li className={`${card} bg-[#1f3b70]`} title="Maestro"><svg viewBox="0 0 32 20" className="h-5" aria-label="Maestro"><circle cx="12" cy="10" r="7" fill="#0099df" /><circle cx="20" cy="10" r="7" fill="#eb001b" fillOpacity=".85" /></svg></li>
      <li className={`${card} bg-white`} title="Diners Club"><svg viewBox="0 0 24 24" className="h-6" aria-label="Diners Club"><circle cx="12" cy="12" r="9" fill="none" stroke="#0079be" strokeWidth="2" /><path d="M10 7v10M14 7v10" stroke="#0079be" strokeWidth="2" /></svg></li>
      <li className={`${card} bg-white`} title="PayPal"><span className="text-base font-black italic"><span className="text-[#003087]">P</span><span className="-ml-1 text-[#009cde]">P</span></span></li>
      <li className={`${card} bg-[#1f72cd] text-[7px] leading-tight font-black text-white`} title="American Express"><span className="text-center">AMERICAN<br />EXPRESS</span></li>
      <li className={`${card} bg-white text-sm font-black italic text-[#1a1f71]`} title="Visa">VISA</li>
    </ul>
  );
}

/** Cached so the year is computed at build/revalidation time, not during each prerender. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
