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
