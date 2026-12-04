<script setup lang="ts">
import { companyName, companySiteUrl } from "~/constants/company";

const homeUrl = companySiteUrl;
const homeTitle = `Basement Waterproofing & Foundation Repair | ${companyName} | Columbus, OH`;
const homeDescription =
  "Basement waterproofing, foundation and basement wall repair, crawl space encapsulation, and drainage in Columbus, Ohio. Free estimates.";

useHead({
  title: homeTitle,
  meta: [
    { name: "description", content: homeDescription },
    { property: "og:title", content: homeTitle },
    { property: "og:description", content: homeDescription },
    { property: "og:url", content: homeUrl },
    { property: "og:type", content: "website" },
    { name: "twitter:title", content: homeTitle },
    { name: "twitter:description", content: homeDescription },
  ],
  link: [{ rel: "canonical", href: homeUrl }],
});
</script>

<template>
  <main class="home-page">
    <HomeHero />
    <HomeServicesSection />
    <HomeBenefitsSection />
    <HomeProcessSection />
    <HomeServiceAreaSection />
    <HomeReviewsSection />
    <HomeClosingCta />
  </main>
</template>

<style lang="scss" scoped>
.home-page {
  width: 100%;
}
</style>
