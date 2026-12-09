import { NextResponse, type NextRequest } from "next/server";
import { inventory } from "@/content/inventory";
import { ECOSYSTEM_SUBDOMAINS } from "@/lib/ecosystem";

/**
 * Returns a real HTTP 404 for unknown routes.
 *
 * With Cache Components / partial prerendering, the catch-all route streams its
 * shell with status 200 before `notFound()` resolves on a first, uncached hit.
 * Checking the path against the approved inventory here guarantees crawlers
 * always see 404 (not a soft 404) for anything outside the approved routes.
 */
const known = new Set(inventory.flatMap((c) => c.rows.map(([slug]) => "/" + slug)));
/** Standalone routes with their own app/ folder (outside the content inventory). */
const standalone = new Set(["/prl", "/pricing/fair-price-guarantee", "/ama"]);

/**
 * Subdomain routing (spec sections 2–5): when DNS points e.g. status.prl.gg at
 * this site, its home page is served from /ecosystem/status. Works for the
 * production root domain and for <sub>.localhost during development.
 */
const ROOT_HOST = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://prl.gg").hostname.replace(/^www\./, "");
const subdomains = new Set(ECOSYSTEM_SUBDOMAINS);

function subdomainOf(host: string | null): string | null {
  if (!host) return null;
  const h = host.split(":")[0].toLowerCase();
  for (const root of [ROOT_HOST, "localhost"]) {
    if (h.endsWith("." + root)) {
      const sub = h.slice(0, -(root.length + 1));
      if (subdomains.has(sub)) return sub;
    }
  }
  return null;
}

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/+$/, "") || "/";

  const sub = subdomainOf(request.headers.get("host"));
  if (sub && path === "/") return NextResponse.rewrite(new URL(`/ecosystem/${sub}`, request.url));

  if (known.has(path) || standalone.has(path) || path === "/not-found-page" || path === "/explore") return NextResponse.next();

  // A rewrite cannot change the status, so respond directly with the
  // prerendered 404 page's HTML and a real 404 status.
  try {
    const page = await fetch(new URL("/not-found-page", request.url), { headers: { accept: "text/html" } });
    return new NextResponse(page.body, {
      status: 404,
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate", "x-robots-tag": "noindex" },
    });
  } catch {
    return new NextResponse("Page not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
}

export const config = {
  // Skip Next internals, API routes and any path with a file extension (assets, sitemap.xml, robots.txt).
  matcher: ["/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).*)"],
};
