# Client site scaffold

Date: 2026-12-04

`staging-1` becomes a sanitized clone of the Edward Home Repair site architecture. The result is a Netlify-ready demo shell: the same page structure and components, with no company identity, blank tracking and API values, and search indexing off.

## Decisions

- Empty shell. Visible marketing copy is empty strings. The site does not describe a real business.
- One sample service page and one sample city page, plus the shared pages. Extra Edward service and city routes are not copied.
- Booking calendar, LeadConnector chat, and the external tracking script are omitted.
- City route is `/service-area/sample-city`. The slug lives on the city constant. The filename does not include a state abbreviation.
- `NUXT_PUBLIC_SITE_LIVE` defaults to not live. A review deploy stays `noindex`.
- No sitemap file. `public/_redirects` contains no domains.

## Architecture

Replace this repo’s older starter with Edward’s Nuxt 4 app: pages, shared components, styles, fonts, icons, plugins, types, contact API, thank-you guard, spam guard, and Netlify build settings. Dependencies follow Edward’s `package.json`.

Do not copy Edward’s `.env`, photos, logo, favicons, sitemap, domain redirects, booking widget, chat widget, or tracking script.

### Indexing

`NUXT_PUBLIC_SITE_LIVE` maps to `runtimeConfig.public.siteLive`. Unset, empty, or any value other than true means the site is not live.

While not live:

- The SEO plugin sets `noindex, nofollow`.
- Server middleware sends `X-Robots-Tag: noindex, nofollow`.
- The server route `server/routes/robots.txt.ts` returns `Disallow: /`.
- `public/robots.txt` is removed so the static file cannot override that route. The route is prerendered.

`netlify.toml` sets `NUXT_PUBLIC_SITE_LIVE` to `false` under `[context.production.environment]`. A client launch changes that value to `true` and rebuilds. There is no `public/sitemap.xml`.

### Secrets and identity

Google Tag Manager agency and client IDs are `""`. Snippets are emitted only when an ID matches `GTM-…`.

Resend API key, contact recipients, and from-address stay empty strings in runtime config. Real values come only from Netlify environment variables. No `.env` is committed. Add `.env.example` with those keys blank.

`company.ts` keeps Edward’s exports. Name, phones, address, email, site URL, and review-profile URLs are empty. `servicePhones` is an empty array. `officeBillingPhone` is null. `socialMedia` is an empty array.

## Pages and components

### Routes

| Route | Role |
| --- | --- |
| `/` | Home section stack: hero, services, benefits, process, service area, reviews, closing call to action |
| `/about` | About layout with empty copy |
| `/services` | Services index driven by `siteServices` |
| `/services/sample-service` | One service page using the service section stack |
| `/service-area` | Service-area index |
| `/service-area/sample-city` | Thin page that loads the sample city and renders `GeoCityPage` |
| `/contact` | Contact form |
| `/free-estimate` | Estimate layout without a calendar |
| `/faqs` | FAQ page |
| `/privacy-policy` | Privacy page |
| `/thank-you` | Post-submit page, cookie-gated |

`services/sample-service.vue` uses the service section stack: subpage hero, split content, signs, solutions, FAQs, and page call to action. Headings, body copy, and list props are empty.

`service-area/sample-city.vue` reads the city constant and renders `GeoCityPage`.

The free-estimate page keeps its layout and does not render `BookingCalendar`. The heading that only introduced the calendar is removed with it. `BookingCalendar` is not part of the shell. `ServiceSkeletonPage` is unused in Edward and is not copied.

### Copy

Marketing sentences stay in the Vue file where Edward put them, as empty strings. Identity stays in constants.

`services.ts` has one service: slug `sample-service`, path `/services/sample-service`, and empty name, summary, symptom, and detail.

`service-areas.ts` has one city: slug `sample-city`, and empty name, county, nearby cities, and blurbs.

FAQs and testimonials are empty arrays. The reviews section stays hidden when there are no testimonials.

City page titles and breadcrumbs use the city fields only. Structured data takes the state from the company address, which is empty.

### Empty-field guards

Phone controls render only when `servicePhones` has an entry. Thumbtack, Yelp, Google, BBB, and NFRA links and badges render only when the matching URL is non-empty. An empty phone list does not throw. A blank profile URL does not become a link.

### Media

Every image slot points at `public/images/placeholder.webp`, including logo, heroes, service photo, about photos, and the social image. Alt text on those images is empty. The file is a neutral graphic with no logo and no photography. `public/images/indiana_outdoors_bg.webp` is removed. Favicon links in the document head point only at files that exist in `public`, starting from the existing generic `favicon.ico`. `site.webmanifest` keeps `name` and `short_name` empty, and its icon list includes only files that exist. Edward’s branded favicon and image files are not copied. Styles, fonts, and icons stay as the shared visual system.

## Data flow and error handling

Pages read `company.ts`, `services.ts`, and `service-areas.ts`. `absoluteUrl` builds from `companySiteUrl`. That value is `""`, so canonicals are path-only until a client sets a domain. `nuxt.config` must tolerate an empty site URL and must not call `new URL` on it.

Tag manager snippets are added only for IDs that match `GTM-…`. Both IDs start blank, so the review site loads no tag manager, chat, or tracking script.

### Contact form

`POST /api/contact` keeps the current behavior:

- Honeypot or bad timing returns a quiet success and does not send mail.
- Rate limiting returns 429.
- Missing required fields return 400.
- A blank Resend key or a blank recipient returns 500 with status message `Email service is not configured.` The form shows that message.
- A configured key and recipient send through Resend, then grant thank-you access. When `fromEmail` and `companyName` are both empty, the from-address is `Site <onboarding@resend.dev>`.

### Thank-you page

The cookie name is `site_thanks`. The signing secret string is `site-thank-you-v1`. A GET or HEAD of `/thank-you` with no valid cookie redirects to `/contact`. The thank-you route stays `noindex` and `Cache-Control: private, no-store`.

### Redirects

`public/_redirects` has no hostnames. There is no sitemap.

## Verification

- `pnpm install` and `pnpm build` succeed.
- A search of `app`, `server`, `public`, `nuxt.config.ts`, `netlify.toml`, `app.html`, and `README.md` finds none of these strings: `Edward Home Repair`, `edwardhomerepair.com`, `edward-home-repair`, `(614) 595-8665`, `16145958665`, `1988 Britains`, `GTM-5472DJ8T`, `GTM-NNZRPBBJ`, `tk_a72ead27a7da421c82f1e4af79f08983`, `6b051b59f04219e8b64d8d48`, `rwCAmBnjNzzIpNOfsJGr`, `go.edwardhomerepair.com`, `ehr_thanks`, `ehr-thank-you`. The design spec is excluded from that search.
- `.env` is not committed. Runtime defaults for the Resend key and contact addresses are empty strings.
- Built pages include `noindex, nofollow`. `robots.txt` is `Disallow: /`. A preview response includes `X-Robots-Tag: noindex, nofollow`. No sitemap file is present.
- Built HTML includes no `googletagmanager.com` script, no LeadConnector loader, and no booking iframe. `/free-estimate` still renders.
- A valid contact payload with no API key returns 500 and `Email service is not configured.`
- Opening `/thank-you` with no cookie redirects to `/contact`.
- Image slots request `/images/placeholder.webp`, and that file exists.
- The README lists the new-client fill-in steps: company constants, sample service and city copy, images, Netlify environment variables, and changing `NUXT_PUBLIC_SITE_LIVE` in `netlify.toml` from `false` to `true` only when that client site should be indexed.

## Out of scope

- Inventing demo company copy, sample services, or a fake city.
- Adding the booking calendar, chat widget, or tracking script back as disabled hooks.
- Publishing a sitemap or domain redirects.
- Deploying to Netlify from this task. The repo is ready for that deploy after the build passes.
