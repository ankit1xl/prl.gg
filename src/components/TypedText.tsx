"use client";

import { Fragment, useEffect, useRef } from "react";
import "./typed-text.css";

/* Typing effect for headings that cannot break the layout:
   - the full text is in the server HTML and every letter keeps its space, so nothing reflows or gets cut;
   - the typing is plain CSS (see typed-text.css), so it starts on first paint without waiting for JavaScript;
   - it finishes in under a second. Only headings still below the screen wait until you scroll to them.
   Gradient accent words appear a word at a time so the gradient stays intact.
   Used by the /prl landing page, the Awards page and the Fair Price Guarantee page. */

const TOTAL_MS = 800;
const MAX_STEP_MS = 40;

export function TypedText({ text, accent, accentClass }: { text: string; accent?: string; accentClass?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const words = text.split(" ").filter(Boolean);
  const accents = accent ? accent.split(" ").filter(Boolean) : [];
  const lengths = [...words, ...accents].map((w) => w.length);
  const step = Math.min(MAX_STEP_MS, TOTAL_MS / Math.max(1, lengths.reduce((a, b) => a + b, 0)));
  const startOf = (i: number) => lengths.slice(0, i).reduce((a, b) => a + b, 0);
  const delay = (n: number) => ({ animationDelay: `${Math.round(n * step)}ms` });

  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return; // on screen or above: already typing
    el.classList.add("tt-wait");
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.remove("tt-wait"); // restarts the CSS animation
      io.disconnect();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      el.classList.remove("tt-wait");
    };
  }, [text, accent]);

  return (
    <span ref={ref}>
      <span className="sr-only">{[text, accent].filter(Boolean).join(" ")}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="tt-w">
              {[...w].map((c, j) => (
                <span key={j} className="tt-c" style={delay(startOf(i) + j)}>{c}</span>
              ))}
            </span>{" "}
          </Fragment>
        ))}
        {accents.map((w, i) => (
          <Fragment key={`a${i}`}>
            <span className="tt-w tt-c" style={delay(startOf(words.length + i))}>
              <span className={accentClass}>{w}</span>
            </span>{" "}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
