import test from "node:test";
import assert from "node:assert/strict";
import { Webhook } from "standardwebhooks";
import { SALESFORGE_FORMS, type SalesforgeForm } from "../src/lib/salesforge-forms.ts";
import { _resetWarnings, envSettings, sendLeadToSalesforge } from "../src/lib/salesforge.ts";

const SECRET = "whsec_" + Buffer.from("test-secret-key").toString("base64");
const BOOK_SECRET = "whsec_" + Buffer.from("booking-secret!").toString("base64");
const quiet = () => ({ logs: [] as string[], warn(m: string) { this.logs.push("W " + m); }, error(m: string) { this.logs.push("E " + m); }, info(m: string) { this.logs.push("I " + m); } });
const mockFetch = (...statuses: number[]) => {
  const calls: { url: string; headers: Record<string, string>; body: string }[] = [];
  const f = (async (url: string, init: RequestInit) => {
    calls.push({ url, headers: init.headers as Record<string, string>, body: init.body as string });
    const s = statuses[Math.min(calls.length - 1, statuses.length - 1)];
    return new Response(s === 202 ? '{"status":"test"}' : "{}", { status: s });
  }) as unknown as typeof fetch;
  return { f, calls };
};
const fast = { delaysMs: [0, 0, 0], timeoutMs: 500 };
const contact = { name: "Asha Rao", phone: "+919800000000", email: "asha@example.com", message: "Hi", company: "Acme", topic: "sales", secretField: "x" };

test("every form builds the standard body and calls its listener once", async () => {
  for (const [id, form] of Object.entries(SALESFORGE_FORMS)) {
    const { f, calls } = mockFetch(201);
    const submitted: Record<string, string> = {};
    for (const [k, theirs] of Object.entries(form.fields)) submitted[theirs as string] = k === "phone" ? "+919800000000" : "Name " + k;
    for (const e of form.extras ?? []) submitted[e] = "extra";
    submitted.unlisted = "no";
    const r = await sendLeadToSalesforge(id, submitted, { page: { url: "https://prl.gg/x", title: "X" }, utm: { source: "g" } }, { ...fast, fetch: f, settings: envSettings({ SALESFORGE_INBOUND_URL: "https://sf/x" }), logger: quiet() });
    assert.equal(calls.length, 1);
    assert.ok(r.delivered);
    const b = JSON.parse(calls[0].body);
    assert.deepEqual(b.form, { id, name: form.name });
    assert.ok(b.name && b.external_id);
    // Forms without a phone field (e.g. the AMA question form) are still delivered; Salesforge flags them for review.
    if (form.fields.phone) assert.ok(b.phone);
    assert.equal(b.unlisted, undefined);
    assert.equal(b.utm.source, "g");
    assert.equal(calls[0].headers["webhook-id"], `lead_${b.external_id}`);
    for (const e of form.extras ?? []) assert.equal(b[e], "extra");
  }
});

test("product: fixed and field", async () => {
  const forms: Record<string, SalesforgeForm> = {
    a: { name: "A", fields: { name: "n", phone: "p" }, product: { fixed: "Campus Visit" } },
    b: { name: "B", fields: { name: "n", phone: "p" }, product: { field: "course", options: ["X"] } },
  };
  const env = { SALESFORGE_INBOUND_URL: "https://sf/x" };
  for (const [id, want] of [["a", "Campus Visit"], ["b", "MBA"]]) {
    const { f, calls } = mockFetch(201);
    await sendLeadToSalesforge(id, { n: "N", p: "+911", course: "MBA" }, {}, { ...fast, forms, fetch: f, env, logger: quiet() });
    assert.equal(JSON.parse(calls[0].body).product, want);
  }
});

test("route uses its own URL and secret; missing route falls back with one warning; no URL logs NOT delivered", async () => {
  const forms: Record<string, SalesforgeForm> = { v: { name: "V", fields: { name: "n", phone: "p" }, route: "BOOKING" } };
  const env = { SALESFORGE_INBOUND_URL: "https://sf/def", SALESFORGE_INBOUND_SECRET: SECRET, SALESFORGE_INBOUND_URL_BOOKING: "https://sf/book", SALESFORGE_INBOUND_SECRET_BOOKING: BOOK_SECRET };
  const { f, calls } = mockFetch(201);
  const r = await sendLeadToSalesforge("v", { n: "N", p: "+911" }, {}, { ...fast, forms, fetch: f, env, logger: quiet() });
  assert.equal(r.listener, "BOOKING");
  assert.equal(calls[0].url, "https://sf/book");
  const h = calls[0].headers;
  new Webhook(BOOK_SECRET).verify(calls[0].body, { "webhook-id": h["webhook-id"], "webhook-timestamp": h["webhook-timestamp"], "webhook-signature": h["webhook-signature"] });
  assert.throws(() => new Webhook(SECRET).verify(calls[0].body, { "webhook-id": h["webhook-id"], "webhook-timestamp": h["webhook-timestamp"], "webhook-signature": h["webhook-signature"] }));

  _resetWarnings();
  const log = quiet();
  const m = mockFetch(201);
  const r2 = await sendLeadToSalesforge("v", { n: "N", p: "+911" }, {}, { ...fast, forms, fetch: m.f, env: { SALESFORGE_INBOUND_URL: "https://sf/def" }, logger: log });
  assert.ok(r2.fallback);
  assert.equal(r2.listener, "default");
  assert.equal(m.calls[0].url, "https://sf/def");
  await sendLeadToSalesforge("v", { n: "N", p: "+911" }, {}, { ...fast, forms, fetch: m.f, env: { SALESFORGE_INBOUND_URL: "https://sf/def" }, logger: log });
  assert.equal(log.logs.filter((l) => l.startsWith("W")).length, 1);

  const log3 = quiet();
  const r3 = await sendLeadToSalesforge("v", { n: "N", p: "+911" }, {}, { ...fast, forms, fetch: m.f, env: {}, logger: log3 });
  assert.equal(r3.delivered, false);
  assert.ok(log3.logs.some((l) => l.includes("NOT delivered")));
});

test("extra named like a lead key is sent as form_<name>", async () => {
  const forms: Record<string, SalesforgeForm> = { x: { name: "X", fields: { name: "n", phone: "p" }, extras: ["email"] } };
  const { f, calls } = mockFetch(201);
  await sendLeadToSalesforge("x", { n: "N", p: "+911", email: "a@b.co" }, {}, { ...fast, forms, fetch: f, env: { SALESFORGE_INBOUND_URL: "https://sf/x" }, logger: quiet() });
  const b = JSON.parse(calls[0].body);
  assert.equal(b.form_email, "a@b.co");
  assert.equal(b.email, undefined);
});

test("signature verifies; token sends Bearer; webhook-id always present", async () => {
  const sig = mockFetch(201);
  await sendLeadToSalesforge("contact", contact, {}, { ...fast, fetch: sig.f, env: { SALESFORGE_INBOUND_URL: "https://sf/x", SALESFORGE_INBOUND_SECRET: SECRET, SALESFORGE_INBOUND_TOKEN: "t" }, logger: quiet() });
  const h = sig.calls[0].headers;
  assert.equal(h.authorization, undefined);
  new Webhook(SECRET).verify(sig.calls[0].body, { "webhook-id": h["webhook-id"], "webhook-timestamp": h["webhook-timestamp"], "webhook-signature": h["webhook-signature"] });
  const tok = mockFetch(201);
  await sendLeadToSalesforge("contact", contact, {}, { ...fast, fetch: tok.f, env: { SALESFORGE_INBOUND_URL: "https://sf/x", SALESFORGE_INBOUND_TOKEN: "tok" }, logger: quiet() });
  assert.equal(tok.calls[0].headers.authorization, "Bearer tok");
  assert.ok(tok.calls[0].headers["webhook-id"].startsWith("lead_"));
});

test("5xx is retried with the same webhook-id; 401 is not retried and is logged in full", async () => {
  const env = { SALESFORGE_INBOUND_URL: "https://sf/x" };
  const a = mockFetch(503, 503, 201);
  const r = await sendLeadToSalesforge("contact", contact, {}, { ...fast, fetch: a.f, env, logger: quiet() });
  assert.ok(r.delivered);
  assert.equal(a.calls.length, 3);
  assert.equal(new Set(a.calls.map((c) => c.headers["webhook-id"])).size, 1);
  assert.equal(new Set(a.calls.map((c) => JSON.parse(c.body).external_id)).size, 1);

  const log = quiet();
  const b = mockFetch(401);
  const r2 = await sendLeadToSalesforge("contact", contact, {}, { ...fast, fetch: b.f, env, logger: log });
  assert.equal(b.calls.length, 1);
  assert.equal(r2.delivered, false);
  const line = log.logs.find((l) => l.includes("NOT delivered"))!;
  const j = JSON.parse(line.slice(line.indexOf("{")));
  assert.equal(j.formId, "contact");
  assert.equal(j.body.name, "Asha Rao");
});

test("Salesforge failing never throws, and the send was attempted", async () => {
  const f = (async () => { throw new Error("network down"); }) as unknown as typeof fetch;
  let attempts = 0;
  const counting = ((u: string, i: RequestInit) => { attempts++; return f(u as never, i as never); }) as unknown as typeof fetch;
  const r = await sendLeadToSalesforge("contact", contact, {}, { ...fast, fetch: counting, env: { SALESFORGE_INBOUND_URL: "https://sf/x" }, logger: quiet() });
  assert.equal(r.delivered, false);
  assert.equal(attempts, 4);
});

test("409 counts as delivered; resend keeps the same webhook-id", async () => {
  const env = { SALESFORGE_INBOUND_URL: "https://sf/x" };
  const a = mockFetch(409);
  const r = await sendLeadToSalesforge("contact", contact, {}, { ...fast, fetch: a.f, env, logger: quiet() });
  assert.ok(r.delivered);
  const body = JSON.parse(a.calls[0].body);
  const b = mockFetch(200);
  const r2 = await sendLeadToSalesforge("contact", {}, {}, { ...fast, fetch: b.f, env, logger: quiet(), body });
  assert.equal(r2.webhookId, r.webhookId);
});

test("phone rules with +91", async () => {
  const env = { SALESFORGE_INBOUND_URL: "https://sf/x", SALESFORGE_DEFAULT_COUNTRY_CODE: "+91" };
  for (const raw of ["098765 43210", "0091 98765 43210", "9876543210", "919876543210"]) {
    const { f, calls } = mockFetch(201);
    await sendLeadToSalesforge("contact", { ...contact, phone: raw }, {}, { ...fast, fetch: f, env, logger: quiet() });
    assert.equal(JSON.parse(calls[0].body).phone, "+919876543210", raw);
  }
});

test("a form switched off sends nothing", async () => {
  const forms = { c: { ...SALESFORGE_FORMS.contact, enabled: false } };
  const { f, calls } = mockFetch(201);
  await sendLeadToSalesforge("c", contact, {}, { ...fast, forms, fetch: f, env: { SALESFORGE_INBOUND_URL: "https://sf/x" }, logger: quiet() });
  assert.equal(calls.length, 0);
});
