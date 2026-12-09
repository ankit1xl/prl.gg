"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { site } from "@/lib/site";

/* Footer used only on /prl. Every link points at a section on this page or an existing route.
   Social icons are intentionally absent: the site has no confirmed PRL.gg social profile URLs yet (site.social holds placeholders). */

type L = { label: string; href: string };
const COLS: { title: string; links: L[] }[] = [
  { title: "Product", links: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Integrations", href: "#integrations" },
    { label: "Pricing", href: "#pricing" },
  ] },
  { title: "Company", links: [
    { label: "About PRL.gg", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Recognition", href: "/about/awards" },
    { label: "Fair Pricing", href: "/pricing/fair-price-guarantee" },
  ] },
  { title: "Resources", links: [
    { label: "Guides", href: "/guides" },
    { label: "FAQs", href: "#faq" },
    { label: "Support", href: "/support" },
    { label: "What's New", href: "/whats-new" },
  ] },
  { title: "Legal", links: [
    { label: "Privacy Policy", href: "/legal/privacy" },
    { label: "Terms Of Service", href: "/legal/terms" },
    { label: "Cookie Policy", href: "/legal/cookies" },
    { label: "Accessibility", href: "/legal/accessibility" },
  ] },
];

const toSection = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
  const el = document.getElementById(hash.slice(1));
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", hash);
};

export function PrlFooter({ year }: { year: number }) {
  return (
    <footer className="l7f" aria-labelledby="l7f-title" data-no-motion="">
      <div className="l7f-glow" aria-hidden="true" />
      <div className="lpx-container l7f-in">
        <div className="l7f-top">
          <div className="l7f-brand">
            <a href="#top" className="l7f-logo" onClick={(e) => toSection(e, "#top")} aria-label="PRL.gg, back to top">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="l7f-mark" src="/brand/prl-icon.svg" alt="" width={42} height={42} />
              <span>PRL.gg</span>
            </a>
            <p id="l7f-title" className="l7f-tagline">Short Links. Smarter Redirects. Total Control.</p>
            <p className="l7f-desc">{site.description}</p>
            <div className="l7f-actions">
              <a className="l7-btn l7-btn-primary l3-btn" href={site.links.signup}>Create A Short Link</a>
              <a className="l7-btn l7-btn-ghost" href={site.links.login}>Log In</a>
            </div>
          </div>

          <nav className="l7f-cols" aria-label="PRL.gg overview footer">
            {COLS.map((c) => (
              <div key={c.title} className="l7f-col">
                <h3>{c.title}</h3>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.href.startsWith("#") ? (
                        <a href={l.href} onClick={(e) => toSection(e, l.href)}>{l.label}</a>
                      ) : (
                        <Link href={l.href}>{l.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="l7f-bar">
          <p>© {year} {site.name}. All rights reserved.</p>
          <div className="l7f-bar-links">
            <Link href="/ecosystem/integrations">API Integration</Link>
            <Link href="/">Main Website</Link>
            <Link href="/site-map">All Pages</Link>
            <a href="#top" onClick={(e) => toSection(e, "#top")}>Back To Top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
