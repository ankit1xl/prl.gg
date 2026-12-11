/**
 * Responsive check in a real Chromium (installed under .browsers/).
 *   PLAYWRIGHT_BROWSERS_PATH=./.browsers node scripts/responsive-check.mjs [baseUrl] [--shots]
 * For every route x viewport it scrolls the whole page, then reports:
 *  - horizontal overflow (page wider than the viewport) and the elements that cause it
 *  - content still hidden by the reveal animation after scrolling
 *  - console / page errors
 * With --shots it saves full-page screenshots to test-results/.
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = process.argv.find((a) => a.startsWith("http")) ?? "http://localhost:3100";
const shots = process.argv.includes("--shots");
const only = process.argv.find((a) => a.startsWith("--routes="))?.slice(9).split(",");

const VIEWPORTS = [
  [320, 568], [360, 640], [375, 667], [390, 844], [414, 896], [430, 932],
  [600, 960], [768, 1024], [820, 1180], [1024, 768], [1180, 820],
  [1280, 720], [1366, 768], [1440, 900], [1536, 864], [1920, 1080], [2560, 1440],
];

async function routes() {
  // Routes may be given without a leading slash ("home", "product/x") so Git Bash does not rewrite them.
  if (only) return only.map((r) => (r === "home" ? "/" : r.startsWith("/") ? r : "/" + r));
  const xml = await (await fetch(base + "/sitemap.xml")).text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const seen = new Map();
  for (const p of locs) {
    const seg = p.split("/")[1] ?? "";
    if (!seen.has(seg)) seen.set(seg, p);
  }
  const list = new Set(["/", "/contact", "/explore", ...seen.values()]);
  return [...list];
}

const collect = () => {
  const vw = innerWidth;
  const clipped = (el) => {
    for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
      const o = getComputedStyle(p);
      if (o.overflowX !== "visible") return true;
    }
    return false;
  };
  const bad = [];
  for (const el of document.querySelectorAll("body *")) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if ((r.right > vw + 1 || r.left < -1) && !clipped(el) && getComputedStyle(el).position !== "fixed") {
      bad.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ").slice(0, 3).join(".")} [${Math.round(r.left)}..${Math.round(r.right)}]`);
      if (bad.length >= 4) break;
    }
  }
  // Neighbouring top-level sections must not paint over each other.
  const secs = [...document.querySelectorAll("main > section")];
  const overlaps = [];
  for (let i = 0; i < secs.length - 1; i++) {
    const a = secs[i].getBoundingClientRect();
    const b = secs[i + 1].getBoundingClientRect();
    if (a.bottom > b.top + 3) overlaps.push(`section ${i} overlaps ${i + 1} by ${Math.round(a.bottom - b.top)}px`);
  }
  return {
    overlaps,
    scrollW: document.documentElement.scrollWidth,
    vw,
    bad,
    hidden: document.querySelectorAll("[data-section]:not([data-in]), [data-reveal]:not([data-in])").length,
    hiddenWhat: [...document.querySelectorAll("[data-section]:not([data-in]), [data-reveal]:not([data-in])")].slice(0, 3).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(" ").slice(0, 2).join(".")} top=${Math.round(e.getBoundingClientRect().top + scrollY)}`),
  };
};

const widths = process.argv.find((a) => a.startsWith("--widths="))?.slice(9).split(",").map(Number);
if (widths) VIEWPORTS.splice(0, VIEWPORTS.length, ...VIEWPORTS.filter(([w]) => widths.includes(w)));

const browser = await chromium.launch();
const list = await routes();
if (shots) mkdirSync("test-results", { recursive: true });
const problems = [];
let checks = 0;

for (const [w, h] of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1024, isMobile: w < 600, deviceScaleFactor: 1 });
  for (const route of list) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push("pageerror: " + e.message.slice(0, 120)));
    page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text().slice(0, 120)); });
    try {
      await page.goto(base + route, { waitUntil: "load", timeout: 30000 });
      await page.waitForTimeout(400);
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < total; y += Math.max(300, h * 0.6)) {
        await page.evaluate((yy) => scrollTo(0, yy), y);
        await page.waitForTimeout(60);
      }
      await page.waitForTimeout(1400);
      const r = await page.evaluate(collect);
      checks++;
      if (r.scrollW > r.vw + 1 || r.bad.length) problems.push(`OVERFLOW  ${w}x${h}  ${route}  page=${r.scrollW}px  ${r.bad.join(" | ")}`);
      for (const o of r.overlaps) problems.push(`OVERLAP   ${w}x${h}  ${route}  ${o}`);
      if (r.hidden) problems.push(`HIDDEN    ${w}x${h}  ${route}  ${r.hidden} element(s) still hidden after scrolling: ${r.hiddenWhat.join(" | ")}`);
      for (const e of errors) problems.push(`ERROR     ${w}x${h}  ${route}  ${e}`);
      if (shots && (route === "/" || route === "/contact")) {
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({ path: `test-results/${route === "/" ? "home" : "contact"}-${w}x${h}.png`, fullPage: true });
      }
    } catch (e) {
      problems.push(`FAILED    ${w}x${h}  ${route}  ${String(e.message).slice(0, 100)}`);
    }
    await page.close();
  }
  await ctx.close();
  console.log(`done ${w}x${h}`);
}
await browser.close();
console.log(`\n${checks} page checks across ${VIEWPORTS.length} viewports and ${list.length} routes`);
console.log(problems.length ? problems.join("\n") : "No problems found.");
process.exit(problems.length ? 1 : 0);
