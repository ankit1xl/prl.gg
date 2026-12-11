/**
 * Functional smoke tests against a running build.
 * Run: npm run smoke [baseUrl]   (default http://localhost:3000)
 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
let failed = 0;
const ok = (cond: boolean, msg: string) => { console.log(`${cond ? "PASS" : "FAIL"}  ${msg}`); if (!cond) failed++; };

async function post(body: string) {
  const r = await fetch(`${base}/api/contact`, { method: "POST", headers: { "content-type": "application/json" }, body });
  return { status: r.status, json: await r.json().catch(() => ({})) };
}

// Contact API
let r = await post(JSON.stringify({ name: "A", email: "bad", topic: "x", message: "hi" }));
ok(r.status === 422 && r.json.errors?.email && r.json.errors?.name && r.json.errors?.message && r.json.errors?.topic && r.json.errors?.phone, "contact: invalid input → 422 with field errors (incl. phone)");
r = await post(JSON.stringify({ name: "Test Person", email: "t@example.com", country: "IN", phone: "9876543210", topic: "sales", message: "I would like a demo please" }));
// With SALESFORGE_INBOUND_URL set on the server a valid lead is accepted (and sent); without it the API must say "not-configured", never fake success.
// NOTE: against a server that has the URL set, this sends one real test lead to Salesforge.
ok((r.status === 200 && r.json.ok === true) || (r.status === 503 && r.json.error === "not-configured"), "contact: valid input → accepted (listener set) or 503 not-configured (never fakes success)");
r = await post(JSON.stringify({ website: "spam", name: "x" }));
ok(r.status === 200, "contact: honeypot submissions are silently accepted and dropped");
r = await post("not json");
ok(r.status === 400, "contact: malformed JSON → 400");
r = await post(JSON.stringify({ name: "Test", email: "t@example.com", country: "IN", phone: "9876543210", topic: "sales", message: "x".repeat(5000) }));
ok(r.status === 422, "contact: over-long message → 422");

// Pages and demos
const html = async (p: string) => (await fetch(base + p)).text();
const home = await html("/");
ok((home.match(/Interactive Preview/g) ?? []).length >= 5, "home: 5 interactive demos rendered and labelled as previews");
ok(home.includes("https://prl.gg/signup") && home.includes("https://prl.gg/login") && home.includes("https://prl.gg/book-a-call/"), "home: CTAs point to verified app routes");
for (const id of ["features", "how-it-works", "use-cases", "analytics", "security", "faq", "utm", "qr-codes"]) ok(home.includes(`id="${id}"`), `home: legacy anchor #${id} still exists`);
ok((await html("/tools/utm-builder")).includes("Interactive Preview"), "utm-builder: demo present");
ok((await html("/product/qr-code-generator")).includes("Interactive Preview"), "qr page: demo present");
ok(/Illustrative sample data/.test(await html("/product/link-analytics")), "analytics demo: labelled as sample data");
const legal = await html("/legal/privacy");
ok(/<meta name="robots" content="noindex/.test(legal), "legal placeholder: noindex");
const sitemap = await html("/sitemap.xml");
ok(!sitemap.includes("/legal/privacy</loc>") && sitemap.includes("/legal/licenses</loc>"), "sitemap: excludes placeholder legal pages, includes real ones");
ok(!sitemap.includes("not-found-page"), "sitemap: excludes internal 404 page");
const pricing = await html("/pricing");
const visible = pricing.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
ok(!/[$₹€£]\s?\d|\bper (month|year)\b/i.test(visible), "pricing: visible text contains no invented prices");
ok(pricing.includes("haven&#x27;t been published") || pricing.includes("haven't been published"), "pricing: shows the needs-client-input notice");
const nf = await fetch(base + "/definitely-not-a-page");
ok(nf.status === 404 && (await nf.text()).includes("This Page Doesn"), "unknown route: HTTP 404 with branded page");
const redirectsTrailing = await fetch(base + "/about/", { redirect: "manual" });
ok([301, 308].includes(redirectsTrailing.status), "trailing slash: permanent redirect to canonical");

// Old URLs permanently redirect to the spec URLs.
for (const [from, to] of [["/legal/privacy-policy", "/legal/privacy"], ["/legal/terms-of-service", "/legal/terms"], ["/legal/cookie-policy", "/legal/cookies"], ["/talk-to-sales", "/contact/sales"], ["/platform/support", "/support"]]) {
  const r = await fetch(base + from, { redirect: "manual" });
  ok([301, 308].includes(r.status) && (r.headers.get("location") ?? "").endsWith(to), `redirect: ${from} → ${to}`);
}

// Subdomain routing: <sub>.localhost serves /ecosystem/<sub> (fetch can't set Host, so use node:http).
const { request } = await import("node:http");
const port = new URL(base).port || "80";
const viaHost = (host: string) =>
  new Promise<{ status: number; body: string }>((resolve, reject) => {
    const req = request({ host: "127.0.0.1", port, path: "/", headers: { host } }, (res) => {
      let body = "";
      res.on("data", (d) => (body += d));
      res.on("end", () => resolve({ status: res.statusCode ?? 0, body }));
    });
    req.on("error", reject);
    req.end();
  });
// <sub>.localhost routing can only be exercised against a local server.
if (["localhost", "127.0.0.1"].includes(new URL(base).hostname)) {
  const st = await viaHost(`status.localhost:${port}`);
  ok(st.status === 200 && st.body.includes("System Status"), "subdomain: status.localhost serves the System Status page");
  const unknownSub = await viaHost(`nope.localhost:${port}`);
  ok(unknownSub.status === 200 && unknownSub.body.includes("Short Links."), "subdomain: unknown subdomain falls back to the homepage");
} else {
  console.log("SKIP  subdomain routing checks (only testable against a local server)");
}

console.log(`\n${failed ? failed + " failed" : "all passed"}`);
process.exit(failed ? 1 : 0);

export {};
