"use client";

/* Fair Price Guarantee (/pricing/fair-price-guarantee): country-based pricing policy (DRAFT) and the
   searchable discount-per-country table. Every rate and tier comes from src/content/fair-price.ts.
   Ported from the Design Kit (Kit 4). */

import { useDeferredValue, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "motion/react";
import { TypedText } from "@/components/TypedText";
import { COUNTRIES, DISCOUNTS_APPROVED, FAIR_PRICE_PUBLISHED, GDP_SOURCE, TIERS, rateText, tierById, type CountryRow, type TierId } from "@/content/fair-price";
import { site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;
const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 } };
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Heading({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: ReactNode }) {
  return (
    <motion.div className="pp-heading" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
      <span className="ls-eyebrow">{eyebrow}</span>
      <h2><TypedText text={title} /></h2>
      {lead && <p>{lead}</p>}
    </motion.div>
  );
}

const Icon = ({ d }: { d: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

const GLOBE = "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20";
const SHIELD = "M9 12l2 2 4-4M12 3l7 4v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V7z";

/* ---------- content (draft policy: owner and legal approval required before publishing) ---------- */
const HOW = [
  { icon: GLOBE, title: "Based On Your Primary Country", body: "Pricing follows the country where your business is registered and primarily operates, not where an individual team member happens to sign in from." },
  { icon: "M3 3v18h18M7 15l4-4 3 3 5-6", title: "Linked To GDP Per Capita", body: "Each country is placed in a pricing tier using its GDP per capita from the World Bank. Lower-income economies fall into tiers with a larger reduction." },
  { icon: SHIELD, title: "Verified Before It Applies", body: "A country rate is applied only after a short check of your business details. Once approved, it is applied to your PRL.gg subscription." },
];

const RULES: { icon: string; title: string; body: string }[] = [
  { icon: GLOBE, title: "Eligible Countries", body: "Every country in the table below can apply. Countries without current GDP data are reviewed individually rather than excluded." },
  { icon: "M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4", title: "Business Size", body: "The programme is intended for small and mid-sized businesses, startups, non-profits and educational organisations. Large enterprises and subsidiaries of multinational groups pay standard pricing." },
  { icon: SHIELD, title: "Primary Country Verification", body: "We confirm your primary country from business registration, tax or billing records. VPNs, virtual offices or a single team member abroad do not change your tier." },
  { icon: "M2 7h20v12H2zM2 11h20M6 15h4", title: "Billing And Payment", body: "The billing address and payment method must match the verified country. Invoice details can be added to your workspace in the app." },
  { icon: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4", title: "Billing Periods", body: "An approved rate applies to paid PRL.gg subscription plans for each billing period your plan offers." },
  { icon: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", title: "Validity And Policy Changes", body: "Rates are reviewed periodically as economic data is updated. If your tier changes, the new rate applies from your next renewal, never mid-term." },
  { icon: "M9 9l6 6M15 9h.01M9 15h.01M20 12l-8 8-9-9V3h8z", title: "Combining Offers", body: "Country rates cannot be combined with other promotions, coupons or seasonal campaigns. Where several apply, the single largest reduction is used." },
  { icon: "M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 6 0zM19 7l-3 7a4 4 0 0 0 6 0z", title: "Fair Use", body: "PRL.gg may withdraw a rate obtained with inaccurate information. We will tell you first and give you the chance to correct the details." },
];

const STEPS = [
  { title: "Talk To Us About A Plan", body: "Book a call with the PRL.gg sales team to find the plan that fits your workspace." },
  { title: "Select Your Primary Country", body: "Find your country in the table below to see its tier." },
  { title: "Submit Business Details", body: "Share your registered business name, country and website." },
  { title: "Request Discount Verification", body: "Send your details through the Sales contact page to start a review." },
  { title: "Receive Eligibility Confirmation", body: "We confirm whether your business qualifies and which tier applies." },
  { title: "Apply The Approved Discount", body: "The approved rate is applied to your PRL.gg subscription." },
];

/* ---------- discount table ---------- */
type SortKey = "name" | "code" | "gdp" | "discount";
type SortState = { key: SortKey; dir: 1 | -1 };

/** Sort weight for the discount column: higher tier number = larger reduction. */
const TIER_ORDER: Record<TierId, number> = { standard: 0, "tier-1": 1, "tier-2": 2, "tier-3": 3, review: -1 };
const discountSortValue = (c: CountryRow): number | null => {
  if (c.tier === "review") return null;
  const d = tierById(c.tier).discount;
  return DISCOUNTS_APPROVED && d != null ? d : TIER_ORDER[c.tier];
};

function discountText(c: CountryRow): string {
  if (c.tier === "review") return "Reviewed Individually";
  if (c.tier === "standard") return "0%";
  const d = tierById(c.tier).discount;
  return DISCOUNTS_APPROVED && d != null ? `${d}%` : "Rate To Be Confirmed";
}

function Th({ k, sort, onSort, children }: { k: SortKey; sort: SortState; onSort: (k: SortKey) => void; children: ReactNode }) {
  const active = sort.key === k;
  return (
    <th scope="col" aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
      <button type="button" className="fp-sort" onClick={() => onSort(k)} data-active={active}>
        {children}
        <span aria-hidden="true">{active ? (sort.dir === 1 ? "↑" : "↓") : "↕"}</span>
      </button>
    </th>
  );
}

function DiscountTable() {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("all");
  const [tier, setTier] = useState<"all" | TierId>("all");
  // Lowest GDP per capita first.
  const [sort, setSort] = useState<SortState>({ key: "gdp", dir: 1 });
  const query = useDeferredValue(q.trim().toLowerCase());

  const regions = useMemo(() => [...new Set(COUNTRIES.map((c) => c.region))].sort(), []);
  const rows = useMemo(() => {
    const list = COUNTRIES.filter(
      (c) =>
        (region === "all" || c.region === region) &&
        (tier === "all" || c.tier === tier) &&
        (!query || c.name.toLowerCase().includes(query) || c.code3.toLowerCase() === query || c.code.toLowerCase() === query),
    );
    const val = (c: CountryRow): string | number | null =>
      sort.key === "name" ? c.name : sort.key === "code" ? c.code3 : sort.key === "gdp" ? c.gdpPerCapita : discountSortValue(c);
    return [...list].sort((a, b) => {
      const x = val(a), y = val(b);
      // Rows without data always sit at the bottom, whichever direction is chosen.
      if (x == null || y == null) return x == null && y == null ? a.name.localeCompare(b.name) : x == null ? 1 : -1;
      const r = typeof x === "string" ? x.localeCompare(y as string) : x - (y as number);
      return (r || a.name.localeCompare(b.name)) * sort.dir;
    });
  }, [query, region, tier, sort]);

  const sortBy = (key: SortKey) => setSort((s) => ({ key, dir: s.key === key ? ((-s.dir) as 1 | -1) : key === "discount" ? -1 : 1 }));
  const th = { sort, onSort: sortBy };
  const reset = () => { setQ(""); setRegion("all"); setTier("all"); };
  const filtered = q || region !== "all" || tier !== "all";

  return (
    <motion.div className="fp-table-card lpx-card" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
      <div className="fp-controls">
        <label className="fp-search">
          <Icon d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search country or code…" aria-label="Search countries" />
        </label>
        <label className="fp-select">
          <span>Region</span>
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="all">All regions</option>
            {regions.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <label className="fp-select">
          <span>Tier</span>
          <select value={tier} onChange={(e) => setTier(e.target.value as "all" | TierId)}>
            <option value="all">All tiers</option>
            {TIERS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
        </label>
      </div>

      <div className="fp-meta" aria-live="polite">
        <span><b>{rows.length}</b> of {COUNTRIES.length} countries</span>
        {filtered && <button type="button" onClick={reset}>Clear filters</button>}
      </div>

      <div className="fp-scroll">
        <table className="fp-table">
          <caption className="sr-only">Discount per country. Select a column header to sort.</caption>
          <thead>
            <tr>
              <Th {...th} k="name">Primary Country</Th>
              <Th {...th} k="code">Country Code</Th>
              <Th {...th} k="gdp">GDP Per Capita</Th>
              <Th {...th} k="discount">% Discount</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.code3}>
                <th scope="row" data-label="Primary country">{c.name}<small>{c.region}</small></th>
                <td data-label="Country code"><code>{c.code3}</code></td>
                <td data-label="GDP per capita" className="fp-num">
                  {c.gdpPerCapita != null ? usd.format(c.gdpPerCapita) : <span className="fp-muted">Not reported</span>}
                  {c.year && c.year !== GDP_SOURCE.dataYear && <small>{c.year} data</small>}
                </td>
                <td data-label="% Discount"><span className="fp-badge" data-tier={c.tier}>{discountText(c)}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="fp-empty">No countries match your search. <button type="button" onClick={reset}>Clear filters</button></p>
        )}
      </div>
      <p className="fp-source">
        Source: <a href={GDP_SOURCE.url} target="_blank" rel="noopener noreferrer">{GDP_SOURCE.source}</a>, {GDP_SOURCE.indicatorName} ({GDP_SOURCE.indicator}).
        Most recent value per country, downloaded {GDP_SOURCE.fetchedAt}. Tier bands are a draft awaiting approval.
      </p>
    </motion.div>
  );
}

/* Parallax orbs: slow and fast layers move against the scroll. */
function useParallax() {
  const slow = useRef<HTMLDivElement>(null);
  const fast = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(scrollY, innerHeight * 1.2);
        slow.current?.style.setProperty("transform", `translate3d(0, ${y * 0.12}px, 0)`);
        fast.current?.style.setProperty("transform", `translate3d(0, ${y * -0.22}px, 0)`);
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return { slow, fast };
}

/* Pointer tilt for the hero summary card (fine pointers only). */
function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
    };
    const leave = () => { el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg"); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);
  return ref;
}

/* ---------- page ---------- */
export function FairPrice() {
  const toTable = () => document.getElementById("discounts")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  const counts = TIERS.map((t) => ({ t, n: COUNTRIES.filter((c) => c.tier === t.id).length }));
  const regionCount = new Set(COUNTRIES.map((c) => c.region)).size;
  const { slow, fast } = useParallax();
  const tilt = useTilt<HTMLDivElement>();

  return (
    <MotionConfig reducedMotion="user">
      <section className="pp-hero fp-hero">
        <div className="pp-grid-bg" aria-hidden="true" />
        <div className="pp-plane" aria-hidden="true" />
        <div className="pp-par" ref={slow} aria-hidden="true"><div className="pp-orb pp-orb-a" /></div>
        <div className="pp-par" ref={fast} aria-hidden="true"><div className="pp-orb pp-orb-b" /></div>
        <div className="lpx-container fp-hero-grid">
          <div className="fp-hero-copy">
            <nav className="pp-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/pricing">Pricing</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Fair Price Guarantee</span>
            </nav>
            <motion.span className="lpx-eyebrow" {...reveal} transition={{ duration: 0.45, ease: EASE }}>Pricing Policy · Draft</motion.span>
            <h1 className="pp-title"><TypedText text="Fair Price" accent="Guarantee." accentClass="lpx-grad-text" /></h1>
            <motion.p className="pp-lead" {...reveal} transition={{ delay: 0.12, duration: 0.5, ease: EASE }}>
              Control over your links should not depend on where your business is based. This proposed policy would adjust PRL.gg&apos;s paid plan pricing by country, using GDP per capita, so teams in every economy pay a price that is fair for them.
            </motion.p>
            <motion.div className="pp-hero-actions" {...reveal} transition={{ delay: 0.18, duration: 0.5, ease: EASE }}>
              <button type="button" className="lpx-btn lpx-btn-primary" onClick={toTable}>Find Your Country</button>
              <Link className="lpx-btn lpx-btn-ghost" href="/pricing">View Plans</Link>
            </motion.div>
            <motion.div className="fp-hero-stats" {...reveal} transition={{ delay: 0.24, duration: 0.5, ease: EASE }}>
              <div><b>{COUNTRIES.length}</b><span>Countries Covered</span></div>
              <div><b>{TIERS.length - 1}</b><span>Pricing Tiers</span></div>
              <div><b>{regionCount}</b><span>World Regions</span></div>
            </motion.div>
          </div>

          <div className="fp-snapshot-stage" ref={tilt}>
            <motion.div className="fp-snapshot" role="group" aria-label="Countries per pricing tier" initial={{ opacity: 0, y: 30, rotateX: 14 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.2, duration: 0.9, ease: EASE }}>
              <span className="fp-snapshot-glare" aria-hidden="true" />
              <div className="fp-snapshot-head">
                <span className="fp-snapshot-dot" aria-hidden="true" />
                <b>Pricing Tiers</b>
                <small>by GDP per capita</small>
              </div>
              <ul>
                {counts.map(({ t, n }, i) => (
                  <li key={t.id} data-tier={t.id}>
                    <div className="fp-snapshot-row">
                      <span className="fp-badge" data-tier={t.id}>{t.label}</span>
                      <span className="fp-snapshot-val">{rateText(t)}</span>
                    </div>
                    <div className="fp-bar" aria-hidden="true">
                      <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: n / COUNTRIES.length }} transition={{ delay: 0.5 + i * 0.1, duration: 0.9, ease: EASE }} />
                    </div>
                    <small>{n} countries</small>
                  </li>
                ))}
              </ul>
              <p className="fp-snapshot-foot">Source: World Bank, GDP per capita ({GDP_SOURCE.dataYear} data for most countries)</p>
            </motion.div>
          </div>
        </div>
      </section>

      {!FAIR_PRICE_PUBLISHED && (
        <div className="lpx-container">
          <div className="fp-notice" role="note">
            <Icon d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
            <p><b>Draft policy, not yet in effect.</b> PRL.gg has not yet confirmed country-based pricing. Rates show &ldquo;Rate To Be Confirmed&rdquo;, and the tiers and rules below are a draft awaiting approval, including legal review. Nothing on this page is an offer.</p>
          </div>
        </div>
      )}

      <section className="lpx-section">
        <div className="lpx-container">
          <Heading eyebrow="How It Works" title="How Country-Based Pricing Works." lead="Rates would vary by country. Your tier is set by the economy your business operates in, and confirmed before it is applied." />
          <div className="pp-cards">
            {HOW.map((c, i) => (
              <motion.div key={c.title} className="pp-card lpx-card" {...reveal} transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }}>
                <span className="pp-card-icon"><Icon d={c.icon} /></span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </motion.div>
            ))}
          </div>
          <div className="fp-tiers">
            {counts.map(({ t, n }, i) => (
              <motion.div key={t.id} className="fp-tier" data-tier={t.id} {...reveal} transition={{ delay: i * 0.07, duration: 0.5, ease: EASE }}>
                <span className="fp-badge" data-tier={t.id}>{t.label}</span>
                <b>{rateText(t)}</b>
                <small>
                  {t.id === "review" ? "No current GDP data" : t.maxGdp == null ? `GDP per capita ${usd.format(t.minGdp!)} and above` : t.minGdp == null ? `Below ${usd.format(t.maxGdp)}` : `${usd.format(t.minGdp)} to ${usd.format(t.maxGdp)}`}
                </small>
                <small>{n} countries</small>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="lpx-section">
        <div className="lpx-container">
          <Heading eyebrow="Eligibility" title="Eligibility And Rules." lead="Simple rules that would keep pricing fair for every customer. These rules are a draft until approved." />
          <div className="fp-rules">
            {RULES.map((r, i) => (
              <motion.div key={r.title} className="fp-rule lpx-card" {...reveal} transition={{ delay: (i % 4) * 0.06, duration: 0.45, ease: EASE }}>
                <span className="fp-rule-check" aria-hidden="true"><Icon d={r.icon} /></span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="lpx-section">
        <div className="lpx-container">
          <Heading eyebrow="How To Apply" title="Apply In Six Simple Steps." />
          <ol className="fp-steps">
            {STEPS.map((s, i) => (
              <motion.li key={s.title} className="fp-step lpx-card" {...reveal} transition={{ delay: (i % 3) * 0.08, duration: 0.45, ease: EASE }}>
                <span className="pp-step-n">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>
          <div className="fp-apply">
            <Link className="lpx-btn lpx-btn-primary" href="/contact/sales">Request Discount Verification</Link>
          </div>
        </div>
      </section>

      <section className="lpx-section" id="discounts">
        <div className="lpx-container">
          <Heading
            eyebrow="Discount Per Country"
            title="Find Your Country's Price."
            lead={<>Search, filter and sort all {COUNTRIES.length} countries. Listed from the lowest GDP per capita to the highest.</>}
          />
          <DiscountTable />
        </div>
      </section>

      <section className="lpx-section">
        <div className="lpx-container">
          <motion.div className="pp-cta" {...reveal} transition={{ duration: 0.5, ease: EASE }}>
            <div>
              <h2>Questions About Your Country&apos;s Price?</h2>
              <p>Tell us where your business is based and the sales team will explain the plans and what applies to you.</p>
            </div>
            <div className="pp-cta-actions">
              <a className="lpx-btn lpx-btn-primary" href={site.links.bookCall}>Talk To Sales</a>
              <a className="lpx-btn lpx-btn-ghost" href={site.links.signup}>Get Started</a>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
