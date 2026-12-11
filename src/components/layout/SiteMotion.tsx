"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide motion layer, mounted once in the root layout:
 * - scroll reveal (fade / rise / zoom, staggered) for sections, headings, cards and footer columns
 * - 3D pointer tilt with a moving glare on cards
 * - hero parallax and a scroll progress bar
 * Content only hides once this runs (html.motion-ready), so pages stay readable without JS,
 * and everything is skipped when the visitor prefers reduced motion.
 */
const REVEAL = [
  "main section h1", "main section h2", "main section > div > p", "main section .eyebrow",
  "main section .card", "main section li", "main section img", "main section form",
  "main section .grid > *", "main section .btn",
  "footer nav", "footer h2", "footer li > a.flex", "footer .rounded-xl",
].join(",");

const TILT = "main .card, main [data-tilt], footer li > a.flex, footer ul > li.rounded-xl";

export function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("motion-ready");

    // Scroll reveal
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.in = "";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px 0px 0px", threshold: 0.08 },
    );

    // Section arrival: each top-level section animates in as a whole when it
    // scrolls into view; the elements inside it then reveal in sequence.
    const sectionIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.in = "";
            sectionIo.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0 },
    );
    const ARRIVALS = ["lift", "wipe", "bloom"];
    let sectionCount = 0;

    const tag = () => {
      document.querySelectorAll<HTMLElement>("main section, footer").forEach((el) => {
        if (el.dataset.section !== undefined || el.parentElement?.closest("[data-section]") || el.closest("header, dialog, [role=dialog]")) return;
        el.dataset.section = ARRIVALS[sectionCount++ % ARRIVALS.length];
        // The hero, and anything on screen at load, arrives immediately.
        if (el.getBoundingClientRect().top < innerHeight * 0.85) requestAnimationFrame(() => (el.dataset.in = ""));
        else sectionIo.observe(el);
      });
      document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (el.dataset.reveal || el.closest("[data-no-motion]") || el.closest("[data-reveal]:not([data-in])") || el.closest("header, dialog, [role=dialog]")) return;
        const kind = el.matches("img, .card, .grid > *") ? "zoom" : el.matches("h1, h2") ? "rise" : "fade";
        el.dataset.reveal = kind;
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
        el.style.setProperty("--d", `${Math.min(siblings.indexOf(el), 8) * 70}ms`);
        // Already on screen at load: show right away so the first paint isn't empty.
        if (el.getBoundingClientRect().top < innerHeight * 0.9 && scrollY === 0) requestAnimationFrame(() => (el.dataset.in = ""));
        else io.observe(el);
      });
      document.querySelectorAll<HTMLElement>(TILT).forEach((el) => {
        if (!el.closest("[data-no-motion]")) el.dataset.tilt3d = "";
      });
    };
    // Wait until React has hydrated the page: touching server HTML earlier causes
    // hydration mismatches, and React then strips our changes on its next render.
    const mo = new MutationObserver(() => tag());
    let raf = 0;
    const start = () => {
      raf = requestAnimationFrame(() => {
        tag();
        mo.observe(document.querySelector("main") ?? document.body, { childList: true, subtree: true });
      });
    };
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });

    // 3D tilt + glare (fine pointers only)
    const fine = matchMedia("(pointer: fine)").matches;
    let active: HTMLElement | null = null;
    const onMove = (ev: PointerEvent) => {
      const el = (ev.target as Element | null)?.closest<HTMLElement>("[data-tilt3d]") ?? null;
      if (active && active !== el) reset(active);
      active = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width;
      const y = (ev.clientY - r.top) / r.height;
      const max = r.width > 500 ? 3 : 7;
      el.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
      el.style.setProperty("--gx", `${x * 100}%`);
      el.style.setProperty("--gy", `${y * 100}%`);
      el.dataset.tilting = "";
    };
    const reset = (el: HTMLElement) => {
      delete el.dataset.tilting;
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    if (fine) document.addEventListener("pointermove", onMove, { passive: true });

    // Scroll progress + hero parallax
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.append(bar);
    const hero = document.querySelector<HTMLElement>("main section");
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = root.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
        if (hero && scrollY < innerHeight * 1.2) hero.style.setProperty("--py", `${scrollY * 0.12}px`);
        // Safety net: anything the observers missed (fast scroll, clipped sections) that is
        // now above the bottom edge of the viewport must never stay hidden.
        document.querySelectorAll<HTMLElement>("[data-section]:not([data-in]), [data-reveal]:not([data-in])").forEach((el) => {
          if (el.getBoundingClientRect().top < innerHeight * 0.92) el.dataset.in = "";
        });
        ticking = false;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    // Backstop: whatever the observers or scroll events missed (fast jumps, resizes, late content)
    // is revealed as soon as it is on screen or already above it. Content must never stay hidden.
    const sweep = setInterval(() => {
      document.querySelectorAll<HTMLElement>("[data-section]:not([data-in]), [data-reveal]:not([data-in])").forEach((el) => {
        if (el.getBoundingClientRect().top < innerHeight * 0.92) el.dataset.in = "";
      });
    }, 500);

    return () => {
      io.disconnect();
      sectionIo.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("load", start);
      document.removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onScroll);
      clearInterval(sweep);
      bar.remove();
    };
  }, [pathname]);

  return null;
}
