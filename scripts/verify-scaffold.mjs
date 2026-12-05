import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const forbidden = [
  "Edward Home Repair",
  "edwardhomerepair.com",
  "edward-home-repair",
  "(614) 595-8665",
  "16145958665",
  "1988 Britains",
  "GTM-5472DJ8T",
  "GTM-NNZRPBBJ",
  "tk_a72ead27a7da421c82f1e4af79f08983",
  "6b051b59f04219e8b64d8d48",
  "rwCAmBnjNzzIpNOfsJGr",
  "go.edwardhomerepair.com",
  "ehr_thanks",
  "ehr-thank-you",
];

const roots = ["app", "server", "public", "nuxt.config.ts", "netlify.toml", "app.html", "README.md"];

function walk(path, hits) {
  if (!existsSync(path)) return;
  const stat = statSync(path);
  if (stat.isDirectory()) {
    for (const name of readdirSync(path)) walk(join(path, name), hits);
    return;
  }
  const text = readFileSync(path, "utf8");
  for (const needle of forbidden) {
    if (text.includes(needle)) hits.push(`${path}: ${needle}`);
  }
}

const hits = [];
for (const root of roots) walk(root, hits);
if (!existsSync("public/images/placeholder.webp")) hits.push("missing placeholder");
if (existsSync("public/robots.txt")) hits.push("static robots.txt present");
if (existsSync("public/sitemap.xml")) hits.push("sitemap present");
if (existsSync("app/components/BookingCalendar.vue")) hits.push("booking calendar present");
if (!existsSync("app/pages/services/sample-service.vue")) hits.push("missing sample service");
if (!existsSync("app/pages/service-area/sample-city.vue")) hits.push("missing sample city");

if (hits.length) {
  console.error(hits.join("\n"));
  process.exit(1);
}
