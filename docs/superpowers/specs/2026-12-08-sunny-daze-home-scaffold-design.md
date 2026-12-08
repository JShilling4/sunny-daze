# Sunny Daze home scaffold

Date: 2026-12-08

A client-review scaffold for Sunny Daze Tanning inside the current Nuxt app. The home page is designed. Every other public route renders the header and footer and an empty main. The review deploy stays unindexed.

## Decisions

- New salon chrome on the existing app. `app.vue` still renders `MainHeader`, `NuxtPage`, and `MainFooter`.
- Routes follow the live menu, with readable paths, plus Free tan, Contact, and Privacy.
- Home copy is rewritten from the live salon’s facts. It does not reuse the old SEO paragraphs.
- Bed copy says several levels of lay-down and stand-up beds. It does not pick 3 or 5.
- Red light copy describes the session. It does not name medical conditions.
- The homepage background loop and the photographs published on the current Wix site are saved in this repo. The page does not request `wixstatic.com` at runtime.
- The header is a solid navy bar. The video fills the hero beneath it, not the whole scrolling page.
- `NUXT_PUBLIC_SITE_LIVE` stays false. `companySiteUrl` stays `""`, so canonicals stay path-only.
- No partner row, no reviews, no contact form, and no new favicon artwork.

## Routes

| Route | Document title | What renders |
| --- | --- | --- |
| `/` | Sunny Daze Tanning \| Portage, Indiana | Home page |
| `/services` | Services \| Sunny Daze Tanning | Empty main |
| `/services/tanning` | Tanning Beds \| Sunny Daze Tanning | Empty main |
| `/services/sunless-tanning` | Sunless Tanning \| Sunny Daze Tanning | Empty main |
| `/services/red-light-therapy` | Red Light Therapy \| Sunny Daze Tanning | Empty main |
| `/about` | About \| Sunny Daze Tanning | Empty main |
| `/location` | Location \| Sunny Daze Tanning | Empty main |
| `/free-tan` | Free Tan \| Sunny Daze Tanning | Empty main |
| `/contact` | Contact \| Sunny Daze Tanning | Empty main |
| `/privacy-policy` | Privacy Policy \| Sunny Daze Tanning | Empty main |

Home also sets this meta description: “Sunny Daze is a tanning salon in Portage, Indiana, with lay-down and stand-up beds, VersaSpa spray tanning, and red light therapy.”

Placeholder pages set the document title and render `<main>` with no child content. They do not show a heading, a “coming soon” line, or the old page body.

Delete these route files:

- `app/pages/faqs.vue`
- `app/pages/free-estimate.vue`
- `app/pages/thank-you.vue`
- `app/pages/service-area/index.vue`
- `app/pages/service-area/sample-city.vue`
- `app/pages/services/sample-service.vue`

Add `app/pages/location.vue`, `app/pages/free-tan.vue`, `app/pages/services/tanning.vue`, `app/pages/services/sunless-tanning.vue`, and `app/pages/services/red-light-therapy.vue`. Replace the bodies of `about.vue`, `contact.vue`, `privacy-policy.vue`, and `services/index.vue` with the empty main.

`/thank-you`, `/faqs`, `/free-estimate`, `/service-area`, and `/services/sample-service` are gone. Those URLs hit the Nuxt error page.

## Header and footer

Header, left to right on desktop:

- Logo links to `/`. File: `public/images/sunny-daze-logo-new.png`. Alt: “Sunny Daze Tanning”.
- Home → `/`
- Services → `/services`, with children Tanning beds → `/services/tanning`, Sunless tanning → `/services/sunless-tanning`, Red light therapy → `/services/red-light-therapy`
- About → `/about`
- Location → `/location`
- Phone link, visible text `(219) 764-4000`, href `tel:+12197644000`
- Free tan button → `/free-tan`

Below 1200px the header shows the logo, the phone, and a menu button. The menu closes on navigation. That breakpoint already exists in `MainHeader.vue`.

Footer:

- The same logo, linking home.
- One line: “A tanning salon in Portage, Indiana.”
- Links: Home, Services, Tanning beds, Sunless tanning, Red light therapy, About, Location, Free tan, Contact, Privacy.
- Address, phone, email, hours, and Instagram.

The footer does not render BBB, NFRA, Thumbtack, Yelp, or Google review badges.

`app/error.vue` helpful links become Home, Services, Location, and Contact. The 404 heading is “Page not found”. The lead is “That page is not on this site.”

## Home page

Four sections, in this order.

### Hero

The hero is at least one viewport tall below the header. Its background is the saved loop, covered by a scrim of `rgba(10, 32, 64, 0.55)`.

- Eyebrow: “Portage, Indiana”
- Heading: “A Portage salon for every kind of tan”
- Body: “Sunny Daze has lay-down and stand-up beds at several levels, a VersaSpa spray tan, and red light therapy. Stop in on Central Avenue, or call and we’ll help you pick a place to start.”
- Orange button: “Call (219) 764-4000” → `tel:+12197644000`
- Gold button: “Free tan” → `/free-tan`

The video element uses `autoplay`, `muted`, `loop`, `playsinline`, and `poster="/images/hero-poster.jpg"`. It is `object-fit: cover`. It has no audio track and no caption track.

`prefers-reduced-motion: reduce` does not mount the video. The poster image is the background. If the video fires `error`, hide the video element so the poster remains.

### Services

Heading: “Three ways to glow”

Intro: “Pick a bed, a spray tan, or a red light session. The staff can help you choose on your first visit.”

Three cards, from `siteServices`, each with its photo, name, summary, and a text link “See tanning”, “See sunless tanning”, or “See red light therapy” to that service path.

| Name | Path | Summary |
| --- | --- | --- |
| Tanning beds | `/services/tanning` | Sunny Daze has several levels of lay-down and stand-up beds. A tanning specialist can walk you through the equipment and help you start a plan. |
| Sunless tanning | `/services/sunless-tanning` | The VersaSpa spray tan takes a few minutes and skips the UV. You can go light or deeper, including a clear solution that will not stain your clothes. |
| Red light therapy | `/services/red-light-therapy` | Red light sessions use red and near-infrared light, with no UV. It sits alongside the tanning menu for people who want time on their skin without a bed. |

### Visit

Heading: “Visit the salon”

Show the visit photo, then:

- 6339 Central Ave, Portage, IN 46368, linking to `https://www.google.com/maps/search/?api=1&query=6339+Central+Ave+Portage+IN+46368`
- `(219) 764-4000` → `tel:+12197644000`
- `Sunnydtanning2@yahoo.com` → `mailto:Sunnydtanning2@yahoo.com`
- Monday–Friday: 9:00 a.m.–7:00 p.m. Last tan 6:45 p.m.
- Saturday: 9:00 a.m.–4:00 p.m. Last tan 3:45 p.m.
- Sunday: 10:00 a.m.–3:00 p.m. Last tan 2:45 p.m.

### Closing

Heading: “Walk-ins are welcome”

Body: “Come by during salon hours. The last tan starts 15 minutes before close.”

Same Call and Free tan buttons as the hero.

On narrow screens the hero text stacks, the buttons go full width, the service cards become one column, and the visit photo sits above the address block.

## Color

Sampled from `public/images/sunny-daze-logo-new.png`. Replace the near-black and gold tokens in `app/styles/_variables.scss` so existing buttons follow the salon palette.

| Token | Value | Use |
| --- | --- | --- |
| Navy | `#0A2040` | Header, footer, closing band, body text, hero scrim base |
| Orange | `#FF5904` | Call buttons, white label |
| Gold | `#FD9014` | Free tan buttons, navy label |
| Paper | `#FFF8F1` | Page background |
| White | `#FFFFFF` | Text on navy |

`nuxt.config.ts` theme-color and `public/site.webmanifest` `theme_color` and `background_color` become `#0A2040`. Manifest `name` and `short_name` become “Sunny Daze Tanning”. The favicon file stays `public/favicon.ico`.

Keep the current font files.

## Data

`app/constants/company.ts`

- `companyName`: “Sunny Daze Tanning”
- `companyTagline`: “A tanning salon in Portage, Indiana.”
- `companyDescription`: the home meta description above
- `companySiteUrl`: `""`
- `companyEmail`: “Sunnydtanning2@yahoo.com”
- Address: 6339 Central Ave, Portage, IN 46368
- `companyAddressMapsUrl`: the Google Maps search URL above
- `servicePhones`: one entry, `tel` `+12197644000`, `display` `(219) 764-4000`
- `socialMedia`: one entry, name “Instagram”, url `https://www.instagram.com/sunny.daze.tanning`
- Hours export:

```ts
{ days: "Monday–Friday", hours: "9:00 a.m.–7:00 p.m.", lastTan: "6:45 p.m." }
{ days: "Saturday", hours: "9:00 a.m.–4:00 p.m.", lastTan: "3:45 p.m." }
{ days: "Sunday", hours: "10:00 a.m.–3:00 p.m.", lastTan: "2:45 p.m." }
```

Review-profile URLs, BBB, and NFRA stay empty strings. The UI does not read them.

`app/constants/services.ts` keeps `name`, `slug`, `path`, `summary`, `image`, and `imageAlt`. Drop `icon`, `symptom`, `detail`, and `homeServiceGroups`. The home cards and the Services nav both read this list.

`app/utils/structured-data.ts` business schema:

- `@type` is `BeautySalon`, not `HomeAndConstructionBusiness`
- `logo` and `image` point at `/images/sunny-daze-logo-new.png`
- `areaServed` is the city of Portage in Indiana
- `openingHoursSpecification` uses the hours above, without the last-tan times
- `sameAs` is the Instagram URL
- Remove the service-area city list and `buildServiceAreaPageSchema`

Delete `app/constants/service-areas.ts`, `app/constants/faqs.ts`, `app/constants/testimonials.ts`, and `app/constants/service-icons.ts` when nothing imports them.

## Media

Save these files. The current Wix pages do not publish a separate salon-interior photo per service. The three service pages share one image, so the cards use that shared file plus the two extra photographs on the About page.

| Local file | Source |
| --- | --- |
| `public/video/hero.mp4` | `https://video.wixstatic.com/video/11062b_becbbd4d45ef4deaa19f2c5f2f2d325b/1080p/mp4/file.mp4` |
| `public/images/hero-poster.jpg` | `https://static.wixstatic.com/media/11062b_becbbd4d45ef4deaa19f2c5f2f2d325bf000.jpg` |
| `public/images/service-tanning.jpg` | `https://static.wixstatic.com/media/11062b_d28b90ca788849eb909f039a3b20aa52f000.jpg` |
| `public/images/service-sunless.jpg` | `https://static.wixstatic.com/media/11062b_a6d154bfda6d4921baa3cdf6b615a9db~mv2_d_5184_3456_s_4_2.jpg` |
| `public/images/service-red-light.jpg` | `https://static.wixstatic.com/media/11062b_072948185e7345dd91b126e009855d05~mv2_d_5963_3975_s_4_2.jpg` |
| `public/images/visit.jpg` | `https://static.wixstatic.com/media/11062b_95d34f15761e4114a57b17823228948ef000.jpg` |

Alt text:

- Hero poster is decorative. Do not give it a text alternative. The heading is the hero’s name.
- `service-sunless.jpg` alt: “Blue sky with scattered white clouds”
- `visit.jpg` alt: “Calm turquoise water under a pale sky”
- `service-tanning.jpg` and `service-red-light.jpg`: one short sentence naming the subject in the saved file. Do not use a generic “photo” label.

Do not save the “Look Good Feel Great” partner mark or the old Wix logo.

## Components

`app/pages/index.vue` renders, in order, `HomeHero`, `HomeServicesSection`, `HomeVisitSection`, and `HomeClosingCta`.

Rewrite these files for the copy and buttons above:

- `app/components/HomeHero.vue`
- `app/components/home/ServicesSection.vue`
- `app/components/home/ClosingCta.vue`

Add `app/components/home/VisitSection.vue`. The services section reads `siteServices`.

Delete these once nothing imports them:

- `app/components/home/BenefitsSection.vue`
- `app/components/home/ProcessSection.vue`
- `app/components/home/ServiceAreaSection.vue`
- `app/components/home/ReviewsSection.vue`
- `app/components/BenefitsSection.vue`
- `app/components/GeoCityPage.vue`
- `app/components/GeoPageContent.vue`

`MainHeader`, `navItems.ts`, and `MainFooter` use the salon links. Marketing sentences for the hero, services intro, and closing band live in those Vue files. Identity, hours, and service cards come from the constants.

## Server

Remove `server/middleware/thank-you-guard.ts` and the `/thank-you` entry in `nuxt.config.ts` `routeRules`.

Leave `server/api/contact.post.ts` and `server/utils/thank-you-access.ts` in place. No page posts to that route.

The noindex plugin, `X-Robots-Tag` middleware, and `robots.txt` disallow stay as they are while the site is not live.

## README

Replace the empty-shell new-client checklist with a short note: this repo is the Sunny Daze Tanning scaffold, the home page is the only designed page, other routes are header and footer only, and search indexing stays off until `NUXT_PUBLIC_SITE_LIVE` is changed for a real launch.

## Verification

- `pnpm build` succeeds.
- In the browser, the home hero video starts muted, loops, and stays inside the hero. The poster shows before playback.
- Call buttons use `tel:+12197644000`. Free tan links go to `/free-tan`.
- Each nav and footer link lands on the matching route, and that route shows the header, the footer, and no page body.
- `/faqs`, `/free-estimate`, `/service-area`, `/services/sample-service`, and `/thank-you` show the 404 page.
- The mobile menu opens, closes on a link, and does not trap the page behind it.
- With `prefers-reduced-motion: reduce`, the hero shows the poster and does not mount a video element.
- Built HTML still includes `noindex`. The home page does not request `wixstatic.com` or `video.wixstatic.com`.

## Out of scope

- Page bodies for anything other than home.
- A contact form, booking widget, or chat widget.
- Choosing a bed-level count.
- New photography, a drawn favicon, or partner logos.
- Turning indexing on, or deploying.
