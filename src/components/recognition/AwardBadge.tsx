"use client";

import { useId, useRef, type PointerEvent, type ReactNode } from "react";
import type { Recognition } from "@/content/recognition";

/** Fine laurel wreath (two mirrored branches), drawn with currentColor. */
export function Laurel({ className }: { className?: string }) {
  const leaves = [0, 1, 2, 3, 4, 5, 6];
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "translate(120 0) scale(-1 1)" : undefined}>
          <path d="M52 104C26 96 12 72 16 44C17 36 20 29 24 23" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity=".8" />
          {leaves.map((i) => {
            const t = i / (leaves.length - 1);
            const cx = 44 - t * 26 - Math.sin(t * Math.PI) * 6;
            const cy = 101 - t * 74;
            const rot = -70 + t * 55;
            return <path key={i} d="M0 0C3-5 3-11 0-15C-3-11-3-5 0 0Z" fill="currentColor" opacity={0.95 - t * 0.35} transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(1.05 - t * 0.3).toFixed(2)})`} />;
          })}
        </g>
      ))}
    </svg>
  );
}

/** Metallic medallion: gold rim for verified, cool silver for potential. */
export function Medallion({ tone, size = 120, children }: { tone: "gold" | "silver"; size?: number; children: ReactNode }) {
  return (
    <div className={`rc-medal rc-medal-${tone}`} style={{ width: size, height: size }} aria-hidden="true">
      <Laurel className="rc-laurel" />
      <span className="rc-medal-rim">
        <span className="rc-medal-face">
          <span className="rc-medal-mark">{children}</span>
        </span>
      </span>
    </div>
  );
}

/** Laurel medallion badge card. Year, "Verified" and the proof link only render for verified entries. */
export function AwardBadge({ item }: { item: Recognition }) {
  const ref = useRef<HTMLElement>(null);
  const titleId = useId();
  const verified = item.status === "verified";
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <article ref={ref} aria-labelledby={titleId} className={`rc-badge ${verified ? "is-verified" : "is-potential"}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <span className={`rc-pill ${verified ? "rc-pill-ok" : "rc-pill-pot"}`}><i aria-hidden="true" />{verified ? "Verified" : "Potential Platform"}</span>
      <Medallion tone={verified ? "gold" : "silver"}>{item.mark}</Medallion>
      <p className="rc-platform">{item.platform}</p>
      <h3 id={titleId} className="rc-title">{item.title}</h3>
      <p className="rc-cat">{item.category}{verified && item.year ? ` · ${item.year}` : ""}</p>
      <p className="rc-desc">{item.description}</p>
      {verified && item.proofUrl && (
        <a className="rc-link" href={item.proofUrl} target="_blank" rel="noopener noreferrer">
          Verify On {item.platform}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
        </a>
      )}
      <span className="rc-shine" aria-hidden="true" />
    </article>
  );
}
