import type { CSSProperties } from "react";

/*
 * Hero visual for /prl: a long URL flows into the prl.gg/summer hub (with a holographic QR code), and
 * glowing streams carry clicks out to the rules PRL.gg applies: destination, link controls, country
 * rules, password protection and live analytics. SVG + CSS only (no WebGL, no new dependencies).
 *
 * Everything shown is a real PRL.gg capability (src/content/capabilities.ts). It is an illustration:
 * no click counts or latency figures are shown, because PRL.gg publishes none.
 * Styles: .rt-* in src/app/prl/prl.css. Tilt follows the hero's --mx/--my pointer variables.
 */

/* Decorative QR pattern (21×21, three finder squares, fixed pseudo-random modules). Not scannable on purpose. */
const QR_PATH = (() => {
  const n = 21;
  const finder = (x: number, y: number) => x < 7 && y < 7;
  const inFinder = (x: number, y: number) => finder(x, y) || finder(n - 1 - x, y) || finder(x, n - 1 - y);
  const ring = (x: number, y: number) => {
    const lx = x < 7 ? x : n - 1 - x;
    const ly = y < 7 ? y : n - 1 - y;
    const d = Math.max(Math.abs(lx - 3), Math.abs(ly - 3));
    return d === 3 || d <= 1;
  };
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  let d = "";
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const on = inFinder(x, y) ? ring(x, y) : (x === 7 || y === 7 || x === n - 8 || y === n - 8) ? false : rnd() > 0.52;
      if (on) d += `M${x} ${y}h1v1h-1z`;
    }
  }
  return d;
})();

const LONG_URL = "https://example.com/shop/summer-collection-sale-2026?utm_source=promo";

/* Wires in design units (600 × 600). Each is drawn three times: base line, flowing dashes, travelling packet. */
const WIRES: { id: string; d: string; delay: number }[] = [
  { id: "in", d: "M198 292 C214 292 226 292 240 292", delay: 0 },
  { id: "dest", d: "M286 262 C286 200 232 176 232 122", delay: 0.3 },
  { id: "ctrl", d: "M430 280 C448 268 430 190 452 182", delay: 0.9 },
  { id: "geo", d: "M430 304 C448 318 430 388 452 388", delay: 1.4 },
  { id: "sec", d: "M372 322 C372 400 383 436 383 482", delay: 1.9 },
  { id: "ana", d: "M262 318 C236 346 198 338 178 374", delay: 2.4 },
];

const Ico = ({ d, size = 14 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const I = {
  link: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7",
  target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  sliders: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  chart: "M3 3v18h18M7 15l4-4 3 3 6-7",
  repeat: "M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3",
  check: "M20 6L9 17l-5-5",
  x: "M18 6L6 18M6 6l12 12",
};

const z = (n: number) => ({ "--z": `${n}px` }) as CSSProperties;

export function HeroRouting() {
  return (
    <div
      className="rt"
      role="img"
      aria-label="Illustration: a long URL becomes the short link prl.gg/summer with a QR code. Its clicks pass through link controls, country rules and password protection to the active destination, while analytics count each click."
    >
      <div className="rt-stage" aria-hidden="true">
        <svg className="rt-wires" viewBox="0 0 600 600" preserveAspectRatio="none">
          <defs>
            <linearGradient id="rt-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#dcc06a" />
              <stop offset=".5" stopColor="#4fc98d" />
              <stop offset="1" stopColor="#8be3b6" />
            </linearGradient>
            <filter id="rt-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          {WIRES.map((w) => (
            <g key={w.id} style={{ "--d": `${w.delay}s` } as CSSProperties}>
              <path d={w.d} className="rt-wire" pathLength={100} />
              <path d={w.d} className="rt-flow" pathLength={100} />
              <path d={w.d} className="rt-pkt" pathLength={100} filter="url(#rt-glow)" />
            </g>
          ))}
        </svg>

        {/* input */}
        <div className="rt-card rt-long" style={z(10)}>
          <span className="rt-k">Long URL</span>
          <code className="rt-url">{LONG_URL}</code>
        </div>
        <span className="rt-pipe" />

        {/* hub + holographic QR */}
        <div className="rt-core">
          <div className="rt-qr">
            <svg viewBox="-2 -2 25 25" shapeRendering="crispEdges"><path d={QR_PATH} /></svg>
            <span className="rt-beam" />
          </div>
          <div className="rt-hub" style={z(40)}>
            <span className="rt-hub-ico"><Ico d={I.link} size={15} /></span>
            <span className="rt-hub-txt"><small>Short link</small><b>prl.gg/summer</b></span>
            <span className="rt-live" />
          </div>
        </div>
        <span className="rt-pipe rt-pipe-out" />

        {/* outputs */}
        <div className="rt-outs">
          <div className="rt-card rt-dest" style={z(24)}>
            <span className="rt-ico"><Ico d={I.target} /></span>
            <span className="rt-grow"><span className="rt-k">Redirect destination</span><b>Summer campaign</b></span>
            <span className="rt-pill">Active</span>
          </div>
          <div className="rt-card rt-ctrl" style={z(30)}>
            <span className="rt-head"><Ico d={I.sliders} /> Link controls</span>
            {([["Password", true], ["Expiry date", true], ["Click limit", false], ["Country rules", true]] as const).map(([s, on]) => (
              <span key={s} className="rt-row">{s}<i className="rt-tgl" data-on={on} /></span>
            ))}
          </div>
          <div className="rt-card rt-geo" style={z(20)}>
            <span className="rt-head"><Ico d={I.globe} /> Country rules</span>
            <small className="rt-sub">Allow or block by country</small>
            <span className="rt-chips">
              <span className="rt-chip"><Ico d={I.check} size={10} /> US</span>
              <span className="rt-chip"><Ico d={I.check} size={10} /> GB</span>
              <span className="rt-chip"><Ico d={I.check} size={10} /> IN</span>
              <span className="rt-chip rt-chip-off"><Ico d={I.x} size={10} /> Blocked</span>
            </span>
          </div>
          <div className="rt-card rt-sec" style={z(26)}>
            <span className="rt-ico"><Ico d={I.lock} /></span>
            <span className="rt-grow"><span className="rt-k">Security &amp; control</span><b>Password protection</b></span>
            <span className="rt-pill">On</span>
          </div>
          <div className="rt-card rt-ana" style={z(16)}>
            <span className="rt-head"><Ico d={I.chart} /> Live analytics</span>
            <small className="rt-sub">Counts update as clicks arrive</small>
            <svg className="rt-chart" viewBox="0 0 240 70" preserveAspectRatio="none">
              <defs>
                <linearGradient id="rt-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#4fc98d" stopOpacity=".45" />
                  <stop offset="1" stopColor="#4fc98d" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="rt-area" d="M0 62 L24 58 L48 60 L72 50 L96 52 L120 40 L144 42 L168 30 L192 26 L216 16 L240 8 L240 70 L0 70Z" />
              <path className="rt-line" d="M0 62 L24 58 L48 60 L72 50 L96 52 L120 40 L144 42 L168 30 L192 26 L216 16 L240 8" pathLength={100} />
              <circle className="rt-dot" cx="240" cy="8" r="4" />
            </svg>
            <span className="rt-foot"><i className="rt-live" /> Millisecond redirects</span>
          </div>
        </div>

        {/* notification tags */}
        <div className="rt-card rt-tag rt-tag-a" style={z(50)}>
          <span className="rt-ok"><Ico d={I.link} /></span>
          <span><b>Short link created</b><small>PRL.gg/summer · QR code ready</small></span>
        </div>
        <div className="rt-card rt-tag rt-tag-b" style={z(44)}>
          <span className="rt-ok"><Ico d={I.repeat} /></span>
          <span><b>Destination changed</b><small>Same link · same printed QR code</small></span>
        </div>
      </div>
      <p className="rt-note">Illustration, not a screenshot</p>
    </div>
  );
}
