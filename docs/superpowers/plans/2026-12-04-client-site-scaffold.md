# Client Site Scaffold Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace this repo’s older starter with a sanitized clone of the Edward Home Repair Nuxt architecture so a Netlify review deploy is an empty, noindex shell.

**Architecture:** Copy Edward’s app structure, then blank identity, marketing copy, tracking IDs, and API defaults. One sample service and one sample city remain. Indexing stays off until `NUXT_PUBLIC_SITE_LIVE` is the string `true`. Booking, chat, and external tracking are not included.

**Tech Stack:** Nuxt 4, Vue 3, TypeScript, pnpm, Nitro server routes, Netlify, Resend (key left blank).

## Global Constraints

- Visible marketing copy is empty strings. The site does not describe a real business.
- One sample service page and one sample city page, plus the shared pages. Extra Edward service and city routes are not copied.
- Booking calendar, LeadConnector chat, and the external tracking script are omitted.
- City route is `/service-area/sample-city`. The slug lives on the city constant. The filename does not include a state abbreviation.
- `NUXT_PUBLIC_SITE_LIVE` defaults to not live. A review deploy stays `noindex`.
- No sitemap file. `public/_redirects` contains no domains.
- Google Tag Manager agency and client IDs are `""`. Snippets are emitted only when an ID matches `GTM-…`.
- Resend API key, contact recipients, and from-address stay empty strings in runtime config. No `.env` is committed.
- `servicePhones` is an empty array. `officeBillingPhone` is null.
- Phone controls render only when `servicePhones` has an entry. Thumbtack, Yelp, Google, BBB, and NFRA links render only when the matching URL is non-empty.
- Every image slot points at `/images/placeholder.webp`. Alt text on those images is empty.
- Cookie name is `site_thanks`. Signing secret string is `site-thank-you-v1`.
- A blank Resend key or blank recipient returns 500 with status message `Email service is not configured.`
- When `fromEmail` and `companyName` are both empty, the from-address is `Site <onboarding@resend.dev>`.
- `netlify.toml` sets `NUXT_PUBLIC_SITE_LIVE` to `false` under `[context.production.environment]`.
- Do not copy Edward’s `.env`, photos, logo, favicons, sitemap, or domain redirects.
- UI chrome that stays: nav labels Home, Services, About, Contact, Service Area, FAQs; form field labels Name, Email, Phone, City, Message; component and route names. Headlines, eyebrows, body paragraphs, meta descriptions, and schema marketing sentences are empty strings.

**Source repo:** `C:\Code\edward-home-repair-website`

**Shell repo (this repo):** `C:\Code\staging-1`

---

## File map

| Path | Responsibility |
| --- | --- |
| `app/utils/site-live.ts` | `isSiteLive`: true only for boolean `true` or string `"true"` |
| `app/constants/seo.ts` | `allowSearchIndexing(siteLive)` and `robotsDirective(siteLive)` from that same rule. Callers pass the flag. Client code passes `runtimeConfig.public.siteLive`. `nuxt.config.ts` passes `process.env.NUXT_PUBLIC_SITE_LIVE` at config load. |
| `app/plugins/site-seo.ts` | Robots meta from `useSiteLive` |
| `server/middleware/site-noindex.ts` | `X-Robots-Tag` when not live |
| `server/routes/robots.txt.ts` | `Disallow: /` when not live; `Allow: /` when live; no sitemap line |
| `app/constants/company.ts` | Empty identity exports plus `firstServicePhone()` |
| `app/constants/analytics.ts` | Blank GTM IDs and `gtmIds` filter |
| `app/constants/services.ts` | One empty `sample-service` |
| `app/constants/service-areas.ts` | One empty `sample-city`; paths have no `-oh` suffix |
| `app/constants/faqs.ts` | `Faq` type and `faqs = []` |
| `app/constants/testimonials.ts` | Types kept; `testimonials = []` |
| `app/constants/service-icons.ts` | Sample service path maps to the placeholder image |
| `app/utils/structured-data.ts` | Schema built from constants; state is `companyAddress.state` |
| `nuxt.config.ts` | Head, blank runtime config, GTM only when `gtmIds` is non-empty, no chat or tracking script |
| `server/api/contact.post.ts` | Existing contact behavior plus generic from-address fallback |
| `server/utils/thank-you-access.ts` | Cookie `site_thanks`, secret `site-thank-you-v1` |
| `app/pages/services/sample-service.vue` | Service section stack with empty copy |
| `app/pages/service-area/sample-city.vue` | Loads the sample city into `GeoCityPage` |
| `public/images/placeholder.webp` | Neutral image used by every image slot |
| `scripts/verify-scaffold.mjs` | Forbidden-string and file checks from the spec |
| `.env.example` | Blank Netlify env names |
| `README.md` | New-client fill-in steps |

Copied from Edward and then patched only where a later task says so: styles, fonts, plugins (`fontawesome`, `scroll-restoration`), types, `icons.ts`, `iconify-client-bundle.ts`, presentational components, header/footer/home sections, shared pages, server spam guard, thank-you guard, `router.options.ts`, `app.html`, `app.vue`.

Not copied: `BookingCalendar.vue`, `ServiceSkeletonPage.vue`, `app/pages/services/*.vue` except the new sample, `app/pages/service-area/*-oh.vue`, `public/images/**` from Edward, `.env`.

Deleted from this repo: `public/robots.txt`, `public/images/indiana_outdoors_bg.webp`, `app/pages/reviews.vue`, `app/pages/service-area.vue`, `app/assets/fonts/StoryScript-Regular.ttf`.

---

### Task 1: Indexing gate

**Files:**
- Modify: `app/utils/site-live.ts`
- Modify: `app/plugins/site-seo.ts`
- Modify: `server/middleware/site-noindex.ts`
- Create: `app/constants/seo.ts`
- Create: `server/routes/robots.txt.ts`
- Modify: `netlify.toml`
- Delete: `public/robots.txt`
- Test: inline `node` check below

**Interfaces:**
- Consumes: nothing
- Produces: `isSiteLive(value: string | boolean | undefined): boolean`; `allowSearchIndexing: boolean`; `robotsDirective: "index, follow" | "noindex, nofollow"`

- [ ] **Step 1: Write the failing check**

Run:

```powershell
node --experimental-strip-types --eval "import { isSiteLive } from './app/utils/site-live.ts'; const failures = []; if (isSiteLive('yes') !== false) failures.push('yes'); if (isSiteLive('1') !== false) failures.push('1'); if (isSiteLive('true') !== true) failures.push('true'); if (isSiteLive(true) !== true) failures.push('bool'); if (isSiteLive(undefined) !== false) failures.push('undefined'); if (failures.length) { console.error(failures.join(',')); process.exit(1); }"
```

Expected: FAIL. Current `isSiteLive` treats `"yes"` and `"1"` as live.

- [ ] **Step 2: Replace `app/utils/site-live.ts`**

```ts
/** True only for boolean true or the string "true". */
export function isSiteLive(value: string | boolean | undefined): boolean {
  return value === true || value === "true";
}
```

- [ ] **Step 3: Re-run the check**

Run the same `node` command. Expected: exit code 0 and no output.

- [ ] **Step 4: Add `app/constants/seo.ts`**

```ts
import { isSiteLive } from "~/utils/site-live";

export const allowSearchIndexing = isSiteLive(process.env.NUXT_PUBLIC_SITE_LIVE);

export const robotsDirective = allowSearchIndexing
  ? "index, follow"
  : "noindex, nofollow";
```

- [ ] **Step 5: Replace `app/plugins/site-seo.ts`**

```ts
import { useSiteLive } from "~/composables/useSiteLive";

export default defineNuxtPlugin(() => {
  const { siteLive } = useSiteLive();

  useHead(() => {
    const robots = siteLive.value ? "index, follow" : "noindex, nofollow";

    return {
      meta: [
        { key: "robots", name: "robots", content: robots },
        { key: "googlebot", name: "googlebot", content: robots },
      ],
    };
  });
});
```

- [ ] **Step 6: Replace `server/middleware/site-noindex.ts`**

```ts
import { isSiteLive } from "~/utils/site-live";

export default defineEventHandler((event) => {
  const config = useRuntimeConfig();

  if (isSiteLive(config.public.siteLive)) {
    return;
  }

  setHeader(event, "X-Robots-Tag", "noindex, nofollow");
});
```

- [ ] **Step 7: Replace `server/routes/robots.txt.ts`**

```ts
import { isSiteLive } from "~/utils/site-live";

export default defineEventHandler((event) => {
  const config = useRuntimeConfig();
  const siteLive = isSiteLive(config.public.siteLive);

  setHeader(event, "Content-Type", "text/plain; charset=utf-8");

  if (!siteLive) {
    setHeader(event, "X-Robots-Tag", "noindex, nofollow");
    return ["User-agent: *", "Disallow: /", ""].join("\n");
  }

  return ["User-agent: *", "Allow: /", ""].join("\n");
});
```

Delete `public/robots.txt` so the static file cannot override this route.

- [ ] **Step 8: Replace `netlify.toml`**

```toml
# Nuxt on Netlify. A client launch changes NUXT_PUBLIC_SITE_LIVE to "true" and rebuilds.

[build]
  command = "pnpm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"

[context.production.environment]
  NUXT_PUBLIC_SITE_LIVE = "false"
```

- [ ] **Step 9: Commit**

```powershell
git add app/utils/site-live.ts app/constants/seo.ts app/plugins/site-seo.ts server/middleware/site-noindex.ts server/routes/robots.txt.ts netlify.toml public/robots.txt
git commit -m "Set the scaffold to noindex until the site is marked live."
```

---

### Task 2: Blank identity constants

**Files:**
- Modify: `app/constants/company.ts`
- Create: `app/constants/analytics.ts`
- Create: `app/constants/services.ts`
- Create: `app/constants/service-areas.ts`
- Modify: `app/constants/faqs.ts`
- Modify: `app/constants/testimonials.ts`
- Create: `app/constants/service-icons.ts`

**Interfaces:**
- Consumes: `isSiteLive` is not used here
- Produces:
  - `firstServicePhone(): ServicePhone | undefined`
  - `companyName`, `companySiteUrl`, `companyTagline`, `companyDescription`, `companyEmail` as `""`
  - `companyAddress` with empty street, city, state, postal code
  - `servicePhones: readonly ServicePhone[]` length 0
  - `officeBillingPhone: ServicePhone | null` = `null`
  - `gtmIds: string[]` empty when both IDs are `""`
  - `siteServices`: one item, slug `sample-service`, path `/services/sample-service`
  - `getSiteService(slug: string): SiteService | undefined`
  - `homeServicesByGroup(): { id: string; label: string; services: SiteService[] }[]`
  - `serviceAreas`: one city, slug `sample-city`
  - `getServiceAreaCity(nameOrSlug: string): ServiceAreaCity | undefined`
  - `serviceAreaGeoPath(nameOrSlug: string): string` returns `/service-area/${slug}` with no `-oh`
  - `serviceAreaRadiusBlurb: ""`
  - `faqs: Faq[]` = `[]`
  - `testimonials: Testimonial[]` = `[]`
  - `featuredTestimonials` = `testimonials.slice(0, 3)`
  - `getServiceIllustration(path: string): string | undefined`

- [ ] **Step 1: Write the failing check**

```powershell
node --experimental-strip-types --eval "import { serviceAreaGeoPath } from './app/constants/service-areas.ts'; console.error('missing module'); process.exit(1);"
```

Expected: FAIL because `app/constants/service-areas.ts` does not exist yet.

- [ ] **Step 2: Replace `app/constants/company.ts`**

```ts
export interface ServicePhone {
  name: string;
  tel: string;
  display: string;
}

export interface SocialMediaLink {
  name: string;
  url: string;
}

export const servicePhones: readonly ServicePhone[] = [];

export function firstServicePhone(): ServicePhone | undefined {
  return servicePhones[0];
}

/** Main office and billing inquiries (distinct from field service lines above). */
export const officeBillingPhone: ServicePhone | null = null;

export const companyName = "" as const;

export const companySiteUrl = "" as const;

export const companyTagline = "" as const;

export const companyDescription = "" as const;

/** Set when the client provides a public email. Empty hides mailto links. */
export const companyEmail = "" as const;

export interface CompanyAddress {
  streetLine1: string;
  city: string;
  state: string;
  postalCode: string;
}

export const companyAddress = {
  streetLine1: "",
  city: "",
  state: "",
  postalCode: "",
} as const satisfies CompanyAddress;

export const companyAddressLines = [
  companyAddress.streetLine1,
  `${companyAddress.city}, ${companyAddress.state} ${companyAddress.postalCode}`,
] as const;

export const companyAddressSingleLine =
  `${companyAddress.streetLine1}, ${companyAddress.city}, ${companyAddress.state} ${companyAddress.postalCode}` as const;

export const companyAddressMapsUrl = "" as const;

export const googleReviewUrl = "" as const;

export const googleReviewRating = 0 as const;

export const googleReviewCountLabel = "" as const;

export const thumbtackProfileUrl = "" as const;

export const thumbtackReviewRating = 0 as const;

export const thumbtackReviewCountLabel = "" as const;

export const yelpProfileUrl = "" as const;

export const yelpReviewRating = 0 as const;

export const yelpReviewCountLabel = "" as const;

export const bbbProfileUrl = "" as const;

export const bbbHorizontalSealUrl = "" as const;

export const bbbSealAlt = "" as const;

export const nfraHomeUrl = "" as const;

export const nfraLogoUrl = "" as const;

export const nfraLogoAlt = "" as const;

export const socialMedia: readonly SocialMediaLink[] = [];
```

- [ ] **Step 3: Create `app/constants/analytics.ts`**

```ts
/**
 * Agency and client Google Tag Manager containers.
 * Blank IDs are skipped and not loaded.
 */
export const agencyGtmId = "";

/** Client Google Tag Manager container. Leave blank to skip. */
export const clientGtmId = "";

const gtmIdPattern = /^GTM-[A-Z0-9]+$/;

export const gtmIds = [agencyGtmId, clientGtmId].filter((id) =>
  gtmIdPattern.test(id),
);
```

- [ ] **Step 4: Create `app/constants/services.ts`**

```ts
import type { AppIconName } from "~/constants/icons";

export interface SiteService {
  name: string;
  slug: string;
  path: string;
  icon: AppIconName;
  summary: string;
  symptom: string;
  detail: string;
}

export const siteServices: readonly SiteService[] = [
  {
    name: "",
    slug: "sample-service",
    path: "/services/sample-service",
    icon: "house",
    summary: "",
    symptom: "",
    detail: "",
  },
] as const;

type ServiceSlug = (typeof siteServices)[number]["slug"];

export const homeServiceGroups: readonly {
  id: string;
  label: string;
  slugs: readonly ServiceSlug[];
}[] = [
  {
    id: "sample",
    label: "",
    slugs: ["sample-service"],
  },
];

export function getSiteService(slug: string): SiteService | undefined {
  return siteServices.find((service) => service.slug === slug);
}

export function homeServicesByGroup(): {
  id: string;
  label: string;
  services: SiteService[];
}[] {
  return homeServiceGroups.map((group) => ({
    id: group.id,
    label: group.label,
    services: group.slugs.map((slug) => {
      const service = getSiteService(slug);
      if (!service) {
        throw new Error(`Unknown service slug: ${slug}`);
      }
      return service;
    }),
  }));
}
```

`icons.ts` must already export `AppIconName` including `house` before this file typechecks. Task 4 copies `icons.ts`. Until then, this task’s check only imports `service-areas.ts`.

- [ ] **Step 5: Create `app/constants/service-areas.ts`**

```ts
export interface ServiceAreaCity {
  name: string;
  slug: string;
  county: string;
  nearbyCities: readonly string[];
  localBlurb?: string;
  localDetail?: string;
}

function normalizeServiceAreaSlug(value: string): string {
  return value.replace(/\./g, "").replace(/\s+/g, "-").toLowerCase();
}

export const serviceAreas: readonly ServiceAreaCity[] = [
  {
    name: "",
    slug: "sample-city",
    county: "",
    nearbyCities: [],
    localBlurb: "",
    localDetail: "",
  },
];

export const serviceAreaRadiusBlurb = "" as const;

export const serviceAreaCityNames = serviceAreas.map((city) => city.name);

export function getServiceAreaCity(
  nameOrSlug: string,
): ServiceAreaCity | undefined {
  const normalized = normalizeServiceAreaSlug(nameOrSlug);
  return serviceAreas.find(
    (city) =>
      city.name === nameOrSlug ||
      normalizeServiceAreaSlug(city.slug) === normalized,
  );
}

export function serviceAreaGeoPath(nameOrSlug: string): string {
  const city = getServiceAreaCity(nameOrSlug);
  const slug = city?.slug ?? normalizeServiceAreaSlug(nameOrSlug);
  return `/service-area/${slug}`;
}

export function serviceAreaColumns(): [
  readonly ServiceAreaCity[],
  readonly ServiceAreaCity[],
] {
  const midpoint = Math.ceil(serviceAreas.length / 2);
  return [serviceAreas.slice(0, midpoint), serviceAreas.slice(midpoint)];
}
```

- [ ] **Step 6: Replace `app/constants/faqs.ts`**

```ts
export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: "general" | "services" | "pricing" | "process";
}

export const faqs: Faq[] = [];
```

- [ ] **Step 7: Replace `app/constants/testimonials.ts`**

Keep the `ReviewService` union and `Testimonial` interface from Edward’s file. Set every `reviewServiceFilters` label to `""`. Set:

```ts
export const testimonials: Testimonial[] = [];

export const featuredTestimonials = testimonials.slice(0, 3);
```

Delete any comment that names a business.

- [ ] **Step 8: Create `app/constants/service-icons.ts`**

```ts
import type { siteServices } from "~/constants/services";

type ServicePath = (typeof siteServices)[number]["path"];

export const serviceIllustrationByPath: Record<ServicePath, string> = {
  "/services/sample-service": "/images/placeholder.webp",
};

export function getServiceIllustration(path: string): string | undefined {
  if (Object.prototype.hasOwnProperty.call(serviceIllustrationByPath, path)) {
    return serviceIllustrationByPath[path as ServicePath];
  }
  return undefined;
}
```

- [ ] **Step 9: Run the path check**

```powershell
node --experimental-strip-types --eval "import { serviceAreaGeoPath, serviceAreas } from './app/constants/service-areas.ts'; const path = serviceAreaGeoPath('sample-city'); if (path !== '/service-area/sample-city') { console.error(path); process.exit(1); } if (serviceAreas.length !== 1 || serviceAreas[0].name !== '') { console.error('city'); process.exit(1); }"
```

Expected: exit code 0.

- [ ] **Step 10: Commit**

```powershell
git add app/constants/company.ts app/constants/analytics.ts app/constants/services.ts app/constants/service-areas.ts app/constants/faqs.ts app/constants/testimonials.ts app/constants/service-icons.ts
git commit -m "Blank company identity and leave one sample service and city."
```

---

### Task 3: Structured data and Nuxt config

**Files:**
- Create: `app/utils/structured-data.ts`
- Modify: `nuxt.config.ts`
- Test: `node` import of `absoluteUrl` and `buildServiceAreaPageSchema`

**Interfaces:**
- Consumes: `companySiteUrl`, `companyName`, `companyEmail`, `companyAddress`, `companyDescription`, `servicePhones`, `socialMedia`, `thumbtackProfileUrl`, `yelpProfileUrl`, `googleReviewUrl`, `serviceAreas`, `siteServices`, `gtmIds`, `robotsDirective`
- Produces:
  - `absoluteUrl(path: string): string`
  - `buildBreadcrumbSchema(items: BreadcrumbItem[])`
  - `buildBusinessSchema()`
  - `buildServiceSchema(path: string, description: string)`
  - `buildServiceAreaPageSchema(params: { cityName: string; county: string; pagePath: string; pageTitle: string; description: string })`
  - `jsonLdScript(schema: Record<string, unknown>): string`
  - `businessId: string`

- [ ] **Step 1: Write the failing check**

```powershell
node --eval "const fs=require('fs'); fs.readFileSync('app/utils/structured-data.ts','utf8'); process.exit(1);"
```

Expected: FAIL because `app/utils/structured-data.ts` does not exist. Do not import that module with raw Node. It uses the `~/` alias, which Node does not resolve.

- [ ] **Step 2: Create `app/utils/structured-data.ts`**

Copy `C:\Code\edward-home-repair-website\app\utils\structured-data.ts` and change only these parts:

- `areaServedPlaces` uses `companyAddress.state` as the state name, not the literal `Ohio`.
- `buildBusinessSchema` `description` is `companyDescription`.
- `image` is `` `${companySiteUrl}/images/placeholder.webp` ``.
- `logo.url` is `` `${companySiteUrl}/images/placeholder.webp` ``.
- `hasOfferCatalog.name` is `""`.
- `sameAs` is the social, Thumbtack, Yelp, and Google review URLs with empty strings filtered out.
- `buildServiceAreaPageSchema` state name is `companyAddress.state`, not `Ohio`.
- `absoluteUrl` stays `` `${companySiteUrl}${path.startsWith("/") ? path : `/${path}`}` ``.

- [ ] **Step 3: Run the schema check**

```powershell
node --eval "const fs=require('fs'); const t=fs.readFileSync('app/utils/structured-data.ts','utf8'); const missing=[]; if(!t.includes('companyAddress.state')) missing.push('state'); if(/\bOhio\b/.test(t)) missing.push('Ohio'); if(!t.includes('placeholder.webp')) missing.push('image'); if(!t.includes('companyDescription')) missing.push('description'); if(missing.length){ console.error(missing.join(',')); process.exit(1); }"
```

Expected: exit code 0. This reads the source file. It does not execute the `~/` imports.

- [ ] **Step 4: Replace `nuxt.config.ts`**

Start from `C:\Code\edward-home-repair-website\nuxt.config.ts`. Apply all of these:

- Keep the `stripUseAppConfigFromNitroImportPresets` helper and nitro module.
- `nitro.prerender.routes` is `["/robots.txt"]`. Keep `autoSubfolderIndex: false`.
- `runtimeConfig` is exactly:

```ts
runtimeConfig: {
  resendApiKey: "",
  contactEmail: "",
  contactEmail2: "",
  fromEmail: "",
  public: {
    siteLive: process.env.NUXT_PUBLIC_SITE_LIVE === "true",
  },
},
```

- Do not call `new URL(companySiteUrl)` when `companySiteUrl` is `""`. Build the GTM hostname only inside `gtmSnippet` when `companySiteUrl` is non-empty. When it is empty, the snippet returns immediately before inserting the script (`if(!w.location)return` is not required; skip emitting snippets because `gtmIds` is empty).
- `script` and `noscript` arrays are only the `gtmIds.map(...)` entries from Edward. Delete the `link.msgsndr.com` script and the `widgets.leadconnectorhq.com` script.
- `meta` robots entry uses `robotsDirective(process.env.NUXT_PUBLIC_SITE_LIVE)` from `app/constants/seo.ts`. These are functions. Do not read `process.env` inside `app/constants/seo.ts`.
- `og:site_name`, titles, descriptions, and image alts use `companyName` or `""`.
- `og:image` and `twitter:image` are `` `${companySiteUrl}/images/placeholder.webp` ``.
- `og:url` is `companySiteUrl`.
- Favicon links are only files that exist after Task 6. For this task set them to:

```ts
link: [
  { rel: "icon", href: "/favicon.ico", sizes: "any" },
  { rel: "manifest", href: "/site.webmanifest" },
],
```

- `css: ["~/styles/main.scss"]`
- `compatibilityDate` stays `"2026-06-03"`.
- `routeRules`:

```ts
routeRules: {
  "/thank-you": {
    prerender: false,
    headers: {
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "private, no-store",
    },
  },
  ...(allowSearchIndexing(process.env.NUXT_PUBLIC_SITE_LIVE)
    ? {}
    : {
        "/**": {
          headers: { "X-Robots-Tag": "noindex, nofollow" },
        },
      }),
},
```

Import `allowSearchIndexing` and `robotsDirective` from `./app/constants/seo`. Both are functions `(siteLive: string | boolean | undefined) => ...`. In this file, pass `process.env.NUXT_PUBLIC_SITE_LIVE`. Do not import a boolean constant. Import `gtmIds` from `./app/constants/analytics`. Import `companyName` and `companySiteUrl` from `./app/constants/company`.

- [ ] **Step 5: Confirm GTM is not configured**

```powershell
node --experimental-strip-types --eval "import { gtmIds } from './app/constants/analytics.ts'; if (gtmIds.length !== 0) { console.error(gtmIds); process.exit(1); }"
```

Expected: exit code 0.

Search `nuxt.config.ts` for `leadconnector`, `msgsndr`, and `googletagmanager.com`. Expected: no matches. The GTM host string may exist only inside `gtmSnippet`, which is unused while `gtmIds` is empty. Delete `gtmSnippet` entirely when `gtmIds` is empty so the host string is absent. Re-check: `rg "googletagmanager|leadconnector|msgsndr" nuxt.config.ts` prints nothing.

- [ ] **Step 6: Commit**

```powershell
git add app/utils/structured-data.ts nuxt.config.ts
git commit -m "Load schema and document head from blank company constants."
```

---

### Task 4: Copy the visual system and server guards

**Files:**
- Copy the lists below from `C:\Code\edward-home-repair-website` into the same paths in this repo
- Modify after copy: `server/utils/thank-you-access.ts`, `server/api/contact.post.ts`
- Delete: `app/pages/reviews.vue`, `app/pages/service-area.vue`, `app/assets/fonts/StoryScript-Regular.ttf`, `public/images/indiana_outdoors_bg.webp`

**Interfaces:**
- Consumes: `firstServicePhone` is not required in unchanged files
- Produces: Edward’s presentational components, `ICONS`, `AppIconName`, spam guard, thank-you cookie helpers with the new names

- [ ] **Step 1: Copy unchanged files**

PowerShell, from `C:\Code\staging-1`:

```powershell
$src = "C:\Code\edward-home-repair-website"
$files = @(
  "app\styles\_base.scss",
  "app\styles\_fonts.scss",
  "app\styles\_responsive.scss",
  "app\styles\_utility.scss",
  "app\styles\_variables.scss",
  "app\styles\main.scss",
  "app\assets\fonts\OFL.txt",
  "app\assets\fonts\OpenSans-Italic-VariableFont_wdth,wght.ttf",
  "app\assets\fonts\OpenSans-VariableFont_wdth,wght.ttf",
  "app\plugins\fontawesome.ts",
  "app\plugins\scroll-restoration.client.ts",
  "app\types\index.ts",
  "app\types\navigation.ts",
  "app\constants\icons.ts",
  "app\constants\iconify-client-bundle.ts",
  "app\utils\seoPath.ts",
  "app\utils\contact-honeypot.ts",
  "app\middleware\seo-url.global.ts",
  "app\components\AppButton.vue",
  "app\components\AppContainer.vue",
  "app\components\AppIcon.vue",
  "app\components\AppBreadcrumb.vue",
  "app\components\SectionHeader.vue",
  "app\components\IconLinkCard.vue",
  "app\components\IconLinkCardGrid.vue",
  "app\components\IconFeatureGrid.vue",
  "app\components\FaqSection.vue",
  "app\components\SignsChecklistSection.vue",
  "app\components\NumberedProcessList.vue",
  "app\components\ContentSplitSection.vue",
  "app\components\BenefitsSection.vue",
  "app\components\home\SectionHeading.vue",
  "app\components\home\ReviewsSection.vue",
  "app\components\MainHeader\MainHeaderNav.vue",
  "app\components\MainHeader\navItems.ts",
  "app\components\MainFooter\MainFooterBottom.vue",
  "router.options.ts",
  "app.html",
  "server\utils\contact-spam-guard.ts",
  "server\middleware\thank-you-guard.ts",
  "server\middleware\seo-url.ts",
  "server\tsconfig.json",
  "ts-shim.d.ts"
)
foreach ($rel in $files) {
  $dest = Join-Path (Get-Location) $rel
  New-Item -ItemType Directory -Force -Path (Split-Path $dest) | Out-Null
  Copy-Item (Join-Path $src $rel) $dest -Force
}
```

Align `package.json` `dependencies` and `devDependencies` with Edward’s `package.json`. Keep `"name": "nuxt-website-starter"`. Set `"typecheck": "vue-tsc --noEmit"`. Run `pnpm install`.

- [ ] **Step 2: Copy files that Task 5 will patch**

Same copy loop for:

```
app\app.vue
app\error.vue
app\components\HomeHero.vue
app\components\SubpageHero.vue
app\components\PageCta.vue
app\components\GeoCityPage.vue
app\components\GeoPageContent.vue
app\components\MainHeader\MainHeader.vue
app\components\MainFooter\MainFooter.vue
app\components\home\ClosingCta.vue
app\components\home\ProcessSection.vue
app\components\home\ServicesSection.vue
app\components\home\BenefitsSection.vue
app\components\home\ServiceAreaSection.vue
app\pages\index.vue
app\pages\about.vue
app\pages\contact.vue
app\pages\faqs.vue
app\pages\privacy-policy.vue
app\pages\thank-you.vue
app\pages\free-estimate.vue
app\pages\services\index.vue
app\pages\service-area\index.vue
server\api\contact.post.ts
server\utils\thank-you-access.ts
```

Do not copy `BookingCalendar.vue`, `ServiceSkeletonPage.vue`, any `app\pages\services\*.vue` from Edward, or any `app\pages\service-area\*-oh.vue`.

- [ ] **Step 3: Delete leftover starter files**

```powershell
Remove-Item -Force app\pages\reviews.vue, app\pages\service-area.vue, app\assets\fonts\StoryScript-Regular.ttf, public\images\indiana_outdoors_bg.webp -ErrorAction SilentlyContinue
```

- [ ] **Step 4: Rename the thank-you cookie**

In `server/utils/thank-you-access.ts` set:

```ts
export const thankYouCookieName = "site_thanks";

const COOKIE_SECRET = "site-thank-you-v1";
```

Leave the grant, consume, and HMAC logic as copied.

- [ ] **Step 5: Generic from-address**

In `server/api/contact.post.ts`, replace the `fromAddress` assignment with:

```ts
const fromAddress =
  config.fromEmail ||
  (companyName
    ? `${companyName} <onboarding@resend.dev>`
    : "Site <onboarding@resend.dev>");
```

Keep the 500 responses for a missing `resendApiKey` and for `to.length === 0`, with status message `Email service is not configured.`

- [ ] **Step 6: Check the cookie name**

```powershell
rg "ehr_thanks|ehr-thank-you" server
```

Expected: no matches.

- [ ] **Step 7: Commit**

```powershell
git add app server router.options.ts app.html package.json pnpm-lock.yaml
git commit -m "Copy the shared site shell and genericize the thank-you cookie."
```

---

### Task 5: Empty copy, image slots, and phone guards

**Files:**
- Modify: every Vue file copied in Task 4 Step 2
- Create: `app/pages/services/sample-service.vue`
- Create: `app/pages/service-area/sample-city.vue`
- Create: `public/images/placeholder.webp`

**Interfaces:**
- Consumes: `firstServicePhone()`, `companyName`, `siteServices`, `getServiceAreaCity`, `serviceAreaGeoPath`, section components copied in Task 4
- Produces: routes listed in the spec, with empty marketing strings

- [ ] **Step 1: Add the placeholder image**

```powershell
New-Item -ItemType Directory -Force -Path public\images | Out-Null
[IO.File]::WriteAllBytes("public\images\placeholder.webp", [Convert]::FromBase64String("UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAwA0JaQAA3AA/vuUAAA="))
```

- [ ] **Step 2: Point image sources at the placeholder**

In every copied Vue file, replace image paths that start with `/images/` with `/images/placeholder.webp`. Set the `alt` attribute of those images to `""` when it is a static string. `:alt="companyName"` may stay, because `companyName` is `""`.

`SubpageHero.vue`: `const heroBackground = "/images/placeholder.webp"`.

`MainHeader.vue` and `MainFooter.vue`: logo `src="/images/placeholder.webp"`.

- [ ] **Step 3: Guard phones and badges**

In each file that currently has `const firstServicePhone = servicePhones[0]!`, replace that line with:

```ts
import { firstServicePhone } from "~/constants/company";

const phone = firstServicePhone();
```

Remove the `servicePhones` import when it becomes unused.

Wrap the phone `AppButton` (or `<a>`) in `v-if="phone"`. Inside it, use `phone.tel` and `phone.display`.

In `MainFooter.vue`, wrap the BBB `<a>` in `v-if="bbbProfileUrl"` and the NFRA `<a>` in `v-if="nfraHomeUrl && nfraLogoUrl"`.

In `HomeHero.vue`, wrap each review-badge `<a>` in `v-if` on its URL constant (`thumbtackProfileUrl`, `yelpProfileUrl`, `googleReviewUrl`). Set the hero eyebrow, `h1`, and subtext elements to empty text. Set `heroBackground` and `heroWorkCollage` to `/images/placeholder.webp`.

In `PageCta.vue`, change the default `buttonText` from `"Get a Free Estimate"` to `""`.

- [ ] **Step 4: Empty home section copy**

`app/components/home/BenefitsSection.vue` script:

```ts
const benefits = [
  { title: "", desc: "" },
  { title: "", desc: "" },
  { title: "", desc: "" },
  { title: "", desc: "" },
] as const;
```

Remove the Thumbtack import. `HomeSectionHeading` `label` and `heading` are `""`.

`app/components/home/ProcessSection.vue`: set each step `title` and `desc` to `""`. Leave `number` as `"01"`, `"02"`, `"03"`. Set `HomeSectionHeading` `label`, `heading`, and `subtext` to `""`. Set both button spans to empty text.

`app/components/home/ClosingCta.vue`: `h2` and `p` text become empty. Button text becomes empty. Phone button stays behind `v-if="phone"`.

`app/components/home/ServicesSection.vue` and `ServiceAreaSection.vue`: set heading, label, subtext, and alt strings to `""`. Image `src` is `/images/placeholder.webp`. Any sentence that is not an interpolation of `serviceAreaRadiusBlurb` or a service field becomes `""`.

`app/components/GeoCityPage.vue` script:

```ts
const pagePath = serviceAreaGeoPath(props.city.slug);
const pageTitle = props.city.name;
const metaDescription = "";
const pageUrl = absoluteUrl(pagePath);

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Service Area", to: "/service-area" },
  { label: props.city.name },
];
```

Template eyebrow is `""`. Heading is `pageTitle`.

`app/components/GeoPageContent.vue`: set `services` to `[]` and `trustPoints` to `[]`. Delete static sentences in the template. Keep interpolations of `city`, `county`, `localBlurb`, `localDetail`, and `nearbyCities`.

`app/pages/index.vue`: `homeTitle` and `homeDescription` are `""`. Keep the section component tags.

- [ ] **Step 5: Create the sample service page**

`app/pages/services/sample-service.vue`:

```vue
<script setup lang="ts">
import type { IconFeatureItem } from "~/components/IconFeatureGrid.vue";
import type { FaqItem } from "~/components/FaqSection.vue";
import { getSiteService } from "~/constants/services";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildServiceSchema,
  jsonLdScript,
} from "~/utils/structured-data";

const service = getSiteService("sample-service");
if (!service) {
  throw new Error("Missing sample service");
}

const pagePath = service.path;
const pageUrl = absoluteUrl(pagePath);
const pageTitle = service.name;
const metaDescription = "";

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: service.name },
];

const signs: string[] = [];
const solutions: IconFeatureItem[] = [];
const pageFaqs: FaqItem[] = [];

useHead({
  title: pageTitle,
  meta: [
    { name: "description", content: metaDescription },
    { property: "og:title", content: pageTitle },
    { property: "og:description", content: metaDescription },
    { property: "og:url", content: pageUrl },
  ],
  link: [{ rel: "canonical", href: pageUrl }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: jsonLdScript(buildBreadcrumbSchema(breadcrumbItems)),
    },
    {
      type: "application/ld+json",
      innerHTML: jsonLdScript(buildServiceSchema(pagePath, metaDescription)),
    },
  ],
});
</script>

<template>
  <main>
    <SubpageHero
      :heading="pageTitle"
      eyebrow=""
      :breadcrumbs="breadcrumbItems"
    />

    <ContentSplitSection
      eyebrow=""
      heading=""
      heading-id="sample-service-intro-heading"
      visual-matches-content
    >
      <p></p>
      <template #visual>
        <img
          src="/images/placeholder.webp"
          alt=""
          width="1152"
          height="1536"
          loading="lazy"
          decoding="async"
        />
      </template>
    </ContentSplitSection>

    <SignsChecklistSection
      eyebrow=""
      heading=""
      heading-id="sample-service-signs-heading"
      subtext=""
      :items="signs"
      cta-to="/free-estimate"
      cta-label=""
    />

    <IconFeatureGrid
      eyebrow=""
      heading=""
      heading-id="sample-service-solutions-heading"
      subtext=""
      :items="solutions"
    />

    <FaqSection
      eyebrow=""
      heading=""
      heading-id="sample-service-faq-heading"
      :faqs="pageFaqs"
    />

    <PageCta
      heading=""
      heading-id="sample-service-cta-heading"
      subtext=""
      button-text=""
    />
  </main>
</template>

<style lang="scss" scoped>
:deep(.faq-section) {
  background: #fff;
}
</style>
```

Confirm `FaqItem` and `IconFeatureItem` match the exported interfaces in `FaqSection.vue` and `IconFeatureGrid.vue`. If `FaqSection` exports `FaqItem` as `{ question: string; answer: string }`, the empty array above is valid.

- [ ] **Step 6: Create the sample city page**

`app/pages/service-area/sample-city.vue`:

```vue
<script setup lang="ts">
import { getServiceAreaCity } from "~/constants/service-areas";

const city = getServiceAreaCity("sample-city");
if (!city) {
  throw new Error("Missing sample city");
}
</script>

<template>
  <GeoCityPage :city="city" />
</template>
```

- [ ] **Step 7: Empty the remaining pages**

For `about.vue`, `contact.vue`, `faqs.vue`, `privacy-policy.vue`, `thank-you.vue`, `free-estimate.vue`, `services/index.vue`, and `service-area/index.vue`:

- Set `pageTitle` and `metaDescription` string literals to `""`.
- Set static headline, eyebrow, paragraph, and list-item text to empty.
- Keep form labels Name, Email, Phone, City, and Message.
- Keep links whose `to` is a route in the spec.
- Replace `servicePhones[0]!` using Step 3.
- In `free-estimate.vue`, delete the `<h2>` whose text is `Choose a time` and delete `<BookingCalendar />`. Delete the `BookingCalendar` import.
- Image `src` values are `/images/placeholder.webp` and static alts are `""`.

`app/error.vue`: empty the visible message strings except the status code interpolation. Guard the phone control with `v-if="phone"`.

`app/app.vue`: leave the header, page, and footer shell. `buildBusinessSchema()` stays.

- [ ] **Step 8: Search the app for business strings**

```powershell
rg -n -i "Edward Home Repair|edwardhomerepair|edward-home-repair|Columbus|Ohio|basement|waterproof|foundation|crawl space|encapsulation|downspout|Thumbtack|\(614\)|16145958665|1988 Britains|BookingCalendar|leadconnector" app server nuxt.config.ts
```

Expected: no matches. Class names such as `footer-badge--bbb` may remain. Trade words and place names in comments count as matches and must be removed.

- [ ] **Step 9: Commit**

```powershell
git add app public/images/placeholder.webp
git commit -m "Empty marketing copy and keep one sample service and city page."
```

---

### Task 6: Public files, README, and verification

**Files:**
- Modify: `public/_redirects`
- Modify: `public/site.webmanifest`
- Create: `.env.example`
- Modify: `README.md`
- Create: `scripts/verify-scaffold.mjs`

**Interfaces:**
- Consumes: the shell produced by Tasks 1–5
- Produces: the spec’s verification command

- [ ] **Step 1: Write `scripts/verify-scaffold.mjs` so it fails**

```js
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
```

Run `node scripts/verify-scaffold.mjs`. Expected: FAIL until Steps 2–4 and Task 5 are done. If Task 5 is already committed, this fails only on README or `_redirects` until those are cleaned.

- [ ] **Step 2: Public files**

`public/_redirects` contents (no hostnames):

```
# Add the client domain redirect here when the production domain is known.
```

`public/site.webmanifest`:

```json
{
  "name": "",
  "short_name": "",
  "icons": [
    {
      "src": "/favicon.ico",
      "sizes": "48x48",
      "type": "image/x-icon"
    }
  ],
  "theme_color": "#141414",
  "background_color": "#141414",
  "display": "standalone"
}
```

`favicon.ico` already exists. Do not add links in `nuxt.config.ts` to `favicon.svg`, `favicon-96x96.png`, `apple-touch-icon.png`, or the 192/512 manifest PNGs.

`.env.example`:

```
NUXT_RESEND_API_KEY=
NUXT_CONTACT_EMAIL=
NUXT_CONTACT_EMAIL_2=
NUXT_FROM_EMAIL=
NUXT_PUBLIC_SITE_LIVE=false
```

Confirm `.gitignore` still ignores `.env` and `.env.*` and un-ignores `.env.example`.

- [ ] **Step 3: Replace the README customization and production sections**

Keep the Setup, Development Server, Production build, and Icons sections. Replace the Netlify and customization steps with:

```markdown
## Production (Netlify)

1. Connect the repo. Build command is `pnpm run build`. Node 22.
2. Leave these environment variables empty until the client provides them: `NUXT_RESEND_API_KEY`, `NUXT_CONTACT_EMAIL`, `NUXT_CONTACT_EMAIL_2`, `NUXT_FROM_EMAIL`.
3. `NUXT_PUBLIC_SITE_LIVE` is `false` in `netlify.toml`, so the review deploy sends `noindex, nofollow`, an `X-Robots-Tag` header, and `robots.txt` of `Disallow: /`.
4. `public/_redirects` has no domain. Add the client redirect when the production domain is known.

## New client checklist

1. Fill `app/constants/company.ts` (name, site URL, phones, address, email, review URLs).
2. Replace the sample service in `app/constants/services.ts` and `app/pages/services/sample-service.vue`. Copy that page for each additional service.
3. Replace the sample city in `app/constants/service-areas.ts` and `app/pages/service-area/sample-city.vue`. Copy that page for each additional city. `serviceAreaGeoPath` returns `/service-area/${slug}` with no state suffix.
4. Replace `public/images/placeholder.webp` and point image slots at the client images.
5. Set the Netlify environment variables from `.env.example`.
6. When the client site should be indexed, change `NUXT_PUBLIC_SITE_LIVE` in `netlify.toml` from `false` to `true` and rebuild. Add `public/sitemap.xml` at that time. The shell does not ship a sitemap.
```

Remove any sentence that names Edward Home Repair or `edwardhomerepair.com`.

- [ ] **Step 4: Run the scaffold check**

```powershell
node scripts/verify-scaffold.mjs
```

Expected: exit code 0.

- [ ] **Step 5: Build**

```powershell
pnpm install
pnpm build
```

Expected: exit code 0. Then:

```powershell
rg "googletagmanager|leadconnector|msgsndr|BookingCalendar" .output app nuxt.config.ts
```

Expected: no matches under `app` or `nuxt.config.ts`. Ignore a match only if it appears inside a dependency under `.output` from a string that this repo no longer contains; if `rg` matches `nuxt.config.ts` or `app`, the task is not done.

- [ ] **Step 6: Contact and thank-you behavior**

Start `pnpm preview` after the build. In another shell:

```powershell
curl.exe -s -D - -o NUL http://127.0.0.1:3000/robots.txt
```

Expected body includes `Disallow: /` and the status headers include `X-Robots-Tag: noindex, nofollow`.

```powershell
curl.exe -s -o NUL -w "%{http_code} %{redirect_url}" http://127.0.0.1:3000/thank-you
```

Expected: `302` and a redirect URL ending in `/contact`.

```powershell
curl.exe -s -X POST http://127.0.0.1:3000/api/contact -H "Content-Type: application/json" -d "{\"name\":\"A\",\"email\":\"a@example.com\",\"city\":\"C\",\"message\":\"Hi\",\"loadedAt\":0}"
```

Expected: HTTP 500 and a body or status message containing `Email service is not configured.` Use a `loadedAt` of `Date.now() - 5000` so the timing check does not short-circuit to a quiet success. Quiet success is only for the honeypot or a bad `loadedAt`.

- [ ] **Step 7: Commit**

```powershell
git add public/_redirects public/site.webmanifest .env.example README.md scripts/verify-scaffold.mjs nuxt.config.ts
git commit -m "Document the blank Netlify shell and verify it stays noindex."
```

---

## Spec coverage

- Architecture copy, sample routes, dropped widgets: Tasks 3–5
- `NUXT_PUBLIC_SITE_LIVE`, robots, no sitemap, no domain redirects: Tasks 1 and 6
- Blank GTM, Resend, company constants: Tasks 2 and 3
- Empty copy, phone and badge guards, placeholder image: Task 5
- Thank-you cookie and contact errors: Task 4
- README checklist and verification search: Task 6

## Self-review notes

- `isSiteLive` accepts only `true` and `"true"`, matching the spec sentence that any other value means not live.
- `serviceAreaGeoPath` has no `-oh` suffix, so the sample page file `sample-city.vue` matches the helper.
- `gtmSnippet` is omitted so `googletagmanager.com` is not in `nuxt.config.ts` while IDs are blank.
- Live `robots.txt` does not advertise a sitemap, because the shell has no sitemap file.
