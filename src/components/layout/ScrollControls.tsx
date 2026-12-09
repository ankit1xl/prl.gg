"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Gift } from "lucide-react";

/** The site's existing offers page (the Deals hub). */
const OFFERS_HREF = "/deals";

/**
 * 1. Every page opens at its hero: on each navigation, jump to the very top
 *    (unless the URL targets an anchor such as #faq-title).
 * 2. A fixed bottom-right stack on every page: an "Offers" pill (to the Deals hub) above
 *    "scroll to top" and "scroll to bottom" buttons (the arrows only on pages long enough to scroll).
 *    The stack is marked data-fab so pages can move it clear of their own sticky bars (see prl.css).
 */
export function ScrollControls() {
  const pathname = usePathname();
  const [scrollable, setScrollable] = useState(false);

  // Reloads should not restore an old scroll position either.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    const top = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    top();
    // Run again after paint, in case the router or late content moved the page.
    const id = requestAnimationFrame(top);
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  // A link to the page you are already on does not change the pathname, so handle it here.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || !a.href) return;
      const url = new URL(a.href);
      if (url.origin === location.origin && url.pathname === location.pathname && !url.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollable(max > window.innerHeight * 0.5);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  const scrollToY = (top: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "instant" : "smooth" });
  };
  const ring = "outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite";
  const circle = `inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface/90 text-ink-900 shadow-[var(--shadow-lift)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-emerald-500 hover:text-emerald-700 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:size-11 ${ring}`;

  return (
    <div data-fab="" className="fixed right-3 bottom-3 z-40 flex flex-col items-end gap-2 transition-[bottom] duration-300 motion-reduce:transition-none sm:right-6 sm:bottom-6">
      <Link
        href={OFFERS_HREF}
        aria-label="View offers"
        aria-current={pathname === OFFERS_HREF ? "page" : undefined}
        className={`inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-3.5 text-sm font-bold text-primary-fg shadow-[var(--shadow-lift)] ring-1 ring-white/15 transition hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[0_12px_30px_-8px_var(--c-emerald-500)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:h-11 sm:px-4 ${ring}`}
      >
        <Gift className="size-4" aria-hidden /> Offers
      </Link>
      {scrollable && (
        <>
          <button type="button" onClick={() => scrollToY(0)} aria-label="Scroll to top" title="Scroll to top" className={circle}>
            <ChevronUp className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => scrollToY(document.documentElement.scrollHeight)} aria-label="Scroll to bottom" title="Scroll to bottom" className={circle}>
            <ChevronDown className="size-5" aria-hidden />
          </button>
        </>
      )}
    </div>
  );
}
