<script setup lang="ts">
import { companyName } from "~/constants/company";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  jsonLdScript,
} from "~/utils/structured-data";
import {
  serviceAreaColumns,
  serviceAreaGeoPath,
  serviceAreaRadiusBlurb,
} from "~/constants/service-areas";
import { getServiceIllustration } from "~/constants/service-icons";
import { siteServices } from "~/constants/services";

const [locationList1, locationList2] = serviceAreaColumns();
const serviceAreaPhoto = "/images/service-area-columbus-oh.webp";

const pageTitle = `Service Area | ${companyName}`;
const metaDescription =
  "Edward Home Repair serves Columbus, Dublin, Westerville, Grove City, and other Central Ohio communities. See where we work or call if your city is not listed.";


const pageUrl = absoluteUrl("/service-area");

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Service Area", to: "/service-area" },
];

useHead({
  title: pageTitle,
  meta: [
    { name: "description", content: metaDescription },
    { property: "og:title", content: pageTitle },
    { property: "og:description", content: metaDescription },
    { property: "og:url", content: pageUrl },
    { property: "og:type", content: "website" },
  ],
  link: [{ rel: "canonical", href: pageUrl }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: jsonLdScript(buildBreadcrumbSchema(breadcrumbItems)),
    },
  ],
});

interface CoveragePillarLink {
  label: string;
  to: string;
}

interface CoveragePillar {
  title: string;
  body: string;
  icon: string;
  links: CoveragePillarLink[];
}

const coveragePillars: CoveragePillar[] = siteServices.map((service) => {
  const icon = getServiceIllustration(service.path);
  if (!icon) {
    throw new Error(`Missing service icon: ${service.path}`);
  }
  return {
    title: service.name,
    body: service.summary,
    icon,
    links: [{ label: service.name, to: service.path }],
  };
});
</script>

<template>
  <div class="service-area-page">
    <SubpageHero
      heading="Service Area"
      eyebrow="Central Ohio"
      :breadcrumbs="breadcrumbItems"
    />

    <section class="sa-intro">
      <AppContainer>
        <div class="sa-intro-inner">
          <h2 class="sa-intro-heading">Serving Central Ohio</h2>
          <p class="sa-intro-text">
            Edward Home Repair works on homes throughout Columbus and nearby
            Central Ohio communities. {{ serviceAreaRadiusBlurb }} Each city
            below links to a page for that area.
          </p>
        </div>
      </AppContainer>
    </section>

    <section class="sa-map">
      <AppContainer>
        <div class="sa-map-layout">
          <div class="sa-map-visual">
            <img
              :src="serviceAreaPhoto"
              alt="Map of the Edward Home Repair service area around Columbus, Ohio, covering communities inside and near I-270 including Dublin, Westerville, Hilliard, Gahanna, Reynoldsburg, Pickerington, and Grove City."
              class="sa-region-map"
              width="1254"
              height="1254"
              loading="lazy"
            />
          </div>
          <div class="sa-map-content">
            <h3 class="sa-map-title">Communities We Serve</h3>
            <p class="sa-map-lead">
              Select a city for basement waterproofing, foundation repair, and
              local context.
            </p>
            <div class="sa-city-grid">
              <ul class="sa-city-list">
                <li v-for="location in locationList1" :key="location.slug">
                  <AppIcon
                    name="locationDot"
                    class="sa-loc-icon"
                    aria-hidden="true"
                  />
                  <NuxtLink
                    class="sa-city-link"
                    :to="serviceAreaGeoPath(location.slug)"
                  >
                    {{ location.name }}
                  </NuxtLink>
                </li>
              </ul>
              <ul class="sa-city-list">
                <li v-for="location in locationList2" :key="location.slug">
                  <AppIcon
                    name="locationDot"
                    class="sa-loc-icon"
                    aria-hidden="true"
                  />
                  <NuxtLink
                    class="sa-city-link"
                    :to="serviceAreaGeoPath(location.slug)"
                  >
                    {{ location.name }}
                  </NuxtLink>
                </li>
              </ul>
            </div>
            <p class="sa-map-note">
              Don&rsquo;t see your town listed? Call us anyway.
              {{ serviceAreaRadiusBlurb }} That includes nearby townships and
              unincorporated addresses.
            </p>
          </div>
        </div>
      </AppContainer>
    </section>

    <section class="sa-pillars">
      <AppContainer>
        <h2 class="sa-pillars-heading">What We Bring to Your Area</h2>
        <p class="sa-pillars-sub">
          Basement waterproofing, yard drainage solutions, foundation repair, crawl space
          encapsulation, and moisture control are available across our service
          region.
        </p>
        <div class="sa-pillar-cards">
          <article
            v-for="pillar in coveragePillars"
            :key="pillar.title"
            class="sa-pillar-card"
          >
            <img
              class="sa-pillar-icon"
              :src="pillar.icon"
              alt=""
              width="56"
              height="56"
            />
            <h3 class="sa-pillar-title">{{ pillar.title }}</h3>
            <p class="sa-pillar-body">{{ pillar.body }}</p>
            <ul class="sa-pillar-links">
              <li v-for="link in pillar.links" :key="link.to">
                <NuxtLink :to="link.to" class="sa-pillar-cta">
                  Explore {{ link.label }}
                  <AppIcon
                    name="arrowRight"
                    class="sa-pillar-cta-arrow"
                    aria-hidden="true"
                  />
                </NuxtLink>
              </li>
            </ul>
          </article>
        </div>
      </AppContainer>
    </section>

    <PageCta
      heading="Unsure If We Cover Your Address?"
      subtext="Send your city or township and what you are seeing in the basement, crawl space, or foundation. We will tell you quickly whether we are the right crew and schedule a free inspection."
      heading-id="service-area-cta-heading"
    />
  </div>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.service-area-page {
  width: 100%;
}

.sa-intro {
  padding: 3rem 0 2rem;
  background: #fff;

  @include r.up(md) {
    padding: 4.5rem 0 3.5rem;
  }
}

.sa-intro-inner {
  max-width: 44rem;
  margin: 0 auto;
  text-align: center;
}

.sa-intro-heading {
  font-size: 1.65rem;
  font-weight: 700;
  color: var(--secondary-bg-color);
  margin: 0 0 1.25rem;
  line-height: 1.25;

  @include r.up(md) {
    font-size: 1.9rem;
  }
}

.sa-intro-text {
  font-size: 1.05rem;
  line-height: 1.85;
  color: #444;
  margin: 0 0 1rem;

  @include r.up(md) {
    font-size: 1.08rem;
  }
}

.sa-map {
  padding: 2.5rem 0 3.5rem;
  background: linear-gradient(180deg, rgba(222, 182, 51, 0.15) 0%, #fff 55%);

  @include r.up(md) {
    padding: 3rem 0 4.5rem;
  }
}

.sa-map-layout {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.25rem;

  @include r.up(lg) {
    flex-direction: row;
    justify-content: center;
    align-items: stretch;
    gap: 4rem;
  }
}

.sa-map-visual {
  flex-shrink: 0;
  width: 100%;
  max-width: 28rem;

  @include r.up(lg) {
    align-self: center;
  }
}

.sa-region-map {
  display: block;
  margin: 0 auto;
  width: 100%;
  max-width: min(100%, 28rem);
  height: auto;
}

.sa-map-content {
  width: 100%;
  max-width: 36rem;
}

.sa-map-title {
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--secondary-bg-color);
  margin: 0 0 0.5rem;
  text-align: center;

  @include r.up(lg) {
    text-align: left;
  }
}

.sa-map-lead {
  margin: 0 0 1.5rem;
  font-size: 0.98rem;
  line-height: 1.65;
  color: #333;
  text-align: center;

  @include r.up(lg) {
    text-align: left;
  }
}

.sa-city-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem 1.5rem;

  @include r.up(md) {
    gap: 0.5rem 3rem;
  }
}

.sa-city-list {
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1rem;
    line-height: 2.05;

    @include r.up(md) {
      font-size: 1.08rem;
    }

    &:has(.sa-city-link:hover) .sa-loc-icon {
      transform: scale(1.2);
    }
  }
}

.sa-loc-icon {
  flex-shrink: 0;
  color: var(--brand-gold-ink);
  font-size: 0.95rem;
  transform-origin: center;
  transition: transform 0.2s ease;
}

.sa-city-link {
  color: var(--secondary-bg-color);
  font-weight: 600;
  text-decoration: none;

  &:hover {
    color: var(--brand-gold-ink);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
}

.sa-map-note {
  margin: 1.5rem 0 0;
  font-size: 0.98rem;
  line-height: 1.85;
  color: #333;
  text-align: center;

  @include r.up(md) {
    font-size: 1.02rem;
  }

  @include r.up(lg) {
    text-align: left;
  }
}

.sa-pillars {
  padding: 3.5rem 0 4rem;
  background: #fff;
  border-top: 1px solid rgba(17, 17, 17, 0.06);

  @include r.up(md) {
    padding: 4.5rem 0 5rem;
  }
}

.sa-pillars-heading {
  text-align: center;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--secondary-bg-color);
  margin: 0 0 0.75rem;

  @include r.up(md) {
    font-size: 1.7rem;
  }
}

.sa-pillars-sub {
  text-align: center;
  max-width: 36rem;
  margin: 0 auto 2.5rem;
  font-size: 1rem;
  line-height: 1.75;
  color: #333;

  @include r.up(md) {
    font-size: 1.05rem;
    margin-bottom: 3rem;
  }
}

.sa-pillar-cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @include r.up(md) {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.75rem;
  }
}

.sa-pillar-card {
  border: 1px solid rgba(17, 17, 17, 0.1);
  border-radius: 14px;
  padding: 1.75rem 1.5rem;
  background: #faf9f7;
  display: flex;
  flex-direction: column;
  transition:
    box-shadow 0.25s ease,
    border-color 0.25s ease;

  &:hover {
    border-color: rgba(222, 182, 51, 0.35);
    box-shadow: 0 8px 28px rgba(17, 17, 17, 0.08);
  }
}

.sa-pillar-icon {
  display: block;
  width: 3.5rem;
  height: 3.5rem;
  object-fit: contain;
  margin-bottom: 0.85rem;
}

.sa-pillar-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--secondary-bg-color);
  margin: 0 0 0.65rem;
}

.sa-pillar-body {
  font-size: 0.95rem;
  line-height: 1.7;
  color: #333;
  margin: 0 0 1rem;
}

.sa-pillar-links {
  list-style: none;
  margin: auto 0 0;
  padding: 0;
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: 0.5rem;
}

.sa-pillar-links li {
  display: block;
  min-width: 0;
}

.sa-pillar-cta {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  width: 100%;
  max-width: 100%;
  font-size: 0.93rem;
  font-weight: 600;
  color: var(--brand-gold-ink);
  text-decoration: none;
  transition: gap 0.2s ease;

  &:hover {
    gap: 0.65rem;
  }
}

.sa-pillar-cta-arrow {
  font-size: 0.82rem;
}
</style>
