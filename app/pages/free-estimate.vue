<script setup lang="ts">
import { companyName, servicePhones } from "~/constants/company";
import { serviceAreaRadiusBlurb } from "~/constants/service-areas";
import { siteServices } from "~/constants/services";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  jsonLdScript,
} from "~/utils/structured-data";

const firstServicePhone = servicePhones[0]!;

const pagePath = "/free-estimate";
const pageUrl = absoluteUrl(pagePath);

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "Free Estimate", to: pagePath },
];

const pageTitle = `Free Estimate in Columbus, Ohio | ${companyName}`;
const metaDescription =
  "Schedule a free inspection and estimate with Edward Home Repair in Columbus, Ohio. Waterproofing, crawl space, foundation, and drainage. Pick a time online.";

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
  ],
});
</script>

<template>
  <div>
    <SubpageHero
      heading="Schedule a Free Inspection"
      eyebrow="Free Estimate"
      :breadcrumbs="breadcrumbItems"
    />

    <section class="estimate-main" aria-labelledby="estimate-heading">
      <AppContainer>
        <div class="estimate-copy">
          <h2 id="estimate-heading" class="section-title">
            Book a free inspection in Columbus and Central Ohio
          </h2>
          <p>
            Pick a time on the calendar. Edward Home Repair comes to the house,
            looks at the basement, crawl space, foundation, or drainage
            problem, and leaves a written plan with a price. The inspection and
            the estimate are free. Nothing starts until you approve the plan.
          </p>
          <p>{{ serviceAreaRadiusBlurb }}</p>
          <p>
            Bring what you have noticed: a musty smell, water on the floor
            after rain, a crack in the basement wall, a door that sticks, or a
            downspout dumping next to the foundation. We look at that spot and
            tell you what the repair is, how long it takes, and what it costs.
          </p>
          <p>
            Prefer to write first?
            <NuxtLink to="/contact">Send a message</NuxtLink>
            and we will follow up. Or call
            <a :href="firstServicePhone.tel">{{ firstServicePhone.display }}</a
            >.
          </p>
        </div>

        <h2 id="estimate-calendar-heading" class="section-title">
          Choose a time
        </h2>
        <BookingCalendar />

        <div class="estimate-detail">
          <h2 id="estimate-covers-heading" class="section-title">
            What the visit covers
          </h2>
          <p>
            The inspection decides which repair fits the house. We estimate
            these jobs:
          </p>
          <ul>
            <li v-for="service in siteServices" :key="service.slug">
              <NuxtLink :to="service.path">{{ service.name }}</NuxtLink>
            </li>
          </ul>

          <h2 id="estimate-steps-heading" class="section-title">
            How the visit works
          </h2>
          <ol>
            <li>You choose an open time on the calendar.</li>
            <li>You tell us the address and what you are seeing.</li>
            <li>
              We inspect the house and give you a written plan and a price
              before any work begins.
            </li>
          </ol>
        </div>
      </AppContainer>
    </section>
  </div>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.estimate-main {
  padding: 4.5rem 0 5rem;
  background-color: #fff;
  color: var(--secondary-bg-color);
  border-top: 1px solid #e8e4dc;

  @include r.up(md) {
    padding: 6rem 0 5rem;
  }
}

.estimate-copy,
.estimate-detail {
  max-width: 42rem;
}

.estimate-copy {
  margin-bottom: 2.5rem;
}

.estimate-detail {
  margin-top: 3rem;
}

.section-title {
  font-size: 1.75rem;
  font-weight: 700;
  margin: 0 0 1rem;
  color: var(--secondary-bg-color);
}

.estimate-detail .section-title {
  margin-top: 2.25rem;
}

p {
  margin: 0 0 1rem;
  font-size: 0.975rem;
  line-height: 1.75;
  color: #444;
}

a {
  color: var(--brand-gold-ink);
  text-decoration: underline;
  text-underline-offset: 0.15em;

  &:hover {
    color: var(--secondary-bg-color);
  }
}

ul,
ol {
  margin: 0 0 1rem;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

li {
  font-size: 0.975rem;
  line-height: 1.6;
  color: #333;
}
</style>
