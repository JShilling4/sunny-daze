<script setup lang="ts">
import { firstServicePhone } from "~/constants/company";
import { serviceAreaRadiusBlurb } from "~/constants/service-areas";
import { siteServices } from "~/constants/services";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  jsonLdScript,
} from "~/utils/structured-data";

const phone = firstServicePhone();

const pagePath = "/free-estimate";
const pageUrl = absoluteUrl(pagePath);

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "Free Estimate", to: pagePath },
];

const pageTitle = "";
const metaDescription = "";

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
      heading=""
      eyebrow=""
      :breadcrumbs="breadcrumbItems"
    />

    <section class="estimate-main" aria-labelledby="estimate-heading">
      <AppContainer>
        <div class="estimate-copy">
          <h2 id="estimate-heading" class="section-title"></h2>
          <p></p>
          <p>{{ serviceAreaRadiusBlurb }}</p>
          <p></p>
          <p>
            <NuxtLink to="/contact">Contact</NuxtLink>
            <a v-if="phone" :href="phone.tel">{{ phone.display }}</a>
          </p>
        </div>

        <div class="estimate-detail">
          <h2 id="estimate-covers-heading" class="section-title"></h2>
          <p></p>
          <ul>
            <li v-for="service in siteServices" :key="service.slug">
              <NuxtLink :to="service.path">{{ service.name }}</NuxtLink>
            </li>
          </ul>

          <h2 id="estimate-steps-heading" class="section-title"></h2>
          <ol>
            <li></li>
            <li></li>
            <li></li>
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
