/* Vector illustrations of PRL.gg screens, built only from documented features (src/content/capabilities.ts):
   step-by-step Create link, the Links list, Analytics, and Share / QR. They are NOT screenshots. Sample slugs are the
   examples PRL.gg itself uses (PRL.gg/summer, /offer, /proposal, /flash); destinations use example.com; there are
   no figures anywhere (values are shown as neutral placeholder bars). Everything scales with its container. */

const I = ({ d, s = 1 }: { d: string; s?: number }) => (
  <svg width={`${s}em`} height={`${s}em`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const PATH = {
  link: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5",
  check: "M20 6L9 17l-5-5",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20",
  tag: "M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  qr: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4",
  chev: "m6 9 6 6 6-6",
  filter: "M4 6h16M7 12h10M10 18h4",
  download: "M12 3v12M7 10l5 5 5-5M5 21h14",
  share: "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4",
  chart: "M3 3v18h18M7 15l4-4 3 3 6-6",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
};

const Ph = ({ w = 3 }: { w?: number }) => <span className="l3d-ph" style={{ width: `${w}em` }} aria-hidden="true" />;

export const CREATE_STEPS = ["Link", "UTM Tracking", "Security", "Scheduling", "Review"] as const;

export function DashCreate({ step = 0 }: { step?: number }) {
  return (
    <div className="l3d-wrap" role="img" aria-label={`Illustration of the PRL.gg Create link screen, ${CREATE_STEPS[step]} step`}>
      <div className="l3d" aria-hidden="true">
        <div className="l3d-row l3d-between">
          <div>
            <b className="l3d-h">Create link</b>
            <small className="l3d-sub">Five steps, every UTM tag shown as you build</small>
          </div>
          <span className="l3d-chip">Mine</span>
        </div>
        <ol className="l3d-steps">
          {CREATE_STEPS.map((s, i) => (
            <li key={s} className={i === step ? "is-on" : i < step ? "is-done" : ""}>
              <em>{i < step ? <I d={PATH.check} s={0.8} /> : i + 1}</em>
              <span>{s}</span>
            </li>
          ))}
        </ol>

        {step === 0 && (
          <>
            <span className="l3d-cap l3d-mt">Destination URL</span>
            <div className="l3d-bar">
              <I d={PATH.link} s={1.1} />
              <span>https://example.com/summer-collection</span>
              <em className="l3d-btn l3d-btn-soft"><I d={PATH.check} /> Test destination</em>
            </div>
            <span className="l3d-cap l3d-mt">Slug</span>
            <div className="l3d-slug"><span>PRL.gg/</span><b>summer</b><i className="l3d-caret" /></div>
            <p className="l3d-note">Choose a slug that means something. Many slugs can point at the same destination.</p>
          </>
        )}
        {step === 1 && (
          <>
            <div className="l3d-seg l3d-mt"><span className="is-on">One link</span><span>A link for each place</span></div>
            <div className="l3d-grid2">
              {[["utm_source", "whatsapp"], ["utm_medium", "social"], ["utm_campaign", "summer"], ["utm_content", "story"]].map(([k, v]) => (
                <div key={k} className="l3d-field"><small>{k}</small><b>{v}</b></div>
              ))}
            </div>
            <div className="l3d-url"><small>Tagged URL</small><span>example.com/summer-collection?<b>utm_source=whatsapp</b>&amp;<b>utm_medium=social</b>&amp;<b>utm_campaign=summer</b></span></div>
          </>
        )}
        {step === 2 && (
          <div className="l3d-toggles">
            {[
              [PATH.lock, "Password", "Visitors enter it before the redirect", true],
              [PATH.users, "Click limit", "Disable after a set number of clicks", false],
              [PATH.globe, "Countries", "Allow or block visitors by country", true],
            ].map(([d, t, s, on]) => (
              <div key={t as string} className="l3d-opt">
                <span className="l3d-optico"><I d={d as string} s={1.1} /></span>
                <span><b>{t as string}</b><small>{s as string}</small></span>
                <i className={`l3d-switch${on ? " is-on" : ""}`} />
              </div>
            ))}
          </div>
        )}
        {step === 3 && (
          <div className="l3d-toggles">
            <div className="l3d-opt">
              <span className="l3d-optico"><I d={PATH.clock} s={1.1} /></span>
              <span><b>Expiry date and time</b><small>PRL.gg disables the link automatically when it passes</small></span>
              <i className="l3d-switch is-on" />
            </div>
            <div className="l3d-grid2"><div className="l3d-field"><small>Date</small><Ph w={5} /></div><div className="l3d-field"><small>Time</small><Ph w={3} /></div></div>
            <p className="l3d-note">Extend or reactivate later without reissuing the link.</p>
          </div>
        )}
        {step === 4 && (
          <div className="l3d-review">
            {[["Short link", "PRL.gg/summer"], ["Destination", "example.com/summer-collection"], ["UTM", "whatsapp · social · summer"], ["Security", "Password on"], ["Expiry", "Set"]].map(([k, v]) => (
              <div key={k}><small>{k}</small><b>{v}</b></div>
            ))}
          </div>
        )}

        <div className="l3d-row l3d-between l3d-mt">
          <span className="l3d-pill">{step === 0 ? "Cancel" : "Back"}</span>
          <em className="l3d-btn">{step === 4 ? "Create link" : "Continue"}</em>
        </div>
      </div>
    </div>
  );
}

const LINKS = [
  { slug: "summer", dest: "example.com/summer-collection", st: "Active", tone: "ok", qr: true },
  { slug: "offer", dest: "example.com/offer", st: "Protected", tone: "info", qr: true },
  { slug: "proposal", dest: "example.com/proposal.pdf", st: "Expired", tone: "warn", qr: false },
  { slug: "flash", dest: "example.com/flash-sale", st: "Disabled", tone: "off", qr: true },
];

export function DashLinks() {
  return (
    <div className="l3d-wrap" role="img" aria-label="Illustration of the PRL.gg Links list: an At a glance row, a Mine or Workspace switch, and links with their status">
      <div className="l3d l3d-leads" aria-hidden="true">
        <div className="l3d-row l3d-between">
          <b className="l3d-h">Links</b>
          <div className="l3d-seg"><span className="is-on">Mine</span><span>Workspace</span></div>
        </div>
        <span className="l3d-cap l3d-mt">At a glance · 7 / 30 / 90 days</span>
        <div className="l3d-glance">
          {["Links", "Clicks", "Visitors", "Top link", "No clicks yet", "Ending soon"].map((k) => (
            <div key={k}><small>{k}</small><Ph w={2.6} /></div>
          ))}
        </div>
        <div className="l3d-panel">
          <div className="l3d-tool">
            <span className="l3d-input"><I d={PATH.search} /> Search links…</span>
            <span className="l3d-pill"><I d={PATH.filter} /> Person · Date · QR code</span>
            <span className="l3d-grow" />
            <span className="l3d-pill"><I d={PATH.download} /> Download</span>
          </div>
          <div className="l3d-lth">
            <span>Short link</span><span>Destination</span><span>Clicks</span><span>Visitors</span><span>QR</span><span>Status</span>
          </div>
          {LINKS.map((l) => (
            <div key={l.slug} className="l3d-ltr">
              <span className="l3d-co"><b>PRL.gg/{l.slug}</b></span>
              <span className="l3d-dest">{l.dest}</span>
              <span><Ph w={2.2} /></span>
              <span><Ph w={2} /></span>
              <span className="l3d-qrcell">{l.qr ? <I d={PATH.qr} /> : <small>—</small>}</span>
              <span><em className={`l3d-st l3d-st-${l.tone}`}>{l.st}</em></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DashAnalytics() {
  return (
    <div className="l3d-wrap" role="img" aria-label="Illustration of PRL.gg Analytics: a performance chart, and breakdowns by source, device, browser and country">
      <div className="l3d" aria-hidden="true">
        <div className="l3d-row l3d-between">
          <div>
            <b className="l3d-h">Analytics</b>
            <small className="l3d-sub">Per link and per campaign · counts update as clicks arrive</small>
          </div>
          <div className="l3d-seg l3d-seg-src"><span>Daily</span><span className="is-on">Weekly</span><span>Monthly</span><span>Yearly</span></div>
        </div>
        <div className="l3d-chart">
          <small>Performance · compared with the previous span</small>
          <svg viewBox="0 0 400 110" preserveAspectRatio="none">
            <path className="l3d-chart-prev" d="M0 88 C40 80 70 84 100 72 S160 66 200 70 S270 56 300 60 S360 48 400 52" />
            <path className="l3d-chart-area" d="M0 84 C40 70 70 76 100 58 S160 44 200 50 S270 26 300 32 S360 14 400 20 V110 H0Z" />
            <path className="l3d-chart-line" d="M0 84 C40 70 70 76 100 58 S160 44 200 50 S270 26 300 32 S360 14 400 20" />
          </svg>
        </div>
        <div className="l3d-four">
          {[["Sources", ["WhatsApp", "Instagram", "Email", "QR scans"]], ["Devices", ["Mobile", "Desktop", "Tablet"]], ["Browsers", ["Browser A", "Browser B", "Browser C"]], ["Countries", ["Country A", "Country B", "Country C"]]].map(([t, rows]) => (
            <div key={t as string} className="l3d-card">
              <b>{t as string}</b>
              {(rows as string[]).map((r, i) => (
                <span key={r} className="l3d-hbar"><small>{r}</small><i style={{ width: `${82 - i * 18}%` }} /></span>
              ))}
            </div>
          ))}
        </div>
        <p className="l3d-note">Bar lengths are decorative. Your real numbers appear in your own PRL.gg analytics.</p>
      </div>
    </div>
  );
}

/* A decorative QR-like pattern (not a scannable code). */
const QR_CELLS = Array.from({ length: 21 * 21 }, (_, i) => {
  const x = i % 21;
  const y = Math.floor(i / 21);
  const finder = (a: number, b: number) => a >= 0 && a < 7 && b >= 0 && b < 7 && (a === 0 || a === 6 || b === 0 || b === 6 || (a > 1 && a < 5 && b > 1 && b < 5));
  if (finder(x, y) || finder(x - 14, y) || finder(x, y - 14)) return true;
  if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) return false;
  return ((x * 7 + y * 13 + x * y) % 5) < 2;
});

export function DashShare() {
  return (
    <div className="l3d-wrap" role="img" aria-label="Illustration of PRL.gg sharing: copy the short link, share to WhatsApp, Facebook, Instagram, LinkedIn, email or SMS, and download its QR code as PNG, SVG or a branded frame">
      <div className="l3d l3d-share" aria-hidden="true">
        <div>
          <b className="l3d-h">Share link</b>
          <div className="l3d-bar">
            <I d={PATH.link} s={1.1} />
            <span><b>PRL.gg/summer</b></span>
            <em className="l3d-btn"><I d={PATH.copy} /> Copy</em>
          </div>
          <span className="l3d-cap l3d-mt">Share to</span>
          <div className="l3d-chans">
            {["WhatsApp", "Facebook", "Instagram", "LinkedIn", "Email", "SMS"].map((c) => (
              <span key={c}><I d={PATH.share} s={0.9} /> {c}</span>
            ))}
          </div>
          <p className="l3d-note">Change the destination later. The link and every printed QR code keep working.</p>
        </div>
        <div className="l3d-qr">
          <svg viewBox="0 0 21 21" shapeRendering="crispEdges">
            {QR_CELLS.map((on, i) => on && <rect key={i} x={i % 21} y={Math.floor(i / 21)} width="1" height="1" />)}
          </svg>
          <small>Decorative pattern, not a real code</small>
          <div className="l3d-row l3d-wrapchips">
            <span className="l3d-chip">PNG</span><span className="l3d-chip">SVG</span><span className="l3d-chip">Branded frame</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export type DashKind = "create" | "links" | "analytics" | "share";

export function Dash({ kind, step }: { kind: DashKind; step?: number }) {
  if (kind === "create") return <DashCreate step={step} />;
  if (kind === "links") return <DashLinks />;
  if (kind === "analytics") return <DashAnalytics />;
  return <DashShare />;
}
