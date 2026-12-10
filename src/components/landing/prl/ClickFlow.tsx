"use client";

/**
 * Demo visual: channels on the left send clicks into the PRL.gg short link, which
 * redirects each one to the destination on the right. Driven by the demo phase.
 * Pure SVG + CSS, illustrative only.
 */
type Phase = "idle" | "zoom" | "scan" | "done";

const SOURCES = ["WhatsApp", "Instagram", "Email", "QR code", "LinkedIn"];
const YS = [70, 150, 230, 310, 390];
const HUB = { x: 400, y: 230 };
const DEST = { x: 690, y: 230 };

export function ClickFlow({ phase, channel, clicks }: { phase: Phase; channel: string; clicks: number }) {
  const live = phase === "scan" || phase === "done";
  const on = phase !== "idle";
  return (
    <div className="cf" data-phase={phase}>
      <svg viewBox="0 0 800 460" className="cf-svg" role="img" aria-label={`Illustration: clicks from ${channel} pass through the PRL.gg short link to the destination`}>
        <defs>
          <radialGradient id="cf-glow"><stop offset="0" stopColor="#34d399" stopOpacity=".55" /><stop offset="1" stopColor="#34d399" stopOpacity="0" /></radialGradient>
          <linearGradient id="cf-line" x1="0" x2="1"><stop offset="0" stopColor="#34d399" stopOpacity=".15" /><stop offset="1" stopColor="#f5c542" stopOpacity=".9" /></linearGradient>
          <pattern id="cf-grid" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#ffffff" fillOpacity=".06" /></pattern>
        </defs>
        <rect width="800" height="460" fill="url(#cf-grid)" />

        {/* source → hub paths */}
        {SOURCES.map((s, i) => {
          const active = s === channel;
          const d = `M150 ${YS[i]} C 270 ${YS[i]}, 290 ${HUB.y}, ${HUB.x - 60} ${HUB.y}`;
          return (
            <g key={s} className={`cf-src${active ? " is-active" : ""}`}>
              <path d={d} className="cf-path" stroke={active && on ? "url(#cf-line)" : "#ffffff"} strokeOpacity={active && on ? 1 : 0.1} />
              {active && live && [0, 1, 2, 3].map((k) => (
                <circle key={k} r="4.5" className="cf-dot" style={{ offsetPath: `path("${d}")`, animationDelay: `${k * 0.45}s` }} />
              ))}
              <g transform={`translate(30 ${YS[i] - 22})`}>
                <rect width="120" height="44" rx="14" className="cf-chip" />
                <circle cx="22" cy="22" r="5" className="cf-chip-dot" />
                <text x="36" y="27" className="cf-chip-t">{s}</text>
              </g>
            </g>
          );
        })}

        {/* hub → destination */}
        <path d={`M${HUB.x + 60} ${HUB.y} L ${DEST.x - 80} ${DEST.y}`} className="cf-path" stroke={on ? "#f5c542" : "#ffffff"} strokeOpacity={on ? 0.8 : 0.1} strokeDasharray="6 8" />
        {live && [0, 1, 2].map((k) => (
          <circle key={k} r="4" className="cf-dot cf-dot-out" style={{ offsetPath: `path("M${HUB.x + 60} ${HUB.y} L ${DEST.x - 80} ${DEST.y}")`, animationDelay: `${0.9 + k * 0.45}s` }} />
        ))}

        {/* hub */}
        <circle cx={HUB.x} cy={HUB.y} r="120" fill="url(#cf-glow)" className="cf-halo" />
        <circle cx={HUB.x} cy={HUB.y} r="78" className="cf-ring" />
        <circle cx={HUB.x} cy={HUB.y} r="60" className="cf-hub" />
        <text x={HUB.x} y={HUB.y - 4} className="cf-hub-t">PRL.gg</text>
        <text x={HUB.x} y={HUB.y + 16} className="cf-hub-s">/summer</text>

        {/* destination card */}
        <g transform={`translate(${DEST.x - 80} ${DEST.y - 56})`} className="cf-dest">
          <rect width="150" height="112" rx="16" />
          <rect x="14" y="14" width="122" height="44" rx="8" className="cf-dest-img" />
          <rect x="14" y="68" width="90" height="7" rx="3.5" className="cf-dest-l" />
          <rect x="14" y="82" width="60" height="7" rx="3.5" className="cf-dest-l" />
          <text x="75" y="134" className="cf-dest-t">example.com</text>
        </g>

        {/* counter */}
        <g transform={`translate(${HUB.x - 70} 368)`} className="cf-count" opacity={on ? 1 : 0.35}>
          <rect width="140" height="54" rx="14" />
          <text x="70" y="25" className="cf-count-n">{clicks}</text>
          <text x="70" y="42" className="cf-count-t">clicks recorded</text>
        </g>
      </svg>
    </div>
  );
}
