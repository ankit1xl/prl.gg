"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type MutableRefObject, type ReactNode, type RefObject } from "react";

/* Light wrapper around the WebGL chunk: loads it only when the section is near the viewport, pauses
   rendering while off-screen, renders a single still frame for reduced motion, and falls back to CSS
   when WebGL is unavailable. */

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

type Props = {
  kind: "globe" | "core" | "hub";
  className?: string;
  focus?: MutableRefObject<number>;
  discover?: MutableRefObject<number>;
  stage?: MutableRefObject<number>;
  labels?: RefObject<(HTMLElement | null)[]>;
  shiftDesktop?: number;
  speed?: number;
  distance?: number;
  children?: ReactNode;
};

export function Scene({ kind, className = "", shiftDesktop = 0, children, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [vis, setVis] = useState(false);
  const [env, setEnv] = useState<{ gl: boolean; still: boolean; mobile: boolean; wide: boolean } | null>(null);

  useEffect(() => {
    let gl = false;
    try {
      const c = document.createElement("canvas");
      gl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {}
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mq = matchMedia("(max-width: 768px)");
    const upd = () => setEnv({ gl, still, mobile: mq.matches, wide: matchMedia("(min-width: 1000px)").matches });
    upd();
    mq.addEventListener("change", upd);
    return () => mq.removeEventListener("change", upd);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Mount the WebGL scene when it is within ~1 screen, unmount when far away: frees GPU memory (matters on phones).
    const a = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "700px" });
    const b = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { rootMargin: "60px" });
    a.observe(el);
    b.observe(el);
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`l3-scene ${className}`}>
      {env?.gl && near ? (
        <Scene3D kind={kind} active={vis} still={env.still} mobile={env.mobile} shiftX={env.wide ? shiftDesktop : 0} {...rest} />
      ) : (
        <div className={`l3-fallback l3-fallback-${kind}`} aria-hidden="true" />
      )}
      {children}
    </div>
  );
}
