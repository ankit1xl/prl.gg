"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight, BookOpen, ChartColumn, Code2, FileSpreadsheet, LayoutGrid, MessageSquarePlus, Puzzle, QrCode, Search, Share2, Sparkles, UserRound, X,
  type LucideIcon,
} from "lucide-react";
import type { CategoryDef, DirectoryItem, IntegrationKind } from "@/data/integrations-directory";

/* Client half of /ecosystem/integrations. Data arrives as props from the server page, so the content
   registry never ships to the browser; only `import type` comes from the data file. */

const ICONS: Record<CategoryDef["icon"], LucideIcon> = { Share2, UserRound, QrCode, FileSpreadsheet, ChartColumn, Puzzle, Code2 };

type Sort = "popular" | "az" | "category";
const SORTS: { id: Sort; label: string; phrase: string }[] = [
  { id: "popular", label: "Most Popular", phrase: "most popular" },
  { id: "az", label: "A to Z", phrase: "name" },
  { id: "category", label: "Category", phrase: "category" },
];
const STEP = 12;
const LETTER_RE = /^([A-Z]|0-9)$/;

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const letterOf = (name: string) => {
  const c = name.trim().charAt(0).toUpperCase();
  return /[0-9]/.test(c) ? "0-9" : c;
};
const words = (q: string) => q.trim().toLowerCase().split(/\s+/).filter(Boolean);

/** Every word must match somewhere (AND). Name 5, category/keyword 3, anything else 1. 0 = no match. */
function score(item: DirectoryItem, catName: string, ws: string[]): number {
  let total = 0;
  for (const w of ws) {
    const re = new RegExp(escapeRe(w), "i");
    let s = 0;
    if (re.test(item.name)) s += 5;
    if (re.test(catName) || item.keywords.some((k) => re.test(k))) s += 3;
    if (re.test(item.summary) || re.test(item.audience) || re.test(item.kind)) s += 1;
    if (!s) return 0;
    total += s;
  }
  return total;
}

function Highlight({ text, ws }: { text: string; ws: string[] }) {
  if (!ws.length) return <>{text}</>;
  const re = new RegExp(`(${ws.map(escapeRe).join("|")})`, "gi");
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 ? <mark key={i} className="rounded-sm bg-gold-100 px-0.5 text-inherit">{part}</mark> : part,
      )}
    </>
  );
}

const reduceMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function IntegrationsDirectory({
  items, categories, kinds, letters, searchTerms, productName,
}: {
  items: DirectoryItem[];
  categories: CategoryDef[];
  kinds: { id: IntegrationKind; blurb: string }[];
  letters: string[];
  searchTerms: string[];
  productName: string;
}) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [letter, setLetter] = useState("");
  const [kind, setKind] = useState<IntegrationKind | "All">("All");
  const [sort, setSort] = useState<Sort>("popular");
  const [visible, setVisible] = useState(STEP);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const resultsRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const uid = useId();

  const catName = useMemo(() => new Map(categories.map((c) => [c.id as string, c.name])), [categories]);
  const catById = useMemo(() => new Map(categories.map((c) => [c.id as string, c])), [categories]);
  const lettersWithItems = useMemo(() => new Set(items.map((i) => letterOf(i.name))), [items]);

  // Read ?q=&category=&letter= once on mount (validated), then keep the URL in step.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get("category") ?? "";
    const l = (p.get("letter") ?? "").toUpperCase();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from the URL; the server render has no search params.
    setQ((p.get("q") ?? "").slice(0, 100));
    setCategory(catName.has(c) ? c : "");
    setLetter(LETTER_RE.test(l) && letters.includes(l) ? l : "");
    setReady(true);
  }, [catName, letters]);

  useEffect(() => {
    if (!ready) return;
    const p = new URLSearchParams(window.location.search);
    const set = (k: string, v: string) => (v ? p.set(k, v) : p.delete(k));
    set("q", q.trim());
    set("category", category);
    set("letter", letter);
    const qs = p.toString();
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    if (url !== `${window.location.pathname}${window.location.search}${window.location.hash}`) window.history.replaceState(window.history.state, "", url);
  }, [q, category, letter, ready]);

  const ws = useMemo(() => words(q), [q]);
  const searching = ws.length > 0;

  // Search + category + letter. Kind is applied after, so the tab counts follow the other filters.
  const base = useMemo(() => {
    return items
      .map((item) => ({ item, s: searching ? score(item, catName.get(item.category) ?? "", ws) : 1 }))
      .filter(({ item, s }) => s > 0 && (!category || item.category === category) && (!letter || letterOf(item.name) === letter));
  }, [items, ws, searching, category, letter, catName]);

  const kindCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const { item } of base) m.set(item.kind, (m.get(item.kind) ?? 0) + 1);
    return m;
  }, [base]);

  const results = useMemo(() => {
    const byName = (a: DirectoryItem, b: DirectoryItem) => a.name.localeCompare(b.name);
    const bySort = (a: DirectoryItem, b: DirectoryItem) => {
      if (sort === "az") return byName(a, b);
      if (sort === "category") return (catName.get(a.category) ?? "").localeCompare(catName.get(b.category) ?? "") || byName(a, b);
      const pa = a.popular || Infinity, pb = b.popular || Infinity;
      return pa === pb ? byName(a, b) : pa - pb;
    };
    return base
      .filter(({ item }) => kind === "All" || item.kind === kind)
      .sort((a, b) => (searching ? b.s - a.s : 0) || bySort(a.item, b.item))
      .map(({ item }) => item);
  }, [base, kind, sort, searching, catName]);

  const suggestions = useMemo(() => {
    if (!searching) return [];
    return items
      .map((item) => ({ item, s: score(item, catName.get(item.category) ?? "", ws) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || a.item.name.localeCompare(b.item.name))
      .slice(0, 5)
      .map((x) => x.item);
  }, [items, ws, searching, catName]);

  // "Top searches" only keeps terms that really return something.
  const topSearches = useMemo(
    () => searchTerms.filter((t) => items.some((i) => score(i, catName.get(i.category) ?? "", words(t)) > 0)),
    [searchTerms, items, catName],
  );
  const popular = useMemo(() => items.filter((i) => i.popular > 0).sort((a, b) => a.popular - b.popular), [items]);
  const byCategory = useMemo(
    () => categories.map((c) => ({ c, n: items.filter((i) => i.category === c.id).length })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n || a.c.name.localeCompare(b.c.name)),
    [categories, items],
  );

  const filtered = searching || !!category || !!letter || kind !== "All";
  const shown = results.slice(0, visible);
  const left = results.length - shown.length;

  const scrollToResults = () => resultsRef.current?.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });

  // Every filter change starts the list again at 12.
  const update = (fn: () => void) => { fn(); setVisible(STEP); };
  const clearAll = () => update(() => { setQ(""); setCategory(""); setLetter(""); setKind("All"); });

  const heading = category ? catName.get(category) : letter ? `Integrations: ${letter}` : searching ? "Search Results" : "All Integrations";
  const sortPhrase = searching ? "relevance" : SORTS.find((s) => s.id === sort)!.phrase;
  const countLine = results.length
    ? `1 - ${shown.length} of ${results.length} integration${results.length === 1 ? "" : "s"} by ${sortPhrase}`
    : "0 integrations";

  const chip = "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors motion-reduce:transition-none";
  const chipOff = "border-line bg-surface text-ink-700 hover:border-emerald-500 hover:text-emerald-700";
  const chipOn = "border-forest-900 bg-forest-900 text-white";

  return (
    // data-no-motion: cards come and go as filters change, so the site reveal animation must not hide them.
    <div className="container-x py-10 sm:py-14" data-no-motion="">
      {/* Search */}
      <div
        role="search"
        aria-label={`Search ${productName} integrations`}
        className="relative mx-auto max-w-2xl"
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setSuggestOpen(false); }}
      >
        <label htmlFor={`${uid}-q`} className="sr-only">Search integrations</label>
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-400" aria-hidden />
        <input
          ref={searchRef}
          id={`${uid}-q`}
          type="search"
          value={q}
          autoComplete="off"
          placeholder="Search integrations, e.g. CSV"
          aria-describedby={`${uid}-count`}
          aria-controls={suggestOpen && suggestions.length ? `${uid}-sug` : undefined}
          onFocus={() => setSuggestOpen(true)}
          onChange={(e) => { const v = e.target.value; update(() => setQ(v)); setSuggestOpen(true); }}
          onKeyDown={(e) => { if (e.key === "Escape") { e.preventDefault(); update(() => setQ("")); setSuggestOpen(false); } }}
          className="h-14 w-full rounded-full border border-line bg-surface pl-12 pr-14 text-base text-ink-900 shadow-soft outline-none placeholder:text-ink-400 focus:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-500 [&::-webkit-search-cancel-button]:hidden"
        />
        {q && (
          <button
            type="button"
            onClick={() => { update(() => setQ("")); searchRef.current?.focus(); }}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full text-ink-500 hover:bg-surface-2 hover:text-ink-900"
          >
            <X className="size-5" aria-hidden />
          </button>
        )}
        {suggestOpen && suggestions.length > 0 && (
          <ul id={`${uid}-sug`} aria-label="Suggestions" className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-line bg-surface py-1 shadow-lift">
            {suggestions.map((s) => {
              const Icon = ICONS[catById.get(s.category)?.icon ?? "Share2"];
              return (
                <li key={s.slug}>
                  <Link href={s.href} className="flex min-h-11 items-center gap-3 px-4 py-2 text-sm text-ink-900 hover:bg-surface-2 focus-visible:bg-surface-2">
                    <Icon className="size-4 shrink-0 text-emerald-700" aria-hidden />
                    <span className="min-w-0 flex-1 truncate font-semibold"><Highlight text={s.name} ws={ws} /></span>
                    <span className="shrink-0 text-xs text-ink-500">{catName.get(s.category)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Type tabs */}
      <div role="tablist" aria-label="Integration type" className="mt-8 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center">
        {(["All", ...kinds.map((k) => k.id)] as const).map((k) => {
          const n = k === "All" ? base.length : kindCounts.get(k) ?? 0;
          const on = kind === k;
          return (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`${uid}-panel`}
              title={kinds.find((x) => x.id === k)?.blurb}
              onClick={() => update(() => setKind(k))}
              className={`${chip} shrink-0 ${on ? chipOn : chipOff}`}
            >
              {k} <span className={`rounded-full px-2 py-0.5 text-xs ${on ? "bg-white/15" : "bg-surface-2 text-ink-500"}`}>{n}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
        {/* Sidebar */}
        <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start" aria-label="Sort and categories">
          <fieldset>
            <legend className="text-xs font-bold uppercase tracking-wider text-ink-500">Sort</legend>
            <div className="mt-2 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {SORTS.map((s) => (
                <label key={s.id} className="flex min-h-10 cursor-pointer items-center gap-2 rounded-xl px-2 text-sm text-ink-700 hover:bg-surface-2 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-emerald-500">
                  <input
                    type="radio"
                    name={`${uid}-sort`}
                    value={s.id}
                    checked={sort === s.id}
                    onChange={() => update(() => setSort(s.id))}
                    className="size-4 accent-emerald-600"
                  />
                  {s.label}
                </label>
              ))}
            </div>
            {searching && <p className="mt-1 px-2 text-xs text-ink-500">Best matches come first while you search.</p>}
          </fieldset>

          <nav aria-label="Categories" className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-ink-500">Categories</h2>
            <ul className="-mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
              {[{ id: "", name: "All Integrations", icon: "LayoutGrid" as const }, ...categories].map((c) => {
                const on = category === c.id;
                const n = c.id ? items.filter((i) => i.category === c.id).length : items.length;
                const Icon = c.icon === "LayoutGrid" ? LayoutGrid : ICONS[c.icon];
                return (
                  <li key={c.id || "all"} className="shrink-0">
                    <button
                      type="button"
                      aria-current={on ? "true" : undefined}
                      onClick={() => update(() => setCategory(c.id))}
                      className={`flex min-h-10 w-full items-center gap-2 whitespace-nowrap rounded-xl border px-3 text-left text-sm transition-colors motion-reduce:transition-none lg:border-transparent ${
                        on ? "border-emerald-500 bg-emerald-50 font-bold text-emerald-700" : "border-line bg-surface text-ink-700 hover:bg-surface-2 lg:bg-transparent"
                      }`}
                    >
                      <Icon className="size-4 shrink-0" aria-hidden />
                      <span className="flex-1">{c.name}</span>
                      <span className="text-xs text-ink-500">{n}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Results */}
        <section ref={resultsRef} id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-h`} className="min-w-0 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id={`${uid}-h`} className="text-2xl font-extrabold sm:text-3xl">{heading}</h2>
              <p id={`${uid}-count`} aria-live="polite" className="mt-1 text-sm text-ink-500">{countLine}</p>
            </div>
            {filtered && (
              <button type="button" onClick={clearAll} className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
                <X className="size-4" aria-hidden /> Clear filters
              </button>
            )}
          </div>

          {results.length ? (
            <>
              <ul className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
                {shown.map((item) => {
                  const Icon = ICONS[catById.get(item.category)?.icon ?? "Share2"];
                  return (
                    <li key={item.slug} className="min-w-0">
                      <Link href={item.href} className="card group flex h-full gap-4 p-5 transition-colors hover:border-emerald-500 motion-reduce:transition-none">
                        <span className="inline-flex size-16 shrink-0 items-center justify-center rounded-2xl border border-line bg-emerald-50 text-emerald-700" aria-hidden>
                          <Icon className="size-7" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="text-lg font-extrabold leading-snug text-ink-900 group-hover:text-emerald-700"><Highlight text={item.name} ws={ws} /></span>
                            <span className="rounded-full border border-line bg-surface-2 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-ink-700">{item.kind}</span>
                          </span>
                          <span className="mt-1.5 block text-sm leading-relaxed text-ink-500">{item.summary}</span>
                          <span className="mt-2 block text-xs font-medium text-ink-400">{catName.get(item.category)}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {left > 0 && (
                <div className="mt-6 text-center">
                  <button type="button" onClick={() => setVisible((v) => v + STEP)} className="btn-ghost min-h-11">
                    Load more ({left} left)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="mt-6 rounded-[var(--radius-card)] border border-dashed border-line bg-surface p-6 text-center sm:p-10">
              <Search className="mx-auto size-8 text-ink-400" aria-hidden />
              <h3 className="mt-3 text-lg font-extrabold">No integrations match these filters</h3>
              <ul className="mx-auto mt-3 max-w-md list-disc space-y-1 pl-5 text-left text-sm text-ink-500">
                <li>Check the spelling, or search for a tool or task, such as &ldquo;email&rdquo; or &ldquo;CSV&rdquo;.</li>
                <li>Every word must match, so try fewer words.</li>
                <li>Set the type to &ldquo;All&rdquo; or pick &ldquo;All Integrations&rdquo;.</li>
              </ul>
              <button type="button" onClick={clearAll} className="btn-primary mt-5 min-h-11">Clear filters</button>
            </div>
          )}
        </section>
      </div>

      {/* Looking for something else? */}
      <section aria-labelledby={`${uid}-else`} className="mt-14">
        <h2 id={`${uid}-else`} className="text-2xl font-extrabold sm:text-3xl">Looking For Something Else?</h2>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <ElseCell href="/contact" icon={MessageSquarePlus} title="Request An Integration" body={`Tell the ${productName} team which tool you need a connection with.`} />
          <ElseCell href="/developers/api-roadmap" icon={Code2} title="API Position" body={`${productName} has no public API yet. See what is and isn't available.`} />
          <ElseCell href="/features" icon={Sparkles} title="All Features" body={`See everything ${productName} does today.`} />
          <ElseCell href="/guides" icon={BookOpen} title="Guides" body="Step-by-step help for links, QR codes, UTM tags and bulk uploads." />
        </ul>
      </section>

      {/* A–Z */}
      <section aria-labelledby={`${uid}-az`} className="mt-14">
        <h2 id={`${uid}-az`} className="text-xl font-extrabold">Browse A to Z</h2>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {letters.map((l) => {
            const has = lettersWithItems.has(l);
            const on = letter === l;
            return has ? (
              <button
                key={l}
                type="button"
                aria-pressed={on}
                aria-label={`Integrations starting with ${l}`}
                onClick={() => { update(() => setLetter(on ? "" : l)); scrollToResults(); }}
                className={`inline-flex size-10 items-center justify-center rounded-xl border text-sm font-bold transition-colors motion-reduce:transition-none ${on ? chipOn : chipOff}`}
              >
                {l}
              </button>
            ) : (
              <span key={l} aria-hidden className="inline-flex size-10 items-center justify-center rounded-xl text-sm font-bold text-ink-400/50">{l}</span>
            );
          })}
        </div>
      </section>

      {/* Lists */}
      <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
        <ShowMoreList title="Top Searches" items={topSearches.map((t) => ({
          key: t,
          node: (
            <button type="button" onClick={() => { update(() => setQ(t)); scrollToResults(); }} className="flex min-h-10 w-full items-center gap-2 rounded-lg px-2 text-left text-sm text-ink-700 hover:bg-surface-2 hover:text-emerald-700">
              <Search className="size-3.5 shrink-0 text-ink-400" aria-hidden /> {t}
            </button>
          ),
        }))} />
        <ShowMoreList title="Popular Integrations" items={popular.map((i) => ({
          key: i.slug,
          node: (
            <Link href={i.href} className="flex min-h-10 items-center gap-2 rounded-lg px-2 text-sm text-ink-700 hover:bg-surface-2 hover:text-emerald-700">
              <ArrowRight className="size-3.5 shrink-0 text-ink-400" aria-hidden /> {i.name}
            </Link>
          ),
        }))} />
        <ShowMoreList title="Top Integrations By Category" items={byCategory.map(({ c, n }) => ({
          key: c.id,
          node: (
            <button type="button" onClick={() => { update(() => setCategory(c.id)); scrollToResults(); }} className="flex min-h-10 w-full items-center gap-2 rounded-lg px-2 text-left text-sm text-ink-700 hover:bg-surface-2 hover:text-emerald-700">
              <span className="flex-1">{c.name}</span><span className="text-xs text-ink-500">{n}</span>
            </button>
          ),
        }))} />
      </div>
    </div>
  );
}

function ElseCell({ href, icon: Icon, title, body }: { href: string; icon: LucideIcon; title: string; body: string }) {
  return (
    <li className="min-w-0">
      <Link href={href} className="card group flex h-full flex-col gap-2 p-5 hover:border-emerald-500">
        <Icon className="size-6 text-emerald-700" aria-hidden />
        <span className="font-extrabold text-ink-900 group-hover:text-emerald-700">{title}</span>
        <span className="text-sm text-ink-500">{body}</span>
      </Link>
    </li>
  );
}

function ShowMoreList({ title, items }: { title: string; items: { key: string; node: ReactNode }[] }) {
  const [all, setAll] = useState(false);
  const id = useId();
  if (!items.length) return null;
  const list = all ? items : items.slice(0, 5);
  return (
    <section aria-labelledby={id} className="min-w-0">
      <h2 id={id} className="text-lg font-extrabold">{title}</h2>
      <ul className="mt-3 space-y-0.5">
        {list.map((i) => <li key={i.key}>{i.node}</li>)}
      </ul>
      {items.length > 5 && (
        <button type="button" aria-expanded={all} onClick={() => setAll((v) => !v)} className="mt-2 inline-flex min-h-10 items-center rounded-lg px-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
          {all ? "Show less" : `Show more (${items.length - 5})`}
        </button>
      )}
    </section>
  );
}
