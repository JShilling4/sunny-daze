<script setup lang="ts">
import {
  companyName,
  companyDescription,
  companyEmail,
} from "~/constants/company";
import { useSiteLive } from "~/composables/useSiteLive";

const gtmId = "";
const { siteLive } = useSiteLive();

useHead(() => {
  const scripts = [];

  if (siteLive.value) {
    scripts.push({
      key: "gtm",
      innerHTML: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`,
    });
  }

  scripts.push({
    type: "application/ld+json",
    innerHTML: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: companyName,
      description: companyDescription,
      url: "",
      email: companyEmail,
      areaServed: [
        {
          "@type": "",
          name: "",
          containedInPlace: { "@type": "State", name: "Indiana" },
        },
      ],
      serviceType: [],
      priceRange: "$$",
      knowsAbout: [],
    }),
  });

  return { script: scripts };
});
</script>

<template>
  <div class="app">
    <MainHeader />
    <NuxtPage />
    <MainFooter />
  </div>
</template>

<style lang="scss">
@use "~/styles/responsive" as r;

.app {
  background-color: var(--base-dark-bg-color);
}

.page-wrapper {
  margin: 0 auto;
  color: #fff;
  padding: 1rem 2rem 0;

  @include r.down(lg) {
    padding-top: 2rem;
  }

  @include r.down(md) {
    margin-top: 0;
  }

  // keep legacy "extra-small" tweaks without adding new breakpoints
  @media screen and (max-width: 556px) {
    padding: 2rem 2rem 0;
  }

  @media screen and (max-width: 430px) {
    padding: 2rem 1.5rem 0;
  }

  @media screen and (max-width: 375px) {
    padding: 2rem 0.5rem 0;
  }
}
</style>
