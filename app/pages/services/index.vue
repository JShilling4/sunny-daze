<script setup lang="ts">
import { faqs } from "~/constants/faqs";
import { getServiceIllustration } from "~/constants/service-icons";
import { homeServicesByGroup } from "~/constants/services";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  jsonLdScript,
} from "~/utils/structured-data";

const pagePath = "/services";
const pageUrl = absoluteUrl(pagePath);

const pageTitle =
  "Foundation & Waterproofing Services in Columbus, OH | Edward Home Repair";
const metaDescription =
  "Basement waterproofing, downspout repair, yard drainage solutions, foundation repair, and crawl space work from Edward Home Repair in Columbus, Ohio.";

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: pagePath },
];

const serviceGroups = homeServicesByGroup().map((group) => ({
  ...group,
  services: group.services.map((service) => {
    const icon = getServiceIllustration(service.path);
    if (!icon) {
      throw new Error(`Missing service icon: ${service.path}`);
    }
    return { ...service, iconSrc: icon };
  }),
}));

const serviceFaqs = faqs.filter((faq) => faq.category === "services");

const serviceListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Basement and crawl space services",
  itemListElement: serviceGroups.flatMap((group) => group.services).map(
    (service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.name,
      item: absoluteUrl(service.path),
      url: absoluteUrl(service.path),
    }),
  ),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: serviceFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

useHead({
  title: pageTitle,
  meta: [
    { name: "description", content: metaDescription },
    { property: "og:title", content: pageTitle },
    { property: "og:description", content: metaDescription },
    { property: "og:url", content: pageUrl },
    { property: "og:type", content: "website" },
    { name: "twitter:title", content: pageTitle },
    { name: "twitter:description", content: metaDescription },
  ],
  link: [{ rel: "canonical", href: pageUrl }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: jsonLdScript(buildBreadcrumbSchema(breadcrumbItems)),
    },
    {
      type: "application/ld+json",
      innerHTML: jsonLdScript(serviceListSchema),
    },
    {
      type: "application/ld+json",
      innerHTML: jsonLdScript(faqSchema),
    },
  ],
});
</script>

<template>
  <main>
    <SubpageHero
      heading="Basement, Drainage & Crawl Space Services"
      eyebrow="Columbus, Ohio"
      :breadcrumbs="breadcrumbItems"
    />

    <section class="services-intro" aria-labelledby="services-intro-heading">
      <AppContainer>
        <div class="services-intro__inner">
          <h2 id="services-intro-heading" class="services-intro__heading">
            Work We Do in Columbus and Central Ohio
          </h2>
          <p>
            Edward Home Repair waterproofs basements, repairs downspouts,
            drains yards that hold water against the house, repairs foundations
            and basement walls, reinforces bowing walls with carbon fiber,
            and encapsulates crawl spaces. The
            crew is based in Columbus and works across Central Ohio.
          </p>
          <p>
            Clay soil here holds groundwater after rain and snowmelt.
            Freeze-thaw opens cracks that let more water in. Roof water that
            dumps at the wall, and a yard that slopes toward the house, soak
            that same clay. Crawl spaces with
            open vents pull humid summer air under the house, where it
            condenses on the joists and can leave a musty smell upstairs. If
            you are not sure which repair fits, start with a free inspection.
            We look at the basement, crawl space, or foundation and write a
            plan before any work starts. We also work in nearby cities listed
            on the
            <NuxtLink to="/service-area">service area</NuxtLink>
            page.
          </p>
        </div>
      </AppContainer>
    </section>

    <section class="services-list" aria-labelledby="services-list-heading">
      <AppContainer>
        <SectionHeader
          eyebrow="What We Fix"
          heading="Waterproofing, Drainage, Foundation, and Moisture"
          heading-id="services-list-heading"
          subtext="Each service links to its own page. The inspection decides which repair belongs on the plan."
        />

        <div class="services-groups">
          <div
            v-for="group in serviceGroups"
            :key="group.id"
            class="services-group"
          >
            <h3 class="services-group__label">{{ group.label }}</h3>
            <ul class="services-group__cards">
              <li v-for="service in group.services" :key="service.path">
                <article class="services-card">
                  <img
                    class="services-card__icon"
                    :src="service.iconSrc"
                    alt=""
                    width="56"
                    height="56"
                  />
                  <h4 class="services-card__title">
                    <NuxtLink :to="service.path">{{ service.name }}</NuxtLink>
                  </h4>
                  <p class="services-card__symptom">{{ service.symptom }}</p>
                  <p class="services-card__detail">{{ service.detail }}</p>
                  <NuxtLink :to="service.path" class="services-card__cta">
                    Explore {{ service.name }}
                    <AppIcon
                      name="arrowRight"
                      class="services-card__arrow"
                      aria-hidden="true"
                    />
                  </NuxtLink>
                </article>
              </li>
            </ul>
          </div>
        </div>
      </AppContainer>
    </section>

    <FaqSection
      eyebrow="Common Questions"
      heading="About These Repairs"
      heading-id="services-faq-heading"
      :faqs="serviceFaqs"
      open-first
    />

    <PageCta
      heading="Schedule a Free Inspection"
      subtext="Tell us what you are seeing and where the house is. We review the request and schedule a free inspection. The estimate is free, and nothing starts until you approve the plan."
      heading-id="services-cta-heading"
      button-text="Get a free inspection"
    />
  </main>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.services-intro {
  padding: 3.5rem 0 1rem;
  background: #fff;

  @include r.up(md) {
    padding: 4.5rem 0 1.5rem;
  }
}

.services-intro__inner {
  max-width: 46rem;
  margin: 0 auto;
  text-align: center;

  p {
    font-size: 1.05rem;
    line-height: 1.85;
    color: #444;
    margin: 0 0 1rem;

    @include r.up(md) {
      font-size: 1.08rem;
    }
  }

  a {
    color: var(--brand-gold-ink);
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 0.15em;

    &:hover {
      color: var(--secondary-bg-color);
    }
  }
}

.services-intro__heading {
  font-size: clamp(1.45rem, 3vw, 1.85rem);
  font-weight: 700;
  color: var(--secondary-bg-color);
  margin: 0 0 1.25rem;
  line-height: 1.25;
}

.services-list {
  padding: 2.5rem 0 4.5rem;
  background: #fff;

  @include r.up(md) {
    padding: 3rem 0 5.5rem;
  }
}

.services-groups {
  max-width: 46rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.services-group__label {
  margin: 0 0 0.85rem;
  padding: 0.55rem 0.9rem;
  background: #141414;
  color: var(--tertiary-bg-color);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1.2;
  text-transform: uppercase;
}

.services-group__cards {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1rem;
}

.services-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1.5rem 1.35rem 1.35rem;
  background: #faf9f7;
  border: 1px solid rgba(17, 17, 17, 0.1);
  border-radius: 14px;
  transition:
    box-shadow 0.25s ease,
    border-color 0.25s ease;

  &:hover {
    border-color: rgba(222, 182, 51, 0.35);
    box-shadow: 0 8px 28px rgba(17, 17, 17, 0.08);
  }
}

.services-card__icon {
  display: block;
  width: 3.5rem;
  height: 3.5rem;
  object-fit: contain;
  margin-bottom: 0.85rem;
}

.services-card__title {
  margin: 0 0 0.4rem;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.3;

  a {
    color: var(--secondary-bg-color);
    text-decoration: none;

    &:hover {
      color: #6b5310;
    }
  }
}

.services-card__symptom {
  margin: 0 0 0.75rem;
  font-size: 0.98rem;
  font-weight: 600;
  line-height: 1.45;
  color: #3d3d3d;
}

.services-card__detail {
  margin: 0 0 1rem;
  font-size: 0.95rem;
  line-height: 1.7;
  color: #333;
}

.services-card__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: auto;
  font-size: 0.93rem;
  font-weight: 600;
  color: var(--brand-gold-ink);
  text-decoration: none;
  transition: gap 0.2s ease;

  &:hover {
    gap: 0.65rem;
  }
}

.services-card__arrow {
  font-size: 0.82rem;
}
</style>
