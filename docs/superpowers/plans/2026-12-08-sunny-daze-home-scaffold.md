# Sunny Daze Home Scaffold Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the empty contractor shell into a Sunny Daze Tanning review scaffold whose home page is designed and whose other public routes render only the header and footer.

**Architecture:** Keep the Nuxt app shell (`MainHeader`, `NuxtPage`, `MainFooter`). Fill company and service constants, save the live site’s video and photos locally, replace contractor routes with empty salon routes, and rebuild the header, footer, and four home sections in the logo palette.

**Tech Stack:** Nuxt 4, Vue 3, TypeScript, SCSS, pnpm, Nitro. No new dependencies.

## Global Constraints

- `app.vue` still renders `MainHeader`, `NuxtPage`, and `MainFooter`.
- Home copy is the sentences in this plan. Bed copy says several levels of lay-down and stand-up beds.
- Red light copy does not name medical conditions.
- The video and photos are files under `public/`. Runtime requests do not use `wixstatic.com`.
- The header is solid navy. The video fills the hero beneath it.
- `NUXT_PUBLIC_SITE_LIVE` stays false. `companySiteUrl` stays `""`.
- No partner row, no reviews, no contact form, and no new favicon file.
- Placeholder pages set a document title and render an empty `<main>`.
- Call buttons are orange `#FF5904` with white text (`variant="tertiary"`). Free tan buttons are gold `#FD9014` with navy text (`variant="gold"`).
- Phone links use `tel:+12197644000`. The stored `servicePhones[0].tel` value is `+12197644000`.
- `server/api/contact.post.ts` and `server/utils/thank-you-access.ts` stay. No page posts to that route.

**Spec:** `docs/superpowers/specs/2026-12-08-sunny-daze-home-scaffold-design.md`

---

## File map

| Path | Responsibility |
| --- | --- |
| `public/video/hero.mp4` | Muted homepage loop |
| `public/images/hero-poster.jpg` | Hero still, also the video poster |
| `public/images/service-tanning.jpg` | Tanning card photo |
| `public/images/service-sunless.jpg` | Sunless card photo |
| `public/images/service-red-light.jpg` | Red light card photo |
| `public/images/visit.jpg` | Visit section photo |
| `public/images/sunny-daze-logo-new.png` | Header and footer logo (already in the repo) |
| `app/styles/_variables.scss` | Navy, orange, gold, and paper tokens |
| `app/constants/company.ts` | Name, address, phone, email, hours, Instagram |
| `app/constants/services.ts` | Three services for the nav and home cards |
| `app/utils/structured-data.ts` | `BeautySalon` schema |
| `app/components/MainHeader/navItems.ts` | Salon navigation |
| `app/components/MainHeader/MainHeader.vue` | Logo, phone, menu, Free tan |
| `app/components/MainFooter/MainFooter.vue` | Salon footer |
| `app/components/HomeHero.vue` | Video hero |
| `app/components/home/ServicesSection.vue` | Three service cards |
| `app/components/home/VisitSection.vue` | Address, hours, photo |
| `app/components/home/ClosingCta.vue` | Closing band |
| `app/pages/index.vue` | Home composition and meta |
| `app/pages/{services,about,location,free-tan,contact,privacy-policy}` | Empty mains |
| `app/error.vue` | 404 copy and surviving links |

---

### Task 1: Save the Wix video and photos

**Files:**
- Create: `public/video/hero.mp4`
- Create: `public/images/hero-poster.jpg`
- Create: `public/images/service-tanning.jpg`
- Create: `public/images/service-sunless.jpg`
- Create: `public/images/service-red-light.jpg`
- Create: `public/images/visit.jpg`

**Interfaces:**
- Consumes: nothing
- Produces: the six public paths above

- [ ] **Step 1: Write the failing check**

Run:

```powershell
$paths = @(
  "public/video/hero.mp4",
  "public/images/hero-poster.jpg",
  "public/images/service-tanning.jpg",
  "public/images/service-sunless.jpg",
  "public/images/service-red-light.jpg",
  "public/images/visit.jpg"
)
$missing = $paths | Where-Object { -not (Test-Path $_) }
if ($missing) { $missing -join ","; exit 1 }
```

Expected: FAIL, listing the missing paths. `public/images/sunny-daze-logo-new.png` is already present and is not part of this check.

- [ ] **Step 2: Download the six files**

```powershell
New-Item -ItemType Directory -Force -Path public/video | Out-Null
Invoke-WebRequest -UseBasicParsing -Uri "https://video.wixstatic.com/video/11062b_becbbd4d45ef4deaa19f2c5f2f2d325b/1080p/mp4/file.mp4" -OutFile "public/video/hero.mp4"
Invoke-WebRequest -UseBasicParsing -Uri "https://static.wixstatic.com/media/11062b_becbbd4d45ef4deaa19f2c5f2f2d325bf000.jpg" -OutFile "public/images/hero-poster.jpg"
Invoke-WebRequest -UseBasicParsing -Uri "https://static.wixstatic.com/media/11062b_d28b90ca788849eb909f039a3b20aa52f000.jpg" -OutFile "public/images/service-tanning.jpg"
Invoke-WebRequest -UseBasicParsing -Uri "https://static.wixstatic.com/media/11062b_a6d154bfda6d4921baa3cdf6b615a9db~mv2_d_5184_3456_s_4_2.jpg" -OutFile "public/images/service-sunless.jpg"
Invoke-WebRequest -UseBasicParsing -Uri "https://static.wixstatic.com/media/11062b_072948185e7345dd91b126e009855d05~mv2_d_5963_3975_s_4_2.jpg" -OutFile "public/images/service-red-light.jpg"
Invoke-WebRequest -UseBasicParsing -Uri "https://static.wixstatic.com/media/11062b_95d34f15761e4114a57b17823228948ef000.jpg" -OutFile "public/images/visit.jpg"
```

- [ ] **Step 3: Re-run the check and confirm the files are real media**

Run the Step 1 command. Expected: exit code 0.

Then:

```powershell
$mins = @{
  "public/video/hero.mp4" = 1000000
  "public/images/hero-poster.jpg" = 50000
  "public/images/service-tanning.jpg" = 50000
  "public/images/service-sunless.jpg" = 20000
  "public/images/service-red-light.jpg" = 50000
  "public/images/visit.jpg" = 20000
}
foreach ($path in $mins.Keys) {
  $len = (Get-Item $path).Length
  if ($len -lt $mins[$path]) { throw "$path is $len bytes" }
}
$bytes = [System.IO.File]::ReadAllBytes("public/video/hero.mp4")[4..7]
$ftyp = [System.Text.Encoding]::ASCII.GetString($bytes)
if ($ftyp -ne "ftyp") { throw "hero.mp4 is not an mp4 ($ftyp)" }
"ok"
```

Expected: `ok`.

- [ ] **Step 4: Commit**

```powershell
git add public/video/hero.mp4 public/images/hero-poster.jpg public/images/service-tanning.jpg public/images/service-sunless.jpg public/images/service-red-light.jpg public/images/visit.jpg
git commit -m "chore: save Sunny Daze hero video and site photos"
```

---

### Task 2: Switch the palette to the logo colors

**Files:**
- Modify: `app/styles/_variables.scss`
- Modify: `app/app.vue` (`.app` background only)
- Modify: `nuxt.config.ts` (theme-color only)
- Modify: `public/site.webmanifest`

**Interfaces:**
- Consumes: nothing
- Produces: CSS variables `--primary-bg-color` `#0A2040`, `--tertiary-bg-color` `#FF5904`, `--cta-gold-bg` `#FD9014`, `--base-light-bg-color` `#FFF8F1`. `variant="tertiary"` is the orange Call button. `variant="gold"` is the Free tan button.

- [ ] **Step 1: Write the failing check**

```powershell
$vars = Get-Content app/styles/_variables.scss -Raw
if ($vars -notmatch "#0A2040" -or $vars -notmatch "#FF5904" -or $vars -notmatch "#FD9014" -or $vars -notmatch "#FFF8F1") { exit 1 }
"ok"
```

Expected: exit code 1.

- [ ] **Step 2: Replace `app/styles/_variables.scss`**

```scss
:root {
  --primary-bg-color: #0a2040;
  --primary-text-color: #fff;
  --secondary-bg-color: #0a2040;
  --secondary-bg-faded: rgba(10, 32, 64, 0.16);
  --secondary-text-color: #fff;
  --tertiary-bg-color: #ff5904;
  --tertiary-bg-faded: rgba(255, 89, 4, 0.18);
  --tertiary-text-color: #fff;
  --accent-bg-color: #fd9014;
  --accent-text-color: #0a2040;
  --brand-gold-ink: #0a2040;
  --base-dark-bg-color: #0a2040;
  --base-light-bg-color: #fff8f1;
  --cta-gold-bg: #fd9014;
  --cta-gold-bg-hover: #ffb03a;
  --cta-gold-border: #e07e00;
  --cta-gold-text: #0a2040;
  --button-border-radius: 8px;
}
```

- [ ] **Step 3: Point the page background and theme color at those tokens**

In `app/app.vue`, change `.app` to:

```scss
.app {
  background-color: var(--base-light-bg-color);
}
```

In `nuxt.config.ts`, change the theme-color meta to:

```ts
{ name: "theme-color", content: "#0A2040" },
```

Replace `public/site.webmanifest` with:

```json
{
  "name": "Sunny Daze Tanning",
  "short_name": "Sunny Daze Tanning",
  "icons": [
    {
      "src": "/favicon.ico",
      "sizes": "48x48",
      "type": "image/x-icon"
    }
  ],
  "theme_color": "#0A2040",
  "background_color": "#0A2040",
  "display": "standalone"
}
```

Leave `public/favicon.ico` unchanged.

- [ ] **Step 4: Re-run the check**

Run the Step 1 command. Expected: `ok`.

- [ ] **Step 5: Commit**

```powershell
git add app/styles/_variables.scss app/app.vue nuxt.config.ts public/site.webmanifest
git commit -m "style: switch the site palette to the Sunny Daze logo"
```

---

### Task 3: Fill company identity

**Files:**
- Modify: `app/constants/company.ts`

**Interfaces:**
- Consumes: nothing
- Produces:
  - `companyName` = `"Sunny Daze Tanning"`
  - `companySiteUrl` = `""`
  - `companyTagline` = `"A tanning salon in Portage, Indiana."`
  - `companyDescription` = `"Sunny Daze is a tanning salon in Portage, Indiana, with lay-down and stand-up beds, VersaSpa spray tanning, and red light therapy."`
  - `companyEmail` = `"Sunnydtanning2@yahoo.com"`
  - `companyAddress` street `6339 Central Ave`, city `Portage`, state `IN`, postal `46368`
  - `companyAddressMapsUrl` = `"https://www.google.com/maps/search/?api=1&query=6339+Central+Ave+Portage+IN+46368"`
  - `servicePhones[0]`: `{ name: "Sunny Daze Tanning", tel: "+12197644000", display: "(219) 764-4000" }`
  - `servicePhoneHref(phone)` returns `tel:+12197644000`
  - `socialMedia`: `[{ name: "Instagram", url: "https://www.instagram.com/sunny.daze.tanning" }]`
  - `companyHours` and `companyOpeningHours` as written below
  - Review, BBB, and NFRA exports stay empty. `officeBillingPhone` stays `null`.

- [ ] **Step 1: Write the failing check**

```powershell
node --experimental-strip-types --eval "import { companyName, companySiteUrl, companyEmail, companyAddress, servicePhones, servicePhoneHref, socialMedia, companyHours } from './app/constants/company.ts'; const bad = []; if (companyName !== 'Sunny Daze Tanning') bad.push('name'); if (companySiteUrl !== '') bad.push('url'); if (companyEmail !== 'Sunnydtanning2@yahoo.com') bad.push('email'); if (companyAddress.postalCode !== '46368') bad.push('zip'); if (servicePhones[0]?.tel !== '+12197644000') bad.push('tel'); if (servicePhoneHref(servicePhones[0]) !== 'tel:+12197644000') bad.push('href'); if (socialMedia[0]?.url !== 'https://www.instagram.com/sunny.daze.tanning') bad.push('ig'); if (companyHours.length !== 3) bad.push('hours'); if (bad.length) { console.error(bad.join(',')); process.exit(1); }"
```

Expected: FAIL because `servicePhoneHref` or `companyHours` is not exported.

- [ ] **Step 2: Update the identity exports in `app/constants/company.ts`**

Set the existing exports to the values in the Interfaces block. Add this after `servicePhones`:

```ts
export function servicePhoneHref(phone: ServicePhone): string {
  return `tel:${phone.tel}`;
}
```

Add this after `companyAddressMapsUrl`:

```ts
export interface CompanyHour {
  days: string;
  hours: string;
  lastTan: string;
}

export const companyHours: readonly CompanyHour[] = [
  {
    days: "Monday–Friday",
    hours: "9:00 a.m.–7:00 p.m.",
    lastTan: "6:45 p.m.",
  },
  {
    days: "Saturday",
    hours: "9:00 a.m.–4:00 p.m.",
    lastTan: "3:45 p.m.",
  },
  {
    days: "Sunday",
    hours: "10:00 a.m.–3:00 p.m.",
    lastTan: "2:45 p.m.",
  },
];

export const companyOpeningHours = [
  {
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
    ],
    opens: "09:00",
    closes: "19:00",
  },
  { dayOfWeek: ["Saturday"], opens: "09:00", closes: "16:00" },
  { dayOfWeek: ["Sunday"], opens: "10:00", closes: "15:00" },
] as const;
```

`companyAddressLines` and `companyAddressSingleLine` already derive from `companyAddress`. Do not hand-write those strings.

- [ ] **Step 3: Re-run the check**

Run the Step 1 command. Expected: exit code 0 and no output.

- [ ] **Step 4: Commit**

```powershell
git add app/constants/company.ts
git commit -m "feat: fill Sunny Daze company identity and hours"
```

---

### Task 4: Replace contractor routes with salon placeholders

**Files:**
- Modify: `app/constants/services.ts`
- Modify: `app/utils/structured-data.ts`
- Modify: `app/components/IconLinkCard.vue`
- Modify: `app/components/PageCta.vue`
- Modify: `nuxt.config.ts` (`routeRules` only)
- Create: `app/pages/services/tanning.vue`
- Create: `app/pages/services/sunless-tanning.vue`
- Create: `app/pages/services/red-light-therapy.vue`
- Create: `app/pages/location.vue`
- Create: `app/pages/free-tan.vue`
- Modify: `app/pages/services/index.vue`
- Modify: `app/pages/about.vue`
- Modify: `app/pages/contact.vue`
- Modify: `app/pages/privacy-policy.vue`
- Delete: `app/pages/faqs.vue`
- Delete: `app/pages/free-estimate.vue`
- Delete: `app/pages/thank-you.vue`
- Delete: `app/pages/service-area/index.vue`
- Delete: `app/pages/service-area/sample-city.vue`
- Delete: `app/pages/services/sample-service.vue`
- Delete: `server/middleware/thank-you-guard.ts`
- Delete: `app/constants/service-areas.ts`
- Delete: `app/constants/faqs.ts`
- Delete: `app/constants/testimonials.ts`
- Delete: `app/constants/service-icons.ts`
- Delete: `app/components/home/BenefitsSection.vue`
- Delete: `app/components/home/ProcessSection.vue`
- Delete: `app/components/home/ServiceAreaSection.vue`
- Delete: `app/components/home/ReviewsSection.vue`
- Delete: `app/components/BenefitsSection.vue`
- Delete: `app/components/GeoCityPage.vue`
- Delete: `app/components/GeoPageContent.vue`

**Interfaces:**
- Consumes: `companyOpeningHours`, `companyDescription`, `companySiteUrl`, `companyName`, `companyEmail`, `companyAddress`, `servicePhones`, `socialMedia` from Task 3
- Produces: `siteServices` with `name`, `slug`, `path`, `summary`, `image`, `imageAlt`. `getSiteService(slug)`. `buildBusinessSchema()` `@type` is `BeautySalon`. `homeServicesByGroup`, `buildServiceAreaPageSchema`, and `serviceAreas` are gone.

Do this task in one pass. Changing `services.ts` before deleting the old pages leaves the typecheck broken.

- [ ] **Step 1: Write the failing check**

```powershell
node --experimental-strip-types --eval "import { siteServices } from './app/constants/services.ts'; const slugs = siteServices.map((s) => s.slug).join(','); if (slugs !== 'tanning,sunless-tanning,red-light-therapy') { console.error(slugs); process.exit(1); }"
```

Expected: FAIL. The only slug is `sample-service`.

- [ ] **Step 2: Replace `app/constants/services.ts`**

```ts
export interface SiteService {
  name: string;
  slug: string;
  path: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export const siteServices: readonly SiteService[] = [
  {
    name: "Tanning beds",
    slug: "tanning",
    path: "/services/tanning",
    summary:
      "Sunny Daze has several levels of lay-down and stand-up beds. A tanning specialist can walk you through the equipment and help you start a plan.",
    image: "/images/service-tanning.jpg",
    imageAlt: "Turquoise ocean under a bright sky with white clouds",
  },
  {
    name: "Sunless tanning",
    slug: "sunless-tanning",
    path: "/services/sunless-tanning",
    summary:
      "The VersaSpa spray tan takes a few minutes and skips the UV. You can go light or deeper, including a clear solution that will not stain your clothes.",
    image: "/images/service-sunless.jpg",
    imageAlt: "Blue sky with scattered white clouds",
  },
  {
    name: "Red light therapy",
    slug: "red-light-therapy",
    path: "/services/red-light-therapy",
    summary:
      "Red light sessions use red and near-infrared light, with no UV. It sits alongside the tanning menu for people who want time on their skin without a bed.",
    image: "/images/service-red-light.jpg",
    imageAlt: "Clear turquoise water along a rocky shore under a pale sky",
  },
];

export function getSiteService(slug: string): SiteService | undefined {
  return siteServices.find((service) => service.slug === slug);
}
```

- [ ] **Step 3: Replace the business schema**

Replace `app/utils/structured-data.ts` with:

```ts
import {
  companyAddress,
  companyDescription,
  companyEmail,
  companyName,
  companyOpeningHours,
  companySiteUrl,
  googleReviewUrl,
  servicePhones,
  socialMedia,
  thumbtackProfileUrl,
  yelpProfileUrl,
} from "~/constants/company";
import { siteServices } from "~/constants/services";

export const businessId = `${companySiteUrl}/#business`;

const portage = {
  "@type": "City" as const,
  name: "Portage",
  containedInPlace: {
    "@type": "State" as const,
    name: companyAddress.state,
  },
};

export function absoluteUrl(path: string): string {
  return `${companySiteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.to ? { item: absoluteUrl(item.to) } : {}),
    })),
  };
}

export function buildBusinessSchema() {
  const primaryPhone = servicePhones[0];
  const logoUrl = `${companySiteUrl}/images/sunny-daze-logo-new.png`;
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": businessId,
    name: companyName,
    description: companyDescription,
    url: companySiteUrl,
    image: logoUrl,
    logo: { "@type": "ImageObject", url: logoUrl },
    telephone: primaryPhone?.tel.replace("tel:", "") ?? "",
    ...(companyEmail ? { email: companyEmail } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: companyAddress.streetLine1,
      addressLocality: companyAddress.city,
      addressRegion: companyAddress.state,
      postalCode: companyAddress.postalCode,
      addressCountry: "US",
    },
    areaServed: portage,
    openingHoursSpecification: companyOpeningHours.map((row) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: row.dayOfWeek.map((day) => `https://schema.org/${day}`),
      opens: row.opens,
      closes: row.closes,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: siteServices.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          url: absoluteUrl(service.path),
        },
      })),
    },
    sameAs: [
      ...socialMedia.map((entry) => entry.url),
      thumbtackProfileUrl,
      yelpProfileUrl,
      googleReviewUrl,
    ].filter((url) => url !== ""),
  };
}

export function buildServiceSchema(path: string, description: string) {
  const service = siteServices.find((entry) => entry.path === path);
  if (!service) {
    throw new Error(`No service schema for ${path}`);
  }

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: description || service.summary,
    url: absoluteUrl(path),
    provider: { "@id": businessId },
    areaServed: portage,
  };
}

export function jsonLdScript(schema: Record<string, unknown>): string {
  return JSON.stringify(schema);
}
```

- [ ] **Step 4: Stop leftover components from importing deleted modules**

In `app/components/IconLinkCard.vue`, remove the `getServiceIllustration` import and the `illustrationSrc` computed. Remove the template block that renders `icon-link-card__illustration`. Leave the `icon` prop path in place.

In `app/components/PageCta.vue`, change the default `buttonTo` from `"/free-estimate"` to `"/contact"`, and change `:href="phone.tel"` to `:href="servicePhoneHref(phone)"`. Import `servicePhoneHref` from `~/constants/company`.

- [ ] **Step 5: Delete contractor routes, schema inputs, and the thank-you guard**

```powershell
Remove-Item -Force app/pages/faqs.vue, app/pages/free-estimate.vue, app/pages/thank-you.vue, app/pages/services/sample-service.vue, app/pages/service-area/index.vue, app/pages/service-area/sample-city.vue, server/middleware/thank-you-guard.ts, app/constants/service-areas.ts, app/constants/faqs.ts, app/constants/testimonials.ts, app/constants/service-icons.ts, app/components/home/BenefitsSection.vue, app/components/home/ProcessSection.vue, app/components/home/ServiceAreaSection.vue, app/components/home/ReviewsSection.vue, app/components/BenefitsSection.vue, app/components/GeoCityPage.vue, app/components/GeoPageContent.vue
```

Remove the empty `app/pages/service-area` directory if it remains.

In `nuxt.config.ts`, delete the `"/thank-you"` key from `routeRules`. The remaining value is only the `allowSearchIndexing` spread.

- [ ] **Step 6: Add the empty pages**

Each file is only a title and an empty main. Write all nine.

`app/pages/services/index.vue`:

```vue
<script setup lang="ts">
useHead({ title: "Services | Sunny Daze Tanning" });
</script>

<template>
  <main />
</template>
```

`app/pages/services/tanning.vue`:

```vue
<script setup lang="ts">
useHead({ title: "Tanning Beds | Sunny Daze Tanning" });
</script>

<template>
  <main />
</template>
```

`app/pages/services/sunless-tanning.vue`:

```vue
<script setup lang="ts">
useHead({ title: "Sunless Tanning | Sunny Daze Tanning" });
</script>

<template>
  <main />
</template>
```

`app/pages/services/red-light-therapy.vue`:

```vue
<script setup lang="ts">
useHead({ title: "Red Light Therapy | Sunny Daze Tanning" });
</script>

<template>
  <main />
</template>
```

`app/pages/about.vue`:

```vue
<script setup lang="ts">
useHead({ title: "About | Sunny Daze Tanning" });
</script>

<template>
  <main />
</template>
```

`app/pages/location.vue`:

```vue
<script setup lang="ts">
useHead({ title: "Location | Sunny Daze Tanning" });
</script>

<template>
  <main />
</template>
```

`app/pages/free-tan.vue`:

```vue
<script setup lang="ts">
useHead({ title: "Free Tan | Sunny Daze Tanning" });
</script>

<template>
  <main />
</template>
```

`app/pages/contact.vue`:

```vue
<script setup lang="ts">
useHead({ title: "Contact | Sunny Daze Tanning" });
</script>

<template>
  <main />
</template>
```

`app/pages/privacy-policy.vue`:

```vue
<script setup lang="ts">
useHead({ title: "Privacy Policy | Sunny Daze Tanning" });
</script>

<template>
  <main />
</template>
```

Replace the existing about, contact, privacy, and services index files completely. Do not leave their old templates, styles, or schema scripts.

- [ ] **Step 7: Point the home services section at the new catalog**

Replace `app/components/home/ServicesSection.vue` with this compiling stand-in. Task 6 replaces it with the designed cards.

```vue
<script setup lang="ts">
import { siteServices } from "~/constants/services";
</script>

<template>
  <section>
    <p v-for="service in siteServices" :key="service.path">{{ service.name }}</p>
  </section>
</template>
```

- [ ] **Step 8: Re-run the service check and typecheck**

Run the Step 1 command. Expected: exit code 0.

```powershell
pnpm typecheck
```

Expected: exit code 0. If a remaining file still imports `service-areas`, `faqs`, `testimonials`, `service-icons`, `homeServicesByGroup`, or `buildServiceAreaPageSchema`, update or delete that file before continuing.

- [ ] **Step 9: Commit**

```powershell
git add app/constants/services.ts app/utils/structured-data.ts app/components/IconLinkCard.vue app/components/PageCta.vue app/components/home/ServicesSection.vue app/pages nuxt.config.ts server/middleware app/constants app/components
git commit -m "feat: replace contractor routes with Sunny Daze placeholders"
```

---

### Task 5: Salon header, footer, and 404

**Files:**
- Modify: `app/components/MainHeader/navItems.ts`
- Modify: `app/components/MainHeader/MainHeader.vue`
- Modify: `app/components/MainFooter/MainFooter.vue`
- Modify: `app/error.vue`

**Interfaces:**
- Consumes: `siteServices`, `companyName`, `companyTagline`, `companyHours`, `companyEmail`, `companyAddressLines`, `companyAddressMapsUrl`, `firstServicePhone`, `servicePhoneHref`, `socialMedia`
- Produces: header links Home, Services (dropdown of `siteServices`), About, Location; a phone link; a Free tan button to `/free-tan`. Footer links Home, Services, the three services, About, Location, Free tan, Contact, Privacy.

- [ ] **Step 1: Write the failing check**

```powershell
$nav = Get-Content app/components/MainHeader/navItems.ts -Raw
if ($nav -match "service-area" -or $nav -match "faqs" -or $nav -notmatch "/location") { exit 1 }
"ok"
```

Expected: exit code 1.

- [ ] **Step 2: Replace `app/components/MainHeader/navItems.ts`**

```ts
import type { NavItem } from "~/types";
import { siteServices } from "~/constants/services";

export const navItems: NavItem[] = [
  { kind: "link", label: "Home", to: "/" },
  {
    kind: "dropdown",
    id: "services",
    label: "Services",
    to: "/services",
    children: siteServices.map((service) => ({
      label: service.name,
      to: service.path,
    })),
  },
  { kind: "link", label: "About", to: "/about" },
  { kind: "link", label: "Location", to: "/location" },
];
```

- [ ] **Step 3: Update the header bar**

Keep the existing menu script, the 1200px breakpoint, and `MainHeaderNav`. In the template, use the logo at `/images/sunny-daze-logo-new.png` with `width="2172"` and `height="724"`, alt `companyName`.

Bar contents, in this DOM order: brand link, phone link, menu button, backdrop, `nav`. The `nav` contains `MainHeaderNav` and:

```vue
<AppButton class="header-free" to="/free-tan" variant="gold">Free tan</AppButton>
```

Phone link, shown on every width:

```vue
<a
  v-if="phone"
  class="header-phone"
  :href="servicePhoneHref(phone)"
  :aria-label="`Call ${phone.display}`"
>
  <AppIcon name="phone" aria-hidden="true" />
  <span class="header-phone__number">{{ phone.display }}</span>
</a>
```

Import `firstServicePhone` and `servicePhoneHref`. `const phone = firstServicePhone()`.

CSS:

- `.header` background `#0A2040`.
- `.header-bar` stays a flex row, `align-items: center`.
- From the `xl` breakpoint up, visual order is brand, nav, phone, and the Free tan button is the last item inside the nav. Hide `.header-phone__number` below `xl` so the bar shows the icon only. The menu button stays hidden from `xl` up, as it is now.
- `.header-phone` is white, no underline, inline-flex, gap `0.4rem`.
- Do not add Free tan to `navItems`. It lives only as the gold button, which is inside the mobile drawer because it is inside `nav`.

- [ ] **Step 4: Replace `app/components/MainFooter/MainFooter.vue`**

Replace the file. Do not render BBB, NFRA, Thumbtack, Yelp, or Google badges. Do not import `MainFooterBottom`.

```vue
<script setup lang="ts">
import {
  companyAddressLines,
  companyAddressMapsUrl,
  companyEmail,
  companyHours,
  companyName,
  companyTagline,
  firstServicePhone,
  servicePhoneHref,
  socialMedia,
} from "~/constants/company";
import { siteServices } from "~/constants/services";

const phone = firstServicePhone();
const instagram = socialMedia.find((item) => item.name === "Instagram");

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  ...siteServices.map((service) => ({
    label: service.name,
    to: service.path,
  })),
  { label: "About", to: "/about" },
  { label: "Location", to: "/location" },
  { label: "Free tan", to: "/free-tan" },
  { label: "Contact", to: "/contact" },
  { label: "Privacy", to: "/privacy-policy" },
];
</script>

<template>
  <footer class="footer">
    <AppContainer>
      <div class="footer-grid">
        <div>
          <RouterLink to="/" class="footer-logo">
            <img
              src="/images/sunny-daze-logo-new.png"
              :alt="companyName"
              width="2172"
              height="724"
            />
          </RouterLink>
          <p class="footer-tagline">{{ companyTagline }}</p>
        </div>
        <nav aria-label="Footer">
          <ul class="footer-links">
            <li v-for="link in footerLinks" :key="link.to">
              <RouterLink :to="link.to">{{ link.label }}</RouterLink>
            </li>
          </ul>
        </nav>
        <div>
          <a :href="companyAddressMapsUrl">
            <span v-for="line in companyAddressLines" :key="line">{{ line }}</span>
          </a>
          <a v-if="phone" :href="servicePhoneHref(phone)">{{ phone.display }}</a>
          <a :href="`mailto:${companyEmail}`">{{ companyEmail }}</a>
          <ul class="footer-hours">
            <li v-for="row in companyHours" :key="row.days">
              {{ row.days }}: {{ row.hours }}. Last tan {{ row.lastTan }}.
            </li>
          </ul>
          <a
            v-if="instagram"
            :href="instagram.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </div>
      </div>
    </AppContainer>
  </footer>
</template>
```

Style the footer with background `#0A2040`, white text, the logo at about `4.5rem` tall, and a single column below the `md` breakpoint. Address lines stack. Links have no underline except on hover.

Give each address line `display: block`. The maps anchor must not open a new tab.

- [ ] **Step 5: Update the 404 page**

In `app/error.vue`:

- `heading` returns `"Page not found"` when `isNotFound` is true.
- `lead` returns `"That page is not on this site."` when `isNotFound` is true.
- Bind the empty `<h2 id="missing-heading" class="title">` to `{{ heading }}`.
- `helpfulLinks` is Home `/`, Services `/services`, Location `/location`, Contact `/contact`.
- The phone button `:href` is `servicePhoneHref(phone)`. Import that function.

- [ ] **Step 6: Re-run the check and typecheck**

Run the Step 1 command. Expected: `ok`.

```powershell
pnpm typecheck
```

Expected: exit code 0.

- [ ] **Step 7: Commit**

```powershell
git add app/components/MainHeader/navItems.ts app/components/MainHeader/MainHeader.vue app/components/MainFooter/MainFooter.vue app/error.vue
git commit -m "feat: add the Sunny Daze header, footer, and 404 links"
```

---

### Task 6: Build the home page

**Files:**
- Modify: `app/pages/index.vue`
- Modify: `app/components/HomeHero.vue`
- Modify: `app/components/home/ServicesSection.vue`
- Modify: `app/components/home/ClosingCta.vue`
- Create: `app/components/home/VisitSection.vue`
- Delete: `app/components/home/SectionHeading.vue` if nothing imports it after the services rewrite

**Interfaces:**
- Consumes: `siteServices`, `firstServicePhone`, `servicePhoneHref`, `companyHours`, `companyEmail`, `companyAddressSingleLine`, `companyAddressMapsUrl`
- Produces: home sections `HomeHero`, `HomeServicesSection`, `HomeVisitSection`, `HomeClosingCta`

- [ ] **Step 1: Write the failing check**

```powershell
$index = Get-Content app/pages/index.vue -Raw
$hero = Get-Content app/components/HomeHero.vue -Raw
if ($index -notmatch "HomeVisitSection") { exit 1 }
if ($hero -notmatch "A Portage salon for every kind of tan") { exit 1 }
if ($hero -notmatch "hero.mp4") { exit 1 }
"ok"
```

Expected: exit code 1.

- [ ] **Step 2: Replace `app/pages/index.vue`**

```vue
<script setup lang="ts">
const title = "Sunny Daze Tanning | Portage, Indiana";
const description =
  "Sunny Daze is a tanning salon in Portage, Indiana, with lay-down and stand-up beds, VersaSpa spray tanning, and red light therapy.";

useHead({
  title,
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ],
  link: [{ rel: "canonical", href: "/" }],
});
</script>

<template>
  <main class="home-page">
    <HomeHero />
    <HomeServicesSection />
    <HomeVisitSection />
    <HomeClosingCta />
  </main>
</template>

<style lang="scss" scoped>
.home-page {
  width: 100%;
}
</style>
```

- [ ] **Step 3: Replace `app/components/HomeHero.vue`**

The section is at least `100svh`. The poster image is always rendered with `alt=""` and `aria-hidden="true"`. The video mounts only when reduced motion is off and the element has not fired `error`.

```vue
<script setup lang="ts">
import { firstServicePhone, servicePhoneHref } from "~/constants/company";

const phone = firstServicePhone();
const reduceMotion = ref(false);
const videoFailed = ref(false);
const showVideo = computed(() => !reduceMotion.value && !videoFailed.value);

onMounted(() => {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sync = () => {
    reduceMotion.value = media.matches;
  };
  sync();
  media.addEventListener("change", sync);
  onUnmounted(() => media.removeEventListener("change", sync));
});
</script>

<template>
  <section class="home-hero" aria-labelledby="home-hero-heading">
    <div class="home-hero__media" aria-hidden="true">
      <img
        class="home-hero__poster"
        src="/images/hero-poster.jpg"
        alt=""
      />
      <video
        v-if="showVideo"
        class="home-hero__video"
        autoplay
        muted
        loop
        playsinline
        poster="/images/hero-poster.jpg"
        @error="videoFailed = true"
      >
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div class="home-hero__scrim"></div>
    </div>
    <AppContainer>
      <div class="home-hero__copy">
        <p class="home-hero__eyebrow">Portage, Indiana</p>
        <h1 id="home-hero-heading">A Portage salon for every kind of tan</h1>
        <p>
          Sunny Daze has lay-down and stand-up beds at several levels, a
          VersaSpa spray tan, and red light therapy. Stop in on Central
          Avenue, or call and we'll help you pick a place to start.
        </p>
        <div class="home-hero__actions">
          <AppButton
            v-if="phone"
            :href="servicePhoneHref(phone)"
            variant="tertiary"
            raised
          >
            Call {{ phone.display }}
          </AppButton>
          <AppButton to="/free-tan" variant="gold" raised>Free tan</AppButton>
        </div>
      </div>
    </AppContainer>
  </section>
</template>
```

Copy the hero body sentence from the spec verbatim, including the apostrophe.

Append this style block to `HomeHero.vue`. Do not render review badges.

```vue
<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-hero {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 100svh;
  color: #fff;
}

.home-hero__media {
  position: absolute;
  inset: 0;
}

.home-hero__poster,
.home-hero__video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.home-hero__scrim {
  position: absolute;
  inset: 0;
  background: rgba(10, 32, 64, 0.55);
}

.home-hero__copy {
  position: relative;
  z-index: 1;
  padding: 4rem 0;
  max-width: 40rem;
}

.home-hero__eyebrow {
  margin: 0 0 0.5rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.home-hero h1 {
  margin: 0 0 1rem;
  font-size: clamp(2.2rem, 5vw, 4rem);
  line-height: 1.05;
}

.home-hero__actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1.5rem;

  @include r.up(md) {
    flex-direction: row;
    flex-wrap: wrap;
  }
}
</style>
```

- [ ] **Step 4: Replace `app/components/home/ServicesSection.vue`**

```vue
<script setup lang="ts">
import { siteServices } from "~/constants/services";

const linkLabel: Record<string, string> = {
  tanning: "See tanning",
  "sunless-tanning": "See sunless tanning",
  "red-light-therapy": "See red light therapy",
};
</script>

<template>
  <section class="home-services" aria-labelledby="home-services-heading">
    <AppContainer>
      <h2 id="home-services-heading">Three ways to glow</h2>
      <p>
        Pick a bed, a spray tan, or a red light session. The staff can help
        you choose on your first visit.
      </p>
      <ul class="home-services__grid">
        <li v-for="service in siteServices" :key="service.path">
          <article>
            <img
              :src="service.image"
              :alt="service.imageAlt"
              loading="lazy"
            />
            <h3>{{ service.name }}</h3>
            <p>{{ service.summary }}</p>
            <NuxtLink :to="service.path">{{ linkLabel[service.slug] }}</NuxtLink>
          </article>
        </li>
      </ul>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-services {
  background: var(--base-light-bg-color);
  padding: 4rem 0;
  color: var(--primary-bg-color);
}

.home-services__grid {
  display: grid;
  gap: 1.5rem;
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;

  @include r.up(lg) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.home-services img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}
</style>
```

Delete `app/components/home/SectionHeading.vue`. Nothing imports it after this replacement.

- [ ] **Step 5: Create `app/components/home/VisitSection.vue`**

```vue
<script setup lang="ts">
import {
  companyAddressMapsUrl,
  companyAddressSingleLine,
  companyEmail,
  companyHours,
  firstServicePhone,
  servicePhoneHref,
} from "~/constants/company";

const phone = firstServicePhone();
</script>

<template>
  <section class="home-visit" aria-labelledby="home-visit-heading">
    <AppContainer>
      <div class="home-visit__grid">
        <img
          src="/images/visit.jpg"
          alt="Calm turquoise water under a pale sky"
        />
        <div>
          <h2 id="home-visit-heading">Visit the salon</h2>
          <a :href="companyAddressMapsUrl">{{ companyAddressSingleLine }}</a>
          <a v-if="phone" :href="servicePhoneHref(phone)">{{ phone.display }}</a>
          <a :href="`mailto:${companyEmail}`">{{ companyEmail }}</a>
          <ul>
            <li v-for="row in companyHours" :key="row.days">
              {{ row.days }}: {{ row.hours }}. Last tan {{ row.lastTan }}.
            </li>
          </ul>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-visit {
  padding: 4rem 0;
  color: var(--primary-bg-color);
}

.home-visit__grid {
  display: grid;
  gap: 1.5rem;

  @include r.up(md) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
  }
}

.home-visit img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.home-visit a,
.home-visit li {
  display: block;
  margin-top: 0.75rem;
}
</style>
```

- [ ] **Step 6: Replace `app/components/home/ClosingCta.vue`**

```vue
<script setup lang="ts">
import { firstServicePhone, servicePhoneHref } from "~/constants/company";

const phone = firstServicePhone();
</script>

<template>
  <section class="home-close" aria-labelledby="home-close-heading">
    <AppContainer>
      <h2 id="home-close-heading">Walk-ins are welcome</h2>
      <p>Come by during salon hours. The last tan starts 15 minutes before close.</p>
      <div class="home-close__actions">
        <AppButton
          v-if="phone"
          :href="servicePhoneHref(phone)"
          variant="tertiary"
          raised
        >
          Call {{ phone.display }}
        </AppButton>
        <AppButton to="/free-tan" variant="gold" raised>Free tan</AppButton>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-close {
  background: #0a2040;
  color: #fff;
  padding: 4rem 0;
}

.home-close__actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1.5rem;

  @include r.up(md) {
    flex-direction: row;
  }
}
</style>
```

- [ ] **Step 7: Re-run the check and typecheck**

Run the Step 1 check. Expected: `ok`.

```powershell
pnpm typecheck
```

Expected: exit code 0.

- [ ] **Step 8: Commit**

```powershell
git add app/pages/index.vue app/components/HomeHero.vue app/components/home/ServicesSection.vue app/components/home/VisitSection.vue app/components/home/ClosingCta.vue
git add -u app/components/home/SectionHeading.vue
git commit -m "feat: design the Sunny Daze home page"
```

If `SectionHeading.vue` was not deleted, omit the second `git add`.

---

### Task 7: README and full verification

**Files:**
- Modify: `README.md`

**Interfaces:**
- Consumes: the routes and behavior from Tasks 1–6
- Produces: a README that describes this scaffold

- [ ] **Step 1: Replace the new-client checklist**

Replace the `## New client checklist` section at the end of `README.md` with:

```markdown
## Sunny Daze scaffold

This repo is the Sunny Daze Tanning review scaffold. The home page is the only designed page. Services, About, Location, Free tan, Contact, and Privacy render the header and footer only.

Search indexing stays off while `NUXT_PUBLIC_SITE_LIVE` is not `true`. Change that value in `netlify.toml` only for a real launch, then rebuild.
```

Leave the Setup, Development, Icons, and Production sections above it.

- [ ] **Step 2: Confirm source does not point at Wix or deleted routes**

```powershell
$hits = rg -n "wixstatic|free-estimate|/service-area|/faqs|sample-service" app server nuxt.config.ts public/site.webmanifest
if ($hits) { $hits; exit 1 }
"ok"
```

Expected: `ok`. `rg` writes no matches and exits 1 on its own; run it so a match fails the step, and an empty result plus the explicit `ok` passes. If `rg` is unavailable, use the Grep tool with the same pattern and fail the step if any hit is in those paths.

- [ ] **Step 3: Typecheck and build**

```powershell
pnpm typecheck
pnpm build
```

Expected: both exit 0.

- [ ] **Step 4: Check the running home page**

Start `pnpm preview` and open `/`.

Confirm:

- The hero video element has `muted`, `loop`, `playsinline`, and a source `/video/hero.mp4`. It stays inside the hero, not fixed over the services section.
- The poster image is present.
- Call links are `tel:+12197644000`. Free tan links go to `/free-tan`.
- Home, Services, Tanning beds, Sunless tanning, Red light therapy, About, Location, Free tan, Contact, and Privacy show the header and footer. The non-home routes have an empty `main`.
- `/faqs`, `/free-estimate`, `/service-area`, `/services/sample-service`, and `/thank-you` show the heading `Page not found`.
- The mobile menu at a viewport under 1200px opens and closes after a link click. The page underneath scrolls again.
- With `prefers-reduced-motion: reduce` emulated, the hero has no `video` element.
- The home document contains `noindex`. The home document does not contain `wixstatic`.

- [ ] **Step 5: Commit**

```powershell
git add README.md
git commit -m "docs: describe the Sunny Daze review scaffold"
```

---

## Self-review notes

Spec coverage is Tasks 1–7: media, palette, identity, routes and schema, chrome, home, README, and the verification list. Placeholder pages are empty. The contact API stays unwired. Indexing flags are untouched.
