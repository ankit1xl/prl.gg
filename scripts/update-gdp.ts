/**
 * Downloads GDP per capita (current US$, World Bank indicator NY.GDP.PCAP.CD) for every economy
 * and saves a dated copy used by the Fair Price Guarantee page (src/content/fair-price.ts).
 *
 * Run: node --experimental-strip-types scripts/update-gdp.ts
 *
 * Uses the most recent non-empty value per economy (mrnev=1), so the year can differ by country;
 * the year is kept with each value. Regional and income aggregates are dropped.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const API = "https://api.worldbank.org/v2";
const INDICATOR = "NY.GDP.PCAP.CD";

type WbCountry = { id: string; iso2Code: string; name: string; region: { id: string; value: string } };
type WbValue = { countryiso3code: string; date: string; value: number | null };

async function get<T>(url: string): Promise<T[]> {
  const res = await fetch(url, { headers: { accept: "application/json" } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  const body = (await res.json()) as [unknown, T[]];
  if (!Array.isArray(body) || !Array.isArray(body[1])) throw new Error(`Unexpected response from ${url}`);
  return body[1];
}

const countries = (await get<WbCountry>(`${API}/country?format=json&per_page=400`)).filter((c) => c.region.id !== "NA"); // NA = aggregate
const values = await get<WbValue>(`${API}/country/all/indicator/${INDICATOR}?format=json&mrnev=1&per_page=400`);
const byIso3 = new Map(values.map((v) => [v.countryiso3code, v]));

const rows = countries
  .map((c) => {
    const v = byIso3.get(c.id);
    return {
      name: c.name,
      code: c.iso2Code,
      code3: c.id,
      region: c.region.value.trim(),
      gdpPerCapita: v?.value != null ? Math.round(v.value) : null,
      year: v?.value != null ? Number(v.date) : null,
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

const fetchedAt = new Date().toISOString().slice(0, 10);
const out = {
  source: "World Bank, World Development Indicators",
  indicator: INDICATOR,
  indicatorName: "GDP per capita (current US$)",
  url: `https://data.worldbank.org/indicator/${INDICATOR}`,
  fetchedAt,
  note: "Most recent reported value per economy; the year is given with each value. Values rounded to whole US dollars.",
  countries: rows,
};

const dir = join(import.meta.dirname, "../src/content/data");
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "world-bank-gdp-per-capita.json"), JSON.stringify(out, null, 1) + "\n");
console.log(`${rows.length} economies, ${rows.filter((r) => r.gdpPerCapita != null).length} with data · fetched ${fetchedAt}`);
