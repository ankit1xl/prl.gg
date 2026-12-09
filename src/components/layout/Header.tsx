"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { site } from "@/lib/site";
import { isMenu, primaryNav, type NavMenu } from "@/lib/navigation";
import { linkLabel } from "@/lib/page-names";
import { activeMenuFor } from "@/lib/active-menu";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { SearchDialog } from "./SearchDialog";
import type { SearchGroup, SearchPage } from "@/lib/search-index";

export function Header({ searchGroups, startHere }: { searchGroups: SearchGroup[]; startHere: SearchPage[] }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);
  const current = activeMenuFor(pathname);

  // Close menus on navigation (state adjustment during render, per React docs).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName);
      if ((e.key === "/" && !typing) || (e.key?.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) {
        e.preventDefault();
        setSearchOpen(true);
        setOpenMenu(null);
        setMobileOpen(false);
      }
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Lock page scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const activeMenu = primaryNav.find((e): e is NavMenu => isMenu(e) && e.label === openMenu);

  return (
    <>
    <header className={`sticky top-0 z-50 border-b transition-colors ${scrolled || openMenu ? "border-line bg-offwhite/95 backdrop-blur" : "border-transparent bg-offwhite"}`}>
      <div ref={navRef} className="relative">
        <div className="container-x flex h-16 items-center justify-between gap-3 lg:h-[74px]">
          <Logo />

          <nav aria-label="Primary" className="hidden min-[1360px]:block">
            <ul className="flex items-center gap-0.5">
              {primaryNav.map((item) => {
                const highlighted = current === item.label;
                return isMenu(item) ? (
                  <li key={item.label}>
                    <button
                      type="button"
                      className={`relative flex items-center gap-1 rounded-full px-2 py-2 text-sm font-medium transition hover:text-ink-900 2xl:px-3 ${highlighted ? "bg-emerald-50 text-emerald-700" : openMenu === item.label ? "text-ink-900" : "text-ink-700"}`}
                      aria-expanded={openMenu === item.label}
                      aria-controls="mega-menu"
                      data-active={highlighted || undefined}
                      onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                    >
                      {item.label}
                      <ChevronDown aria-hidden className={`size-4 transition-transform ${openMenu === item.label ? "rotate-180" : ""}`} />
                    </button>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={`rounded-full px-2 py-2 text-sm font-medium hover:text-ink-900 2xl:px-3 ${highlighted ? "bg-emerald-50 text-emerald-700" : "text-ink-700"}`}
                      aria-current={pathname === item.href ? "page" : undefined}
                      data-active={highlighted || undefined}
                    >
                      {linkLabel(item.href, item.label)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 min-[1360px]:flex">
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search the site" className="flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm font-semibold text-ink-900 hover:border-emerald-500">
              <Search className="size-4" aria-hidden /> <span className="hidden 2xl:inline">Search</span>
              <kbd className="ml-2 hidden rounded-md border border-line px-1.5 text-[11px] font-medium text-ink-500 2xl:inline">/</kbd>
            </button>
            <ThemeToggle />
            <Link
              href="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
              className={`rounded-full px-2 py-2 text-sm font-semibold hover:text-emerald-700 2xl:px-3 ${pathname.startsWith("/contact") ? "text-emerald-700" : "text-ink-900"}`}
            >
              Contact
            </Link>
            <a href={site.links.login} className="rounded-full px-2 py-2 text-sm font-semibold text-ink-900 hover:text-emerald-700 2xl:px-3">
              Login
            </a>
            <a href={site.links.signup} className="btn-primary !py-2.5 whitespace-nowrap">
              Get Started
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 min-[1360px]:hidden">
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search the site" className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface text-ink-900">
              <Search className="size-5" aria-hidden />
            </button>
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface text-ink-900"
              aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>

        {/* Desktop mega-menu */}
        {activeMenu && (
          <div id="mega-menu" className="absolute inset-x-0 top-full hidden border-b border-line bg-surface shadow-[var(--shadow-lift)] min-[1360px]:block">
            <div className="container-x grid gap-8 py-8" style={{ gridTemplateColumns: `repeat(${activeMenu.columns.length}, minmax(0,1fr))${activeMenu.feature ? " 260px" : ""}` }}>
              {activeMenu.columns.map((col) => (
                <div key={col.heading}>
                  <p className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-ink-400 uppercase">{col.heading}</p>
                  <ul className="space-y-0.5">
                    {col.items.map((i) => (
                      <li key={i.href}>
                        <Link href={i.href} className={`block rounded-xl px-3 py-2 transition hover:bg-emerald-50 ${pathname === i.href ? "bg-emerald-50" : ""}`}>
                          <span className="block text-sm font-semibold text-ink-900">{linkLabel(i.href, i.label, col.heading)}</span>
                          {i.description && <span className="block text-xs text-ink-500">{i.description}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {activeMenu.feature && (
                <Link href={activeMenu.feature.href} className="group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-forest-900 p-5 text-white">
                  <span className="bg-brand absolute inset-x-0 top-0 h-1" aria-hidden />
                  <span>
                    <span className="block font-display text-lg font-bold !text-white">{linkLabel(activeMenu.feature.href, activeMenu.feature.title)}</span>
                    <span className="mt-2 block text-sm text-mist/80">{activeMenu.feature.body}</span>
                  </span>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-gold-400">
                    {activeMenu.feature.cta} <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>

      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} groups={searchGroups} startHere={startHere} />}

      {/* Mobile side drawer with dimmed backdrop (outside <header>: its backdrop blur would trap fixed positioning) */}
      <div className={`fixed inset-0 z-[60] overflow-hidden min-[1360px]:hidden ${mobileOpen ? "" : "pointer-events-none invisible"}`} aria-hidden={!mobileOpen}>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close Menu"
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 right-0 flex w-[85%] max-w-[360px] flex-col bg-offwhite shadow-[var(--shadow-lift)] transition-transform duration-300 ease-[var(--ease-brand)] ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
            <span className="font-display text-sm font-bold text-ink-900">Menu</span>
            <button type="button" className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-surface text-ink-900" aria-label="Close Menu" onClick={() => setMobileOpen(false)} tabIndex={mobileOpen ? 0 : -1}>
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-4 py-2">
            <ul className="divide-y divide-line">
              {primaryNav.map((item) =>
                isMenu(item) ? (
                  <li key={item.label}>
                    <button
                      type="button"
                      className={`flex w-full items-center justify-between py-3.5 font-display text-base font-bold ${current === item.label ? "text-emerald-700" : "text-ink-900"}`}
                      aria-expanded={openSection === item.label}
                      onClick={() => setOpenSection(openSection === item.label ? null : item.label)}
                      tabIndex={mobileOpen ? 0 : -1}
                    >
                      {item.label}
                      <ChevronDown aria-hidden className={`size-5 text-ink-500 transition-transform ${openSection === item.label ? "rotate-180" : ""}`} />
                    </button>
                    {openSection === item.label && (
                      <div className="grid gap-4 pb-4">
                        {item.columns.map((col) => (
                          <div key={col.heading}>
                            <p className="mb-1 text-[11px] font-semibold tracking-[0.14em] text-ink-400 uppercase">{col.heading}</p>
                            <ul>
                              {col.items.map((i) => (
                                <li key={i.href}>
                                  <Link href={i.href} className={`block rounded-lg py-1.5 text-sm hover:text-emerald-700 ${pathname === i.href ? "font-semibold text-emerald-700" : "text-ink-700"}`}>
                                    {linkLabel(i.href, i.label, col.heading)}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link href={item.href} className={`block py-3.5 font-display text-base font-bold ${current === item.label ? "text-emerald-700" : "text-ink-900"}`} tabIndex={mobileOpen ? 0 : -1}>
                      {linkLabel(item.href, item.label)}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="grid shrink-0 gap-2 border-t border-line p-4">
            <a href={site.links.signup} className="btn-primary" tabIndex={mobileOpen ? 0 : -1}>Get Started</a>
            <div className="grid grid-cols-2 gap-2">
              <Link href="/contact" className="btn-ghost col-span-2" tabIndex={mobileOpen ? 0 : -1}>Contact</Link>
              <a href={site.links.login} className="btn-ghost" tabIndex={mobileOpen ? 0 : -1}>Login</a>
              <a href={site.links.bookCall} className="btn-ghost" tabIndex={mobileOpen ? 0 : -1}>Talk To Sales</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
