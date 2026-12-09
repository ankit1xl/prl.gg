import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, BadgeCheck, BarChart3, Ban, Bolt, Briefcase, CircleHelp, Code2, FolderKanban, Globe, Layers, Link2, Lock,
  Megaphone, Repeat, Share2, ShieldCheck, ShoppingBag, Sparkles, Tags, Timer, Upload, Users, QrCode, Ticket, Home as HomeIcon,
} from "lucide-react";
import { site } from "@/lib/site";
import { BulkStack, UseCaseCoverflow } from "@/components/ui/Showcase3DExtra";
import { AccessGate, CampaignMap, EcosystemOrbit, FinalCta } from "@/components/ui/Showcase3DMore";
import { FaqList, SectionHeading } from "@/components/page/blocks";
import { ComparisonTable } from "@/components/page/ComparisonTable";
import { ShortenerDemo } from "@/components/demos/ShortenerDemo";
import { AnalyticsDemo } from "@/components/demos/AnalyticsDemo";
import { ProtectionDemo } from "@/components/demos/ProtectionDemo";
import { UtmBuilder } from "@/components/demos/UtmBuilder";
import { QrDemo } from "@/components/demos/QrDemo";
import { JsonLd } from "@/components/seo/JsonLd";
import { linkLabel } from "@/lib/page-names";
import { toTitleCase } from "@/lib/text";
import { TypeText } from "@/components/ui/TypeText";
import QRCode from "qrcode";
import { Hero3D } from "@/components/ui/Hero3D";
import { CapabilityBento } from "@/components/ui/CapabilityBento";
import { SecurityCube } from "@/components/ui/SecurityCube";
import { StepsShowcase } from "@/components/ui/StepsShowcase";
import { CommandCenter, LinkTransform, QrStudio } from "@/components/ui/Showcase3D";
import { HOME_FAQS } from "@/content/home-faqs";

export const metadata: Metadata = {
  title: { absolute: "PRL.gg | Personal Redirect Link: Smart URL Shortener" },
  description: "PRL.gg is a smart URL shortener and link management platform: branded short links, custom slugs, QR codes, UTM tracking, analytics and link protection.",
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: "PRL.gg | Personal Redirect Link", description: "Short links. Smarter redirects. Total control. Create branded, trackable, protected redirect links with QR codes, UTM tracking and full analytics." },
};

const CAPABILITIES = [
  { icon: Link2, title: "Smart URL Shortening", body: "Turn long, complicated URLs into clean, memorable short links that look good anywhere you paste them.", href: "/features/url-shortening" },
  { icon: Tags, title: "Custom Slugs", body: "Choose a meaningful slug instead of random characters. Your link, your words.", href: "/features/custom-slugs" },
  { icon: Layers, title: "Many Slugs, One Destination", body: "Point several slugs at the same destination so every channel gets its own trackable link.", href: "/slugs/multiple-slugs-one-destination" },
  { icon: QrCode, title: "QR Code Generator", body: "Every short link comes with a download-ready QR code: PNG, SVG or a branded frame.", href: "/features/qr-code-generator" },
  { icon: FolderKanban, title: "UTM Parameters", body: "Build and manage campaign parameters on any link, then share one clean short URL.", href: "/features/utm-tracking" },
  { icon: BarChart3, title: "Link Analytics", body: "Clicks, unique visitors, sources, referrers, devices, browsers and countries.", href: "/features/link-analytics" },
  { icon: Timer, title: "Link Expiration", body: "Set an expiry date and PRL.gg disables the link automatically when the campaign is over.", href: "/features/link-expiration" },
  { icon: Lock, title: "Password Protection", body: "Add a password to sensitive links so only the people you trust reach the destination.", href: "/features/password-protection" },
  { icon: Repeat, title: "Destination Management", body: "Change where a link goes without changing the link you already shared.", href: "/features/destination-management" },
  { icon: Megaphone, title: "Campaign Management", body: "Group links by campaign and read performance as one number instead of twenty.", href: "/features/campaign-management" },
  { icon: Upload, title: "Bulk Link Creation", body: "Upload a CSV and generate many short links, slugs and QR codes in a single pass.", href: "/features/bulk-link-creation" },
  { icon: Share2, title: "Link Sharing", body: "One tap to copy or share to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS.", href: "/features/link-sharing" },
];

const SECURITY = [
  { icon: Lock, title: "Password-protected links", body: "Gate any destination behind a password." },
  { icon: Timer, title: "Expiring links", body: "When the campaign ends, the redirect ends with it." },
  { icon: Ban, title: "Disable links", body: "Switch any link off instantly." },
  { icon: Globe, title: "Country rules and click limits", body: "Allow or block countries, or cap clicks for one-time links." },
  { icon: ShieldCheck, title: "HTTPS redirects", body: "Link-level rules applied before the visitor reaches the destination." },
  { icon: Users, title: "Access management", body: "Decide who can create, edit, disable or view links." },
];

const USE_CASES = [
  { icon: Megaphone, title: "Marketers", body: "Track campaign performance and see where traffic comes from.", href: "/use-cases/marketers" },
  { icon: Briefcase, title: "Businesses", body: "Professional branded links for marketing, sales and everyday communication.", href: "/use-cases/businesses" },
  { icon: Users, title: "Agencies", body: "Manage links and campaigns for many clients without mixing anything up.", href: "/use-cases/agencies" },
  { icon: Sparkles, title: "Creators", body: "Clean, memorable links across social media and content platforms.", href: "/use-cases/creators" },
  { icon: Code2, title: "Developers", body: "Editable links in products and docs today, with an API on the roadmap.", href: "/use-cases/developers" },
  { icon: HomeIcon, title: "Real Estate", body: "Trackable links and QR codes for brochures, site boards and listings.", href: "/industries/real-estate" },
  { icon: ShoppingBag, title: "E-Commerce", body: "Track promotions, advertisements and influencer traffic.", href: "/industries/ecommerce" },
  { icon: Ticket, title: "Events", body: "QR-enabled links for registrations, invitations, tickets and event information.", href: "/industries/events" },
];

const STEPS = [
  { title: "Paste your URL", body: "Drop in any long destination link: campaign pages, documents, product URLs, forms." },
  { title: "Customize your link", body: "Pick a slug that means something, like PRL.gg/summer or PRL.gg/offer." },
  { title: "Add tracking or protection", body: "Attach UTM parameters, set an expiry date, add a password, or download the QR code." },
  { title: "Share and track", body: "Publish anywhere, then watch clicks, sources, devices and countries come in." },
];

export default async function Home() {
  const qrSvg = await QRCode.toString("https://prl.gg/summer", { type: "svg", margin: 1, color: { dark: "#07231a", light: "#ffffff" } });
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "PRL.gg", alternateName: "Personal Redirect Link", applicationCategory: "BusinessApplication", operatingSystem: "Web", description: site.description, url: site.url }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="aurora" aria-hidden />
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden />
        <div className="container-x relative grid grid-cols-1 items-center gap-10 py-10 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:py-28">
          <div>
            <p className="eyebrow"><Link2 className="size-3.5" aria-hidden /> Personal Redirect Link: the link control layer</p>
            <h1 className="mt-5 text-[40px] font-extrabold leading-[1.04] sm:text-6xl lg:text-[66px]">
              <TypeText text="Short Links." />
              <TypeText text="Smarter Redirects." className="text-brand" delay={750} />
              <TypeText text="Total Control." delay={1700} />
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-500 sm:text-xl">
              <strong className="font-semibold text-ink-900">Turn long URLs into powerful, trackable, customizable links.</strong> PRL.gg is your personal link management platform for short, branded, secure and trackable redirect links.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.links.signup} className="btn-primary">Create A Short Link <ArrowRight className="size-4" aria-hidden /></a>
              <Link href="/features" className="btn-ghost">{linkLabel("/features", "Features")}</Link>
              <Link href="/ama" className="btn border border-gold-400/70 bg-gold-100 text-gold-700 hover:border-gold-500"><CircleHelp className="size-4" aria-hidden /> Ask Me Anything</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-500">
              <li className="flex items-center gap-2"><Bolt className="size-4 text-gold-600" aria-hidden /> Millisecond redirects</li>
              <li className="flex items-center gap-2"><Lock className="size-4 text-gold-600" aria-hidden /> Password &amp; expiry controls</li>
              <li className="flex items-center gap-2"><BarChart3 className="size-4 text-gold-600" aria-hidden /> Click-level analytics</li>
            </ul>
          </div>
          <Hero3D qrSvg={qrSvg} />
        </div>
      </section>

      {/* Verb marquee */}
      <section aria-label="What PRL.gg does" className="overflow-hidden border-y border-line bg-surface py-6">
        <div className="marquee" aria-hidden>
          {[0, 1].map((n) => (
            <div key={n} className="marquee-track font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              {["Shorten", "Customize", "Track", "Protect", "Share", "Analyze"].map((v, i) => (
                <span key={v} className="flex items-center gap-12">
                  <span className={i % 2 ? "outline-text" : "text-ink-900"}>{v}</span>
                  <span className="size-2.5 rotate-45 bg-gold-500" />
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="sr-only">Shorten, customize, track, protect, share, analyze.</p>
      </section>

      {/* Capabilities */}
      <section id="features" className="py-14 sm:py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Platform capabilities" title="Everything you need to control your links" intro="Create, manage, protect, track and share every link, from a single short URL to an entire multi-channel campaign." />
          <div><CapabilityBento qrSvg={qrSvg} items={CAPABILITIES.map((c) => ({ title: c.title, label: linkLabel(c.href, c.title), body: c.body, href: c.href }))} /></div>
          <p className="mt-8"><Link href="/features" className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline">{linkLabel("/features", "Features")} <ArrowRight className="size-4" aria-hidden /></Link></p>
        </div>
      </section>

      {/* Closer look */}
      {/* Interactive storytelling: transformation, analytics command center, QR studio */}
      <section aria-labelledby="story-title" className="relative overflow-hidden bg-forest-950 py-12 text-white sm:py-24">
        <div className="aurora opacity-60" aria-hidden />
        <div className="container-x relative space-y-14 sm:space-y-32">
          <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">The transformation</p>
              <h2 id="story-title" className="mt-3 text-3xl font-extrabold !text-white sm:text-5xl">From a wall of parameters to one clean link.</h2>
              <p className="mt-4 text-lg text-mist/75">Watch a campaign URL collapse into a short Personal Redirect Link. The tracking stays, the clutter goes.</p>
            </div>
            <LinkTransform />
          </div>
          <div>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Analytics command center</p>
              <h2 className="mt-3 text-3xl font-extrabold !text-white sm:text-5xl">Every click, in one live view.</h2>
              <p className="mt-4 text-lg text-mist/75">Sources, countries and clicks as they happen, layered in one dashboard.</p>
            </div>
            <CommandCenter />
          </div>
          <div>
            <div className="mb-10 max-w-2xl">
              <p className="eyebrow">QR studio</p>
              <h2 className="mt-3 text-3xl font-extrabold !text-white sm:text-5xl">Print once. Redirect forever.</h2>
            </div>
            <QrStudio qrSvg={qrSvg} />
          </div>
        </div>
      </section>

      <Feature id="create"eyebrow="Create" title="Turn any URL into a powerful short link" body="Paste a long, parameter-heavy URL and get back something short enough for a bio, a billboard or a WhatsApp message, with your own slug on the end." points={["Custom slugs beat random characters every time.", "Every link gets a QR code the moment it exists.", "People can see where a branded link goes before they tap it."]} href="/features/url-shortening" cta="Explore URL Shortening" demo={<ShortenerDemo />} />
      <Feature id="analytics" eyebrow="Measure" title="Know what happens after every click" body="A short link is only half the story. PRL.gg records the other half: who clicked, from where, on what, and how it changed over time." points={["Sources and referrers show whether traffic came from Instagram, email or a partner site.", "Devices and browsers tell you which audience you actually have.", "Unique visitors separate genuine reach from repeat taps."]} href="/features/link-analytics" cta="See Link Analytics" demo={<AnalyticsDemo />} flip />
      <Feature id="security" eyebrow="Control" title="Links that expire, lock and switch off" body="Time-boxed offers shouldn't outlive the offer, and some links aren't for everyone. Give a link a deadline or a password, and keep it fully tracked." points={["Pick an expiry date and the redirect stops when the window closes.", "Change the password or disable the link in a click.", "Protected links keep reporting clicks and sources."]} href="/features/link-security" cta="Explore Security Controls" demo={<ProtectionDemo />} />
      <Feature id="utm" eyebrow="Campaigns" title="Build trackable campaign links in seconds" body="Give every channel its own slug and its own UTM set, then read the whole campaign as one number, without exporting a spreadsheet." points={["Consistent parameters, with no mistyped values breaking reports.", "A source check warns when a link's source doesn't match its URL.", "Credit links to referrers, affiliates and coupons."]} href="/tools/utm-builder" cta="UTM Builder" demo={<UtmBuilder />} flip />
      <Feature id="qr-codes" eyebrow="QR codes" title="Every link can become a QR code" body="Print it on a brochure, a property board, a menu, an event badge or a product box. The QR points at your Personal Redirect Link, so you can change the destination later without reprinting anything." points={["Generated instantly with every short link.", "QR scans show up in analytics like any other source.", "Update the destination and every printed code follows."]} href="/features/qr-code-generator" cta="Explore QR Codes" demo={<QrDemo />} />

      {/* Security grid */}
      <section className="relative overflow-hidden bg-forest-950 py-14 text-white sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" aria-hidden />
        <div className="container-x">
          <p className="eyebrow !border-white/10 !bg-white/5 !text-gold-400">Security &amp; governance</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold !text-white sm:text-4xl"><TypeText text={"Your Links. Your Rules."} /></h2>
          <p className="mt-4 max-w-2xl text-lg text-mist/75">A redirect is a doorway into your brand. PRL.gg gives you the locks, the timers and the access list that doorway deserves.</p>
          <div className="mt-8 grid items-center gap-10 sm:mt-12 lg:grid-cols-[360px_1fr] lg:gap-14">
            <SecurityCube />
            <div className="grid gap-4 sm:grid-cols-2">
              {SECURITY.map((s) => (
                <div key={s.title} className="bento group rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:border-gold-400/40 hover:bg-white/[0.06]">
                  <s.icon className="size-6 text-gold-400 transition duration-300 group-hover:scale-110" aria-hidden />
                  <h3 className="mt-4 text-lg font-bold !text-white"><TypeText text={toTitleCase(s.title)} /></h3>
                  <p className="mt-1.5 text-sm text-mist/70">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-12"><AccessGate /></div>
          <Link href="/features/link-security" className="btn-gold mt-10">{linkLabel("/features/link-security", "Link Security")} <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </section>

      {/* Campaign intelligence + ecosystem */}
      <section aria-labelledby="campaign-title" className="relative overflow-hidden bg-forest-950 py-12 text-white sm:py-24">
        <div className="container-x relative space-y-14 sm:space-y-32">
          <div>
            <div className="mb-10 max-w-2xl">
              <p className="eyebrow">Campaign intelligence</p>
              <h2 id="campaign-title" className="mt-3 text-3xl font-extrabold !text-white sm:text-5xl">One campaign. Every channel. One answer.</h2>
              <p className="mt-4 text-lg text-mist/75">Give each channel its own short link, then read the campaign as one number or one channel at a time.</p>
            </div>
            <CampaignMap />
          </div>
          <div>
            <div className="mb-10 max-w-2xl">
              <p className="eyebrow">The ecosystem</p>
              <h2 className="mt-3 text-3xl font-extrabold !text-white sm:text-5xl">Everything orbits your link.</h2>
            </div>
            <EcosystemOrbit items={CAPABILITIES.slice(0, 8).map((c) => ({ title: toTitleCase(c.title), href: c.href, body: c.body }))} />
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section id="use-cases" className="py-14 sm:py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Use cases" title="One platform, many kinds of work" intro="Anyone who shares links for a living gets the same thing from PRL.gg: control before the click, and clarity after it." />
          <UseCaseCoverflow items={USE_CASES.map((u) => ({ title: linkLabel(u.href, u.title), body: u.body, href: u.href }))} />
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-y border-line bg-surface py-14 sm:py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="From long URL to smart link in four steps" intro="No setup, no scripts, no waiting. Paste, customize, protect, share." center />
          <div className="mt-14"><StepsShowcase steps={STEPS.map((x) => ({ ...x, title: toTitleCase(x.title) }))} /></div>
          <p className="mt-10 text-center"><Link href="/how-it-works" className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline">{linkLabel("/how-it-works", "How It Works")} <ArrowRight className="size-4" aria-hidden /></Link></p>
        </div>
      </section>

      {/* Why + comparison */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Why PRL.gg" title="More than a URL shortener" intro="Most tools stop at making a URL shorter. PRL.gg treats the link as infrastructure: a control layer between what you publish and where people land." />
            <dl className="mt-8 space-y-5">
              {[
                ["One place instead of five.", "Shortening, QR codes, UTM builders, analytics and access rules stop living in separate tabs."],
                ["The link outlives the campaign.", "Change the destination, extend the expiry, or retire it. The shared link never breaks."],
                ["Every click is evidence.", "Sources, devices, countries and timelines turn guesses into decisions."],
                ["Built to connect.", "Designed for future API access, so link creation can eventually be automated as you scale."],
              ].map(([t, d]) => (
                <div key={t} className="flex gap-3">
                  <BadgeCheck className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden />
                  <div><dt className="font-bold text-ink-900">{t}</dt><dd className="text-ink-500">{d}</dd></div>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="mb-4 text-xl font-extrabold"><TypeText text={"From Simple Links To Smart Links"} /></h3>
            <ComparisonTable />
          </div>
        </div>
      </section>

      {/* Bulk */}
      <section className="bg-surface py-14 sm:py-20 lg:py-24">
        <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Scale" title="Hundreds of links without the busywork" intro="Upload a spreadsheet and PRL.gg builds the whole set, slug by slug and campaign by campaign. Each link is tracked and QR-ready from the first second." />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/features/bulk-link-creation" className="btn-primary">Bulk Link Creation</Link>
              <Link href="/bulk-and-api-enquiries" className="btn-ghost">{linkLabel("/bulk-and-api-enquiries", "Bulk And API Enquiries")}</Link>
            </div>
          </div>
          <BulkStack />
        </div>
      </section>

      {/* Ask Me Anything */}
      <section aria-labelledby="ama-title" className="pt-12 sm:pt-16">
        <div className="container-x">
          <div className="card relative flex flex-col gap-6 overflow-hidden p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-gold-400/15 blur-3xl" aria-hidden />
            <div className="relative min-w-0">
              <p className="eyebrow"><CircleHelp className="size-3.5" aria-hidden /> Ask Me Anything (AMA)</p>
              <h2 id="ama-title" className="mt-4 text-2xl font-extrabold sm:text-3xl"><TypeText text="Got A Question? Ask Our Team Anything" /></h2>
              <p className="mt-2 text-ink-500">Ask about short links, QR codes, analytics or pricing. Selected answers are published for everyone.</p>
            </div>
            <div className="relative flex shrink-0 flex-wrap gap-3">
              <Link href="/ama#ask-form" className="btn-primary">Ask A Question</Link>
              <Link href="/ama#published-answers" className="btn-ghost">Read Answers <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="container-x py-12">
        <FaqList faqs={HOME_FAQS} title="Questions, Answered" />
        <p className="pb-8 text-center"><Link href="/resources/faq" className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline">View All FAQs <ArrowRight className="size-4" aria-hidden /></Link></p>
      </section>

      <FinalCta signupHref={site.links.signup} bookHref={site.links.bookCall} />
    </>
  );
}

function Feature({ id, eyebrow, title, body, points, href, cta, demo, flip }: { id: string; eyebrow: string; title: string; body: string; points: string[]; href: string; cta: string; demo: React.ReactNode; flip?: boolean }) {
  return (
    <section id={id} className={`py-12 sm:py-20 ${flip ? "bg-surface" : ""}`}>
      <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className={flip ? "lg:order-2" : ""}>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl"><TypeText text={toTitleCase(title)} /></h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-500">{body}</p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3"><BadgeCheck className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden /><span>{p}</span></li>
            ))}
          </ul>
          <Link href={href} className="mt-7 inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline">{linkLabel(href, cta)} <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
        <div className={`min-w-0 ${flip ? "lg:order-1" : ""}`}>{demo}</div>
      </div>
    </section>
  );
}
