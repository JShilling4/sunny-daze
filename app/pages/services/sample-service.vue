<script setup lang="ts">
import type { IconFeatureItem } from "~/components/IconFeatureGrid.vue";
import type { FaqItem } from "~/components/FaqSection.vue";
import { getSiteService } from "~/constants/services";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildServiceSchema,
  jsonLdScript,
} from "~/utils/structured-data";

const service = getSiteService("sample-service");
if (!service) {
  throw new Error("Missing sample service");
}

const pagePath = service.path;
const pageUrl = absoluteUrl(pagePath);
const pageTitle = service.name;
const metaDescription = "";

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: service.name },
];

const signs: string[] = [];
const solutions: IconFeatureItem[] = [];
const pageFaqs: FaqItem[] = [];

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
    {
      type: "application/ld+json",
      innerHTML: jsonLdScript(buildServiceSchema(pagePath, metaDescription)),
    },
  ],
});
</script>

<template>
  <main>
    <SubpageHero
      :heading="pageTitle"
      eyebrow=""
      :breadcrumbs="breadcrumbItems"
    />

    <ContentSplitSection
      eyebrow=""
      heading=""
      heading-id="sample-service-intro-heading"
      visual-matches-content
    >
      <p></p>
      <template #visual>
        <img
          src="/images/placeholder.webp"
          alt=""
          width="1152"
          height="1536"
          loading="lazy"
          decoding="async"
        />
      </template>
    </ContentSplitSection>

    <SignsChecklistSection
      eyebrow=""
      heading=""
      heading-id="sample-service-signs-heading"
      subtext=""
      :items="signs"
      cta-to="/free-estimate"
      cta-label=""
    />

    <IconFeatureGrid
      eyebrow=""
      heading=""
      heading-id="sample-service-solutions-heading"
      subtext=""
      :items="solutions"
    />

    <FaqSection
      eyebrow=""
      heading=""
      heading-id="sample-service-faq-heading"
      :faqs="pageFaqs"
    />

    <PageCta
      heading=""
      heading-id="sample-service-cta-heading"
      subtext=""
      button-text=""
    />
  </main>
</template>

<style lang="scss" scoped>
:deep(.faq-section) {
  background: #fff;
}
</style>
