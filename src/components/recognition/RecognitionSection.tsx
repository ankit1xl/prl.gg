"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { TypedText } from "@/components/TypedText";

/**
 * Section wrapper: eyebrow, typed heading, intro, hairline divider and alternating surface.
 * Sets data-inview once visible; CSS reveals the heading and staggers `.rc-stagger` children
 * (all motion is disabled under prefers-reduced-motion in recognition.css).
 */
export function RecognitionSection({ id, eyebrow, title, intro, tone = "plain", children }: { id: string; eyebrow?: string; title: string; intro?: string; tone?: "plain" | "alt"; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  // Arm the reveal only once hydrated, so content is never hidden when scripts do not run.
  useEffect(() => ref.current?.classList.add("rc-anim"), []);
  return (
    <section ref={ref} id={id} className={`rc-section rc-tone-${tone}`} data-inview={inView ? "" : undefined} aria-labelledby={`${id}-h`}>
      <div className="rc-wrap">
        <header className="rc-section-head">
          {eyebrow && <p className="rc-eyebrow"><span aria-hidden="true" />{eyebrow}</p>}
          <h2 id={`${id}-h`}><TypedText text={title} /></h2>
          {intro && <p className="rc-intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
