"use client";

import Link from "next/link";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { site } from "@/lib/site";
import { TypedText } from "@/components/TypedText";
import { PromoPopup } from "./PromoPopup";
import { PrlFooter } from "./PrlFooter";
import { Scene } from "./three/SceneHost";
import { HeroRouting } from "./HeroRouting";
import { ClickFlow } from "./ClickFlow";
import { Dash, type DashKind } from "./Dashboards";

/* /prl: the PRL.gg overview landing page, ported from the Design Kit. Every capability comes from the verified list in
   src/content/capabilities.ts and the existing site copy (home page, feature and pricing pages). Nothing is invented:
   screens are labelled vector illustrations with no figures, and prices are not shown because none are published. */

const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, className, style }: { children: ReactNode; delay?: number; className?: string; style?: CSSProperties }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y: reduced ? 0 : 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0.01 : 0.7, delay: reduced ? 0 : delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

const P = {
  link: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7",
  tag: "M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  chart: "M3 3v18h18M7 15l4-4 3 3 6-6",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  share: "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4",
  qr: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  megaphone: "M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1zM16 8a5 5 0 0 1 0 8",
  upload: "M12 21V9M7 14l5-5 5 5M5 3h14",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  browser: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  chat: "M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z",
  briefcase: "M3 8h18v12H3zM8 8V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M3 13h18",
  spark: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z",
  code: "M16 18l6-6-6-6M8 6l-6 6 6 6",
  check: "M20 6L9 17l-5-5",
  arrow: "M5 12h14M12 5l7 7-7 7",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  cursor: "M4 4l7 17 2.5-7.5L21 11z",
  repeat: "M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20",
};
const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });

/* Click (or Enter) opens the illustration full size so small text is always readable. Esc / click closes. */
function Zoom({ alt, big, children }: { alt: string; big: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLDivElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const k = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); setOpen(false); }
      if (e.key === "Tab") { e.preventDefault(); closer.current?.focus(); }
    };
    document.addEventListener("keydown", k, true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closer.current?.focus();
    const el = opener.current;
    return () => {
      document.removeEventListener("keydown", k, true);
      document.body.style.overflow = prev;
      el?.focus();
    };
  }, [open]);
  return (
    <>
      <div ref={opener} role="button" tabIndex={0} className="l3-zoom" aria-label={`Enlarge: ${alt}`} onClick={() => setOpen(true)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(true))}>
        {children}
        <span className="l3-zoom-hint" aria-hidden="true">Click to enlarge</span>
      </div>
      {open &&
        createPortal(
          <div className="ls-page l7 l3-lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}>
            <button ref={closer} type="button" className="l3-lightbox-x" aria-label="Close">×</button>
            <div className="l3-lightbox-dash" onClick={(e) => e.stopPropagation()}>{big}</div>
          </div>,
          document.body,
        )}
    </>
  );
}

type BtnProps = { children: ReactNode; kind?: "primary" | "ghost"; lg?: boolean } & ({ onClick: () => void; href?: never } | { href: string; onClick?: never });
function Btn({ children, kind = "primary", lg = false, ...rest }: BtnProps) {
  const cls = `l7-btn l7-btn-${kind}${lg ? " l7-btn-lg" : ""} l3-btn`;
  const inner = (
    <>
      {children}
      {kind === "primary" && <Icon d={P.arrow} size={16} />}
    </>
  );
  if ("href" in rest && rest.href) {
    const href = rest.href;
    return href.startsWith("/") ? <Link className={cls} href={href}>{inner}</Link> : <a className={cls} href={href}>{inner}</a>;
  }
  return <button type="button" className={cls} onClick={rest.onClick}>{inner}</button>;
}

const Words = ({ text, accent }: { text: string; accent?: string }) => <TypedText text={text} accent={accent} accentClass="l3-accent" />;

function Head({ kicker, title, accent, lead, center = false }: { kicker: string; title: string; accent?: string; lead?: string; center?: boolean }) {
  return (
    <Reveal className={`l3-head${center ? " l3-head-c" : ""}`}>
      <span className="l3-kicker"><i />{kicker}</span>
      <h2 className="l3-h2"><Words text={title} accent={accent} /></h2>
      {lead && <p className="l3-lead">{lead}</p>}
    </Reveal>
  );
}

function Chrome({ label }: { label: string }) {
  return <div className="l7-chrome"><i /><i /><i /><span>{label} · illustration, not a screenshot</span></div>;
}

/* ================================================================ 1. HERO */

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    ref.current.style.setProperty("--my", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  return (
    <section className="l3-hero" id="top" ref={ref} onPointerMove={onMove} aria-labelledby="prl-hero-title">
      <div className="l3-hero-shade" aria-hidden="true" />
      <div className="lpx-container l3-hero-in">
        <div className="l3-hero-copy">
          <Reveal><span className="l3-badge"><span className="l7-dot" /> PRL.GG · Personal Redirect Link</span></Reveal>
          <h1 className="l3-h1" id="prl-hero-title"><Words text="Short Links. Smarter Redirects." accent="Total Control." /></h1>
          <Reveal delay={0.12}>
            <p className="l3-hero-lead">
              PRL.gg is a smart URL shortener and link management platform. Turn long URLs into short, branded links, then customise,
              track, protect and share them, with QR codes, UTM parameters and click analytics around every link.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="l3-actions">
            <Btn lg href={site.links.signup}>Create A Short Link</Btn>
            <Btn lg kind="ghost" onClick={() => scrollToId("showcase")}>Explore The Platform</Btn>
          </Reveal>
          <Reveal delay={0.24}>
            <ul className="l3-ticks">
              <li><Icon d={P.check} size={15} /> Millisecond redirects</li>
              <li><Icon d={P.check} size={15} /> Password &amp; expiry controls</li>
              <li><Icon d={P.check} size={15} /> Click-level analytics</li>
            </ul>
          </Reveal>
        </div>
        {/* routing visual: long URL → prl.gg/summer → rules → destination (illustration, no figures) */}
        <div className="l3-hero-viz"><HeroRouting /></div>
      </div>

      <button type="button" className="l3-scrollcue" onClick={() => scrollToId("demo")} aria-label="Scroll to the interactive demo"><i /></button>
    </section>
  );
}

/* ---- slim ticker under the hero: real capabilities */
function Ticker() {
  const items = ["Custom slugs", "QR codes: PNG · SVG · branded frame", "UTM parameters", "Link analytics", "Password protection", "Link expiration", "Click limits", "Country rules", "Campaigns", "Bulk upload from CSV or Excel", "Profiles", "Browser extension", "Team roles"];
  return (
    <div className="l3-ticker" role="region" aria-label="PRL.gg capabilities">
      <div className="l3-ticker-track">
        {[...items, ...items].map((t, i) => <span key={i} aria-hidden={i >= items.length}>{t}</span>)}
      </div>
    </div>
  );
}

/* ====================================================== 2. INTERACTIVE DEMO */

const CHANNELS = ["WhatsApp", "Instagram", "Email", "QR code"] as const;

function Demo() {
  const focus = useRef(0);
  const discover = useRef(0);
  const [phase, setPhase] = useState<"idle" | "zoom" | "scan" | "done">("idle");
  const [rows, setRows] = useState(0);
  const [channel, setChannel] = useState<(typeof CHANNELS)[number]>("WhatsApp");
  const timers = useRef<number[]>([]);
  const raf = useRef(0);
  const box = useRef<HTMLElement>(null);
  const seen = useInView(box, { once: true, amount: 0.45 });

  const clear = useCallback(() => {
    timers.current.forEach((t) => { clearTimeout(t); clearInterval(t); });
    timers.current = [];
    cancelAnimationFrame(raf.current);
  }, []);
  useEffect(() => clear, [clear]);

  const run = useCallback(() => {
    clear();
    discover.current = 0;
    setRows(0);
    setPhase("zoom");
    focus.current = 1;
    timers.current.push(
      window.setTimeout(() => {
        setPhase("scan");
        const t0 = performance.now();
        const step = (n: number) => {
          const k = Math.min(1, (n - t0) / 1800);
          discover.current = k;
          if (k < 1) raf.current = requestAnimationFrame(step);
          else {
            setPhase("done");
            let i = 0;
            const iv = window.setInterval(() => {
              i += 1;
              setRows(i);
              if (i >= 6) clearInterval(iv);
            }, 240);
            timers.current.push(iv);
          }
        };
        raf.current = requestAnimationFrame(step);
      }, 1900),
    );
  }, [clear]);
  const reset = () => {
    clear();
    focus.current = 0;
    discover.current = 0;
    setPhase("idle");
    setRows(0);
  };
  useEffect(() => {
    if (!seen) return;
    const t = window.setTimeout(run, 500);
    return () => clearTimeout(t);
  }, [seen, run]);

  const stepOf = { idle: 0, zoom: 1, scan: 2, done: 3 }[phase];
  const LABELS = ["Paste", "Shorten", "Share", "Track"];
  return (
    <section className="l3-sec l3-discover" id="demo" ref={box} aria-labelledby="prl-demo-title">
      <span id="about" className="l3-anchor" aria-hidden="true" />
      <div className="lpx-container">
        <Reveal className="l3-head">
          <span className="l3-kicker"><i />Interactive demo · Illustrative</span>
          <h2 className="l3-h2" id="prl-demo-title"><Words text="Paste a long URL." accent="Watch the clicks come in." /></h2>
          <p className="l3-lead">This is how a PRL.gg link works: paste a destination, pick a slug and a channel, and every click is recorded with its source, device and country while the visitor is redirected.</p>
        </Reveal>
        <div className="l3-disc-grid">
          <Reveal className="l3-disc-globe">
            <div className="l3-disc-scene">
              <ClickFlow phase={phase} channel={channel} clicks={rows * 37} />
              <div className={`l3-pin${phase === "idle" ? "" : " is-on"}`} aria-hidden="true"><i /><span>Clicks arriving · {channel}</span></div>
            </div>
            <ol className="l3-steps-row" aria-label="Demo progress">
              {LABELS.map((l, i) => <li key={l} data-on={i <= stepOf}><i />{l}</li>)}
            </ol>
          </Reveal>

          <div className="l3-disc-ui">
            <Reveal className="l3-panel">
              <div className="l3-field"><span>Destination</span><b>example.com/summer-collection</b></div>
              <div className="l3-field"><span>Slug</span><b>PRL.gg/summer</b></div>
              <div className="l3-field l3-field-src">
                <span>Channel</span>
                <div role="radiogroup" aria-label="Channel to share on">
                  {CHANNELS.map((s) => (
                    <button key={s} type="button" role="radio" aria-checked={channel === s} onClick={() => setChannel(s)}>{s}</button>
                  ))}
                </div>
              </div>
              <div className="l3-short" data-on={phase !== "idle"}><small>Your short link</small><b>PRL.gg/summer</b></div>
              <div className="l3-panel-actions">
                <Btn onClick={run}>{phase === "idle" ? "Shorten & share" : "Run again"}</Btn>
                {phase !== "idle" && <button type="button" className="l3-link" onClick={reset}>Reset</button>}
              </div>
            </Reveal>

            <div className="l3-results" aria-live="polite">
              <div className="l3-results-head">
                <span><Icon d={P.chart} size={16} /> Clicks</span>
                <small>{phase === "scan" ? "Link shared, waiting for clicks…" : phase === "done" ? "Clicks recorded as they arrive" : "Waiting for a link"}</small>
              </div>
              <ul>
                {Array.from({ length: 6 }, (_, i) => (
                  <li key={i} data-on={i < rows}>
                    <span className="l3-av"><Icon d={channel === "QR code" ? P.qr : P.cursor} size={16} /></span>
                    <span className="l3-row-main"><b>Click on PRL.gg/summer</b><small>{channel === "QR code" ? "QR scan" : channel} · redirected to the destination</small></span>
                    <span className="l3-chip">Device</span><span className="l3-chip">Country</span>
                    <span className="l3-chip l3-chip-ok"><Icon d={P.check} size={12} /> Recorded</span>
                  </li>
                ))}
              </ul>
              <p className="l3-note">Illustrative simulation. Real clicks, sources, devices and countries appear in your own PRL.gg analytics.</p>
            </div>
            <div className="l3-cta-row"><Btn href={site.links.signup}>Shorten Your First Link</Btn></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================= 3. THE LINK ENGINE */

type StageView = { dash: DashKind; step?: number; alt: string } | { rows: [string, string][] };
const STAGES: { key: string; icon: string; name: string; body: string; view: StageView }[] = [
  { key: "create", icon: P.link, name: "Create", body: "Paste a long URL, choose a slug that means something and PRL.gg creates the short link. Point several slugs at the same destination so every channel gets its own trackable link.", view: { dash: "create", step: 0, alt: "Create link, Link step" } },
  { key: "tag", icon: P.tag, name: "Tag", body: "Build utm_source, utm_medium, utm_campaign, utm_term and utm_content on the UTM Tracking step. If the source doesn't match the URL, PRL.gg warns you before saving.", view: { rows: [["UTM Tracking step", "Every tag shown as the link is built"], ["Source check", "Warns when the source and URL disagree"], ["UTM library", "Saved places, importable from Excel or CSV"]] } },
  { key: "protect", icon: P.shield, name: "Protect", body: "Add a password, set an expiry date, cap clicks for one-time links, allow or block countries, or switch a link off instantly. Rules apply before the visitor reaches the destination.", view: { rows: [["Password", "Visitors enter it before the redirect"], ["Expiry date", "The link disables itself when it passes"], ["Click limit", "Including one-time links"], ["Countries", "Allow or block by country"]] } },
  { key: "measure", icon: P.chart, name: "Measure", body: "Clicks, unique visitors, the click timeline, sources, referrers, devices, browsers and countries, per link and per campaign. Counts update on their own as clicks arrive.", view: { dash: "analytics", alt: "Analytics" } },
];

function StageViewBox({ v }: { v: StageView }) {
  if ("dash" in v)
    return (
      <div className="l3-frame">
        <Chrome label={`PRL.gg · ${v.alt}`} />
        <Zoom alt={`Illustration of PRL.gg ${v.alt}`} big={<Dash kind={v.dash} step={v.step} />}>
          <Dash kind={v.dash} step={v.step} />
        </Zoom>
      </div>
    );
  return (
    <div className="l3-mini">
      {v.rows.map(([k, t]) => <div key={k}><span className="l3-ok"><Icon d={P.check} size={13} /></span><b>{k}</b><small>{t}</small></div>)}
      <p className="l3-note">Illustrative layout of documented PRL.gg settings.</p>
    </div>
  );
}

function Engine({ openFeature }: { openFeature: (k: string) => void }) {
  const stage = useRef(0);
  const [cur, setCur] = useState(0);
  const arts = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          const i = Number((e.target as HTMLElement).dataset.i);
          stage.current = i;
          setCur(i);
        }
      }),
      { rootMargin: "-42% 0px -42% 0px" },
    );
    arts.current.forEach((a) => a && io.observe(a));
    return () => io.disconnect();
  }, []);
  return (
    <section className="l3-sec l3-engine" id="engine">
      <div className="lpx-container">
        <Head kicker="How the link engine works" title="From one long URL to" accent="a link you control." lead="Every PRL.gg link moves through four stages. Scroll to watch the engine change as your link moves through it." />
        <div className="l3-engine-grid">
          <div className="l3-engine-sticky">
            <Scene kind="core" stage={stage} className="l3-engine-scene" />
            <ol className="l3-rail" aria-label="Engine stages">
              {STAGES.map((s, i) => <li key={s.key} data-on={i === cur}><i />{s.name}</li>)}
            </ol>
          </div>
          <div className="l3-engine-steps">
            {STAGES.map((s, i) => (
              <article key={s.key} data-i={i} ref={(el) => { arts.current[i] = el; }} className="l3-stage" data-on={i === cur}>
                <span className="l3-stage-n">0{i + 1}</span>
                <h3><Icon d={s.icon} size={22} /> {s.name}</h3>
                <p>{s.body}</p>
                <StageViewBox v={s.view} />
              </article>
            ))}
            <div className="l3-cta-row">
              <Btn onClick={() => openFeature("analytics")}>Explore Link Analytics</Btn>
              <Btn kind="ghost" onClick={() => scrollToId("how-it-works")}>See How It Works</Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================ 4. FEATURE SHOWCASE */

type View = { dash: DashKind; step?: number } | { rows: [string, string][] } | { flow: string[] };
const TABS: { key: string; label: string; icon: string; title: string; body: string; href: string; view: View }[] = [
  { key: "shorten", label: "Short Links", icon: P.link, title: "Smart URL shortening & custom slugs", body: "Turn long, complicated URLs into clean, memorable short links. Choose a meaningful slug instead of random characters, and point several slugs at one destination.", href: "/features/url-shortening", view: { dash: "create", step: 0 } },
  { key: "links", label: "Links List", icon: P.list, title: "One list for every link", body: "Search, filter and edit every link from one dashboard, with an At a glance row, a Mine / Workspace switch and each link's status: Active, Expired, Protected or Disabled.", href: "/features/link-organization", view: { dash: "links" } },
  { key: "analytics", label: "Analytics", icon: P.chart, title: "Link analytics", body: "Clicks, unique visitors, the click timeline, traffic sources, referrers, devices, browsers and countries, per link and per campaign.", href: "/features/link-analytics", view: { dash: "analytics" } },
  { key: "share", label: "Share & QR", icon: P.qr, title: "Sharing and QR codes", body: "One tap to copy or share to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS. Every short link comes with a QR code as PNG, SVG or a branded frame.", href: "/features/qr-code-generator", view: { dash: "share" } },
  { key: "utm", label: "UTM Builder", icon: P.tag, title: "UTM parameters", body: "Build and manage campaign parameters on any link, then share one clean short URL. Make one link, or a link for each place, in a single pass.", href: "/features/utm-tracking", view: { dash: "create", step: 1 } },
  { key: "security", label: "Security", icon: P.lock, title: "Link security", body: "Password-protected links, expiry dates, click limits, country rules and an instant off switch, all applied before the visitor reaches the destination.", href: "/features/link-security", view: { dash: "create", step: 2 } },
  { key: "campaigns", label: "Campaigns", icon: P.megaphone, title: "Campaign management", body: "Group links by campaign and read performance as one number instead of twenty.", href: "/features/campaign-management", view: { rows: [["Group", "Links by campaign"], ["Read", "The whole campaign as one number"], ["Archive", "Hide a finished campaign; its links stay"]] } },
  { key: "bulk", label: "Bulk Upload", icon: P.upload, title: "Bulk link creation", body: "Upload a CSV or Excel file and generate many short links, slugs, UTM sets and QR codes in a single pass, with a history of every upload.", href: "/features/bulk-link-creation", view: { flow: ["CSV or Excel file", "Bulk upload", "Links, slugs & QR codes"] } },
  { key: "team", label: "Team & Roles", icon: P.users, title: "Team roles and access", body: "Decide who in the team can create, edit, disable or view links. Every link keeps a history of who changed what, and when.", href: "/features/team-link-management", view: { rows: [["Roles", "Owner · Admin · Manager · Member · Viewer"], ["Link history", "Who changed what, and when"], ["Logs", "Sign-ins, actions and data changes"]] } },
  { key: "profiles", label: "Profiles", icon: P.user, title: "Profile pages", body: "Create profile pages for Creator, Business, Personal or Event use, with links, social icons, blocks, cover photos and templates.", href: "/profiles/creator-profile-pages", view: { rows: [["Page types", "Creator · Business · Personal · Event"], ["Design", "Web fonts, header layouts and templates"], ["Profile analytics", "Visits, and clicks per link and icon"]] } },
  { key: "extension", label: "Extension", icon: P.browser, title: "Browser extension", body: "Get the PRL.gg browser extension. The download is pre-configured for your PRL.gg server and tells you when a newer version is available.", href: "/features/browser-extension", view: { flow: ["Get the extension", "Pre-configured for your server", "Update notices"] } },
];

function TabView({ t }: { t: (typeof TABS)[number] }) {
  const v = t.view;
  return (
    <div className="l3-frame l3-frame-lg">
      <Chrome label={`PRL.gg · ${t.label}`} />
      {"dash" in v ? (
        <Zoom alt={`Illustration of PRL.gg ${t.label}`} big={<Dash kind={v.dash} step={v.step} />}>
          <Dash kind={v.dash} step={v.step} />
        </Zoom>
      ) : (
        <div className="l3-ill">
          <div className="l3-ill-head"><span className="l3-card-ico"><Icon d={t.icon} /></span><b>{t.title}</b></div>
          {"rows" in v && v.rows.map(([k, x]) => <div key={k} className="l3-ill-row"><small>{k}</small><b>{x}</b></div>)}
          {"flow" in v && (
            <div className="l3-flow">
              {v.flow.map((f, i) => <span key={f}><b>{f}</b>{i < v.flow.length - 1 && <Icon d={P.arrow} size={16} />}</span>)}
            </div>
          )}
          <p className="l3-note">Illustrative layout built from PRL.gg&apos;s documented features.</p>
        </div>
      )}
    </div>
  );
}

function Showcase({ tab, setTab }: { tab: string; setTab: (k: string) => void }) {
  const t = TABS.find((x) => x.key === tab) ?? TABS[0];
  const tilt = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !tilt.current) return;
    const r = tilt.current.getBoundingClientRect();
    tilt.current.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`);
    tilt.current.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 5}deg`);
  };
  const onKey = (e: KeyboardEvent) => {
    const i = TABS.findIndex((x) => x.key === tab);
    const n = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : null;
    if (n === null) return;
    e.preventDefault();
    const k = TABS[(n + TABS.length) % TABS.length].key;
    setTab(k);
    document.getElementById(`l3-tab-${k}`)?.focus();
  };
  return (
    <section className="l3-sec l3-showcase" id="showcase">
      <span id="features" className="l3-anchor" aria-hidden="true" />
      <div className="lpx-container">
        <Head kicker="Feature showcase" title="Every part of PRL.gg," accent="one click away." lead="Pick a capability and the screen changes with it. These are labelled illustrations of documented features, not screenshots." />
        <div className="l3-show-grid">
          <div className="l3-tabs" role="tablist" aria-label="PRL.gg features" aria-orientation="vertical" onKeyDown={onKey}>
            {TABS.map((x) => (
              <button key={x.key} id={`l3-tab-${x.key}`} type="button" role="tab" aria-selected={x.key === tab} aria-controls="l3-tabpanel" tabIndex={x.key === tab ? 0 : -1} onClick={() => setTab(x.key)}>
                <Icon d={x.icon} size={17} /><span>{x.label}</span>
              </button>
            ))}
          </div>
          <div className="l3-show-stage" id="l3-tabpanel" role="tabpanel" aria-labelledby={`l3-tab-${t.key}`} ref={tilt} onPointerMove={onMove} onPointerLeave={() => { tilt.current?.style.setProperty("--ry", "0deg"); tilt.current?.style.setProperty("--rx", "0deg"); }}>
            <div className="l3-show-glow" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.div key={t.key} className="l3-show-card" initial={{ opacity: 0, y: 18, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: EASE }}>
                <TabView t={t} />
                <div className="l3-show-copy">
                  <h3>{t.title}</h3>
                  <p>{t.body}</p>
                  <small><Link href={t.href}>Read more about {t.label.toLowerCase()} →</Link></small>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="l3-cta-row l3-cta-c">
          <Btn href={site.links.signup}>Try PRL.gg</Btn>
          <Btn kind="ghost" href="/features">Explore All Features</Btn>
        </div>
      </div>
    </section>
  );
}

/* ============================================ 5. INTEGRATIONS (real connections only) */

const HUB = [
  { name: "WhatsApp", icon: P.chat, tag: "Share", body: "Share any short link to WhatsApp in one tap, and give WhatsApp its own slug so it reports separately." },
  { name: "Facebook & Instagram", icon: P.share, tag: "Share", body: "One tap to share to Facebook or Instagram, with clean links that look good wherever you paste them." },
  { name: "LinkedIn", icon: P.briefcase, tag: "Share", body: "Share professional, recognisable links to LinkedIn and see the clicks they bring." },
  { name: "Email & SMS", icon: P.mail, tag: "Share", body: "Copy or share a link to email and SMS, tagged with UTM parameters for the campaign." },
  { name: "QR Codes", icon: P.qr, tag: "Print", body: "Every short link comes with a QR code as PNG, SVG or a branded frame. QR scans show up in analytics." },
  { name: "Browser Extension", icon: P.browser, tag: "Tool", body: "Get the PRL.gg browser extension, pre-configured for your PRL.gg server." },
];

function Integrations() {
  const labels = useRef<(HTMLElement | null)[]>([]);
  return (
    <section className="l3-sec l3-integ" id="integrations">
      <div className="lpx-container">
        <Head kicker="Integrations" title="One link, shared to" accent="every channel." lead="PRL.gg connects with the places your audience already is: share channels, printed QR codes and its own browser extension." />
      </div>
      <Scene kind="hub" labels={labels} className="l3-hub-scene">
        <div className="l3-hub-labels" aria-hidden="true">
          {HUB.map((h, i) => (
            <span key={h.name} className="l3-hub-label" ref={(el) => { labels.current[i] = el; }}>
              <Icon d={h.icon} size={15} />
              {h.name}
            </span>
          ))}
        </div>
        <div className="l3-hub-core" aria-hidden="true">PRL.GG</div>
      </Scene>
      <div className="lpx-container">
        <ul className="l3-hub-list">
          {HUB.map((h) => (
            <li key={h.name}>
              <span className="l3-hub-ico"><Icon d={h.icon} size={20} /></span>
              <div><b>{h.name}</b> <em>{h.tag}</em><p>{h.body}</p></div>
            </li>
          ))}
        </ul>
        <p className="l3-hub-note">
          Need volume? Use <Link href="/features/bulk-link-creation">bulk upload from CSV or Excel</Link>. A public API is not available today;
          PRL.gg is designed with future API integrations in mind.
        </p>
        <div className="l3-cta-row l3-cta-c"><Btn href="/features/link-sharing">Explore Link Sharing</Btn></div>
      </div>
    </section>
  );
}

/* ============================================== 6. HOW IT WORKS (pinned) */

const FLOW: { n: string; icon: string; title: string; body: string; dash: DashKind; step?: number }[] = [
  { n: "Paste", icon: P.link, title: "Paste your URL", body: "Drop in any long destination link: campaign pages, documents, product URLs, forms.", dash: "create", step: 0 },
  { n: "Customize", icon: P.spark, title: "Customize your link", body: "Pick a slug that means something, like PRL.gg/summer or PRL.gg/offer.", dash: "create", step: 4 },
  { n: "Protect", icon: P.shield, title: "Add tracking or protection", body: "Attach UTM parameters, set an expiry date, add a password, or download the QR code.", dash: "create", step: 2 },
  { n: "Track", icon: P.chart, title: "Share and track", body: "Publish anywhere, then watch clicks, sources, devices and countries come in.", dash: "analytics" },
];

function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [s, setS] = useState(0);
  useMotionValueEvent(p, "change", (v) => setS(v < 0.26 ? 0 : v < 0.51 ? 1 : v < 0.76 ? 2 : 3));
  const x = useTransform(p, [0, 0.2, 0.3, 0.46, 0.55, 0.71, 0.8, 1], [-225, -225, -75, -75, 75, 75, 225, 225]);
  const bar = useTransform(p, [0, 1], ["0%", "100%"]);
  const hue = useTransform(p, [0, 0.33, 0.66, 1], ["rgb(23 105 63 / .22)", "rgb(220 192 106 / .16)", "rgb(168 179 90 / .2)", "rgb(79 201 141 / .18)"]);
  const f = FLOW[s];
  return (
    <section className="l3-how" id="how-it-works" ref={ref} aria-labelledby="prl-how-title">
      <div className="l3-how-pin">
        <motion.div className="l3-how-bg" style={{ background: hue }} aria-hidden="true" />
        <span className="l3-how-ghost" aria-hidden="true">{f.n}</span>
        <div className="lpx-container l3-how-in">
          <div className="l3-how-copy">
            <span className="l3-kicker"><i />How PRL.gg works</span>
            <h2 className="l3-h2" id="prl-how-title"><Words text="One link." accent="Four steps." /></h2>
            <ol className="l3-how-list">
              {FLOW.map((x, i) => (
                <li key={x.n} data-on={i === s} data-done={i < s} aria-current={i === s ? "step" : undefined}><span><Icon d={x.icon} size={16} /></span><b>{x.title}</b></li>
              ))}
            </ol>
            <AnimatePresence mode="wait">
              <motion.p key={s} className="l3-how-body" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>{f.body}</motion.p>
            </AnimatePresence>
            <div className="l3-cta-row"><Btn href={site.links.signup}>Create Your First Link</Btn></div>
          </div>
          <div className="l3-how-visual">
            <div className="l3-track-wrap" aria-hidden="true">
              <div className="l3-track">
                {FLOW.map((_, i) => <span key={i} className="l3-plat" data-on={i <= s} style={{ transform: `translate3d(${i * 150 - 225}px,0,0)` }}><i /></span>)}
                <span className="l3-beam" />
                <motion.div className="l3-leadcard" style={{ x }}>
                  <span className="l3-av"><Icon d={P.link} size={15} /></span>
                  <span><b>Link</b><small>{f.n}</small></span>
                </motion.div>
              </div>
            </div>
            <div className="l3-frame l3-how-shot">
              <Chrome label={`PRL.gg · ${f.title}`} />
              <AnimatePresence mode="wait">
                <motion.div key={s} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <Zoom alt={`Illustration of PRL.gg: ${f.title}`} big={<Dash kind={f.dash} step={f.step} />}>
                    <Dash kind={f.dash} step={f.step} />
                  </Zoom>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="l3-prog"><motion.i style={{ width: bar }} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ====================================================== 7. BEFORE vs AFTER */

const BEFORE = ["Long, messy URLs nobody can read", "A new link, and a reprint, every time a destination changes", "Hand-typed UTM tags that break your reports", "No idea which channel brought the click"];
const AFTER = ["Short, branded links on PRL.gg", "Change the destination; the link and QR code stay the same", "UTM parameters built and checked for you", "Clicks by source, device and country"];

function Compare() {
  const [pos, setPos] = useState(92);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const seen = useInView(box, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!seen) return;
    if (reduced) {
      const r = requestAnimationFrame(() => setPos(50));
      return () => cancelAnimationFrame(r);
    }
    let raf = 0;
    const t0 = performance.now() + 250;
    const step = (n: number) => {
      const k = Math.min(1, Math.max(0, (n - t0) / 1400));
      setPos(92 - 42 * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, reduced]);
  const set = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <section className="l3-sec l3-compare" id="compare">
      <div className="lpx-container">
        <Head center kicker="Before vs after" title="Messy links" accent="vs. PRL.gg." lead="Drag the handle to move from long, untracked URLs to links you control." />
        <Reveal>
          <div className="l3-split" ref={box} onPointerDown={(e) => { drag.current = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); set(e.clientX); }} onPointerMove={(e) => drag.current && set(e.clientX)} onPointerUp={() => (drag.current = false)} onPointerCancel={() => (drag.current = false)}>
            <div className="l3-side l3-after">
              <span className="l3-side-tag">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="l7-mark l7-mark-sm" src="/brand/prl-icon.svg" alt="" width={22} height={22} /> With PRL.gg
              </span>
              <ul>{AFTER.map((a) => <li key={a}><span className="l3-ok"><Icon d={P.check} size={13} /></span>{a}</li>)}</ul>
              <div className="l3-tidy" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} style={{ ["--i" as string]: i }}><Icon d={P.link} size={14} /><b /><em /></span>)}</div>
            </div>
            <div className="l3-side l3-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <span className="l3-side-tag">Without PRL.gg</span>
              <ul>{BEFORE.map((b) => <li key={b}><span className="l3-x">×</span>{b}</li>)}</ul>
              <div className="l3-mess" aria-hidden="true">{["example.com/p?id=8842&ref=…", "utm_source=whtsapp", "links_final_v3.xlsx", "which link was this?"].map((n, i) => <span key={n} style={{ ["--i" as string]: i }}>{n}</span>)}</div>
            </div>
            <div className="l3-handle" role="slider" tabIndex={0} aria-label="Compare without and with PRL.gg" aria-valuemin={4} aria-valuemax={96} aria-valuenow={Math.round(pos)} style={{ left: `${pos}%` }} onKeyDown={(e) => { if (e.key === "ArrowLeft") { e.preventDefault(); setPos((q) => Math.max(4, q - 6)); } if (e.key === "ArrowRight") { e.preventDefault(); setPos((q) => Math.min(96, q + 6)); } }}>
              <span><Icon d="M9 6l-6 6 6 6M15 6l6 6-6 6" size={16} /></span>
            </div>
          </div>
        </Reveal>
        <div className="l3-cta-row l3-cta-c"><Btn href={site.links.signup}>Switch To Smarter Links</Btn></div>
      </div>
    </section>
  );
}

/* =================================================== 8. WHO IT IS FOR */

const AUDIENCE = [
  { icon: P.megaphone, name: "Marketers", body: "Track campaign performance and see where traffic comes from.", href: "/use-cases/marketers" },
  { icon: P.briefcase, name: "Businesses", body: "Professional branded links for marketing, sales and everyday communication.", href: "/use-cases/businesses" },
  { icon: P.users, name: "Agencies", body: "Manage links and campaigns for many clients without mixing anything up.", href: "/use-cases/agencies" },
  { icon: P.spark, name: "Creators", body: "Clean, memorable links across social media and content platforms.", href: "/use-cases/creators" },
  { icon: P.code, name: "Developers", body: "Editable links in products and docs today, with an API on the roadmap.", href: "/use-cases/developers" },
];

function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !el.current) return;
    const r = el.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.current.style.setProperty("--ry", `${x * 14}deg`);
    el.current.style.setProperty("--rx", `${-y * 14}deg`);
    el.current.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.current.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => ["--rx", "--ry"].forEach((k) => el.current?.style.setProperty(k, "0deg"));
  return <div ref={el} className={className} onPointerMove={move} onPointerLeave={leave}>{children}</div>;
}

function Audience() {
  return (
    <section className="l3-sec l3-aud" id="audience">
      <div className="lpx-container">
        <Head kicker="Who it is for" title="Built for everyone who" accent="shares a link." />
        <div className="l3-aud-grid">
          {AUDIENCE.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.06} className="l3-aud-cell">
              <Tilt className="l3-aud-card">
                <span className="l3-aud-no">0{i + 1}</span>
                <span className="l3-aud-ico"><Icon d={a.icon} size={26} /></span>
                <h3>{a.name}</h3>
                <p>{a.body}</p>
                <Link className="l3-aud-link" href={a.href}>PRL.gg for {a.name.toLowerCase()} <Icon d={P.arrow} size={14} /></Link>
                <span className="l3-aud-glow" aria-hidden="true" />
              </Tilt>
            </Reveal>
          ))}
        </div>
        <div className="l3-cta-row l3-cta-c"><Btn href="/use-cases">Find Your Use Case</Btn></div>
      </div>
    </section>
  );
}

/* ============================================================ 9. PRICING (honest: none published) */

function Pricing() {
  return (
    <section className="l3-sec l3-pricing" id="pricing">
      <div className="lpx-container">
        <Head center kicker="Pricing" title="Plans for every workspace," accent="quoted for you." lead="PRL.gg workspaces run on subscription plans. Plan names and prices have not been published on this website yet, so the honest answer is: talk to the sales team for a quote." />
        <div className="l3-price">
          <Reveal className="l3-price-main">
            <span className="l3-price-tag"><span className="l7-dot" /> Prices not published yet</span>
            <h3>Get an accurate quote from the sales team</h3>
            <p>Note roughly how many links you create, how many people will use the workspace and which capabilities matter most, then book a call. Choose a time, or meet now via Google Meet.</p>
            <ul>
              <li><span className="l3-ok"><Icon d={P.check} size={13} /></span>Plans can be changed or cancelled inside the app</li>
              <li><span className="l3-ok"><Icon d={P.check} size={13} /></span>A plan change applies straight away for the whole team</li>
              <li><span className="l3-ok"><Icon d={P.check} size={13} /></span>Invoice details, including company registration number, can be added</li>
            </ul>
            <div className="l3-cta-row">
              <Btn href={site.links.bookCall}>Book A Call</Btn>
              <Btn kind="ghost" href="/pricing">How Pricing Works</Btn>
            </div>
          </Reveal>
          <div className="l3-price-side">
            <Reveal delay={0.06}>
              <Link className="l3-price-card" href="/pricing">
                <span className="l3-card-ico"><Icon d={P.list} /></span>
                <span><b>Pricing &amp; plans</b><small>How plans work, why prices aren&apos;t shown and what to ask on the call.</small></span>
              </Link>
            </Reveal>
            <Reveal delay={0.12}>
              <Link className="l3-price-card" href="/pricing/fair-price-guarantee">
                <span className="l3-card-ico"><Icon d={P.globe} /></span>
                <span><b>Fair Price Guarantee<em>Draft</em></b><small>A proposed regional pricing approach. Rates are still to be confirmed.</small></span>
              </Link>
            </Reveal>
            <Reveal delay={0.18}>
              <Link className="l3-price-card" href="/contact/sales">
                <span className="l3-card-ico"><Icon d={P.chat} /></span>
                <span><b>Talk to sales</b><small>What to expect on the call and how to get a quote.</small></span>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================== 12. FINAL CTA */

function FinalCta() {
  return (
    <section className="l3-final" id="get-started" aria-labelledby="prl-final-title">
      <Scene kind="globe" speed={0.035} distance={6.4} className="l3-final-scene" />
      <div className="l3-final-shade" aria-hidden="true" />
      <div className="l3-chip-float l3-cf-a" aria-hidden="true"><Icon d={P.link} size={14} /> Link created</div>
      <div className="l3-chip-float l3-cf-b" aria-hidden="true"><Icon d={P.qr} size={14} /> QR code ready</div>
      <div className="l3-chip-float l3-cf-c" aria-hidden="true"><Icon d={P.chart} size={14} /> Clicks tracked</div>
      <div className="lpx-container l3-final-in">
        <Reveal>
          <span className="l3-kicker"><i />Get started</span>
          <h2 className="l3-h2 l3-final-h" id="prl-final-title"><Words text="Every Link You Share," accent="Under Your Control." /></h2>
          <p className="l3-lead">Create your account, paste your first long URL and share a short link you can change, protect and track.</p>
          <div className="l3-actions l3-actions-c">
            <Btn lg href={site.links.signup}>Create A Short Link</Btn>
            <Btn lg kind="ghost" href={site.links.bookCall}>Talk To Sales</Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------- sticky CTA */

function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => {
      const y = window.scrollY;
      const nearEnd = window.innerHeight + y > document.documentElement.scrollHeight - 1100;
      setShow(y > 700 && !nearEnd);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    const h = document.documentElement;
    if (show) h.dataset.prlSticky = "";
    else delete h.dataset.prlSticky;
    return () => { delete h.dataset.prlSticky; };
  }, [show]);
  return (
    <div className="l7-sticky" data-show={show} aria-hidden={!show} inert={!show}>
      <span className="l7-sticky-text"><span className="l7-dot" /> Short links, smarter redirects, total control</span>
      <div className="l7-sticky-actions">
        <button type="button" className="l7-btn l7-btn-ghost" onClick={() => scrollToId("pricing")}>Pricing</button>
        <a className="l7-btn l7-btn-primary" href={site.links.signup}>Create A Short Link</a>
      </div>
    </div>
  );
}

export function PrlLanding({ faq, year }: { faq: ReactNode; year: number }) {
  const [tab, setTab] = useState("shorten");
  const openFeature = (k: string) => {
    setTab(k);
    scrollToId("showcase");
  };
  const explore = () => scrollToId("showcase");

  // The page brings its own footer: hide the site footer while this page is showing (removed again when it hides).
  useEffect(() => {
    const h = document.documentElement;
    h.dataset.prlLanding = "";
    return () => { delete h.dataset.prlLanding; };
  }, []);

  return (
    <div className="ls-page l7 l3" data-section="" data-in="" data-no-motion="">
      <Hero />
      <Ticker />
      <Demo />
      <Engine openFeature={openFeature} />
      <Showcase tab={tab} setTab={setTab} />
      <Integrations />
      <HowItWorks />
      <Compare />
      <Audience />
      <Pricing />
      <div className="l3-faq" id="faq">
        <div className="l3-faq-in">{faq}</div>
      </div>
      <FinalCta />
      <StickyCta />
      <PromoPopup onExplore={explore} />
      <PrlFooter year={year} />
    </div>
  );
}
