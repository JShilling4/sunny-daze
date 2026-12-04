<script setup lang="ts">
import {
  serviceAreaGeoPath,
  type ServiceAreaCity,
} from "~/constants/service-areas";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildServiceAreaPageSchema,
  jsonLdScript,
} from "~/utils/structured-data";

const props = defineProps<{
  city: ServiceAreaCity;
}>();

const pagePath = serviceAreaGeoPath(props.city.slug);
const pageTitle = props.city.name;
const metaDescription = "";
const pageUrl = absoluteUrl(pagePath);

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Service Area", to: "/service-area" },
  { label: props.city.name },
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
    {
      type: "application/ld+json",
      innerHTML: jsonLdScript(
        buildServiceAreaPageSchema({
          cityName: props.city.name,
          county: props.city.county,
          pagePath,
          pageTitle,
          description: metaDescription,
        }),
      ),
    },
  ],
});
</script>

<template>
  <div>
    <SubpageHero
      :heading="pageTitle"
      eyebrow=""
      :breadcrumbs="breadcrumbItems"
    />
    <GeoPageContent :city-data="city" />
  </div>
</template>
