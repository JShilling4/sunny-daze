<script setup lang="ts">
import { companyName, companySiteUrl } from "~/constants/company";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  businessId,
  jsonLdScript,
} from "~/utils/structured-data";

const pagePath = "/about";
const pageUrl = absoluteUrl(pagePath);
const pageTitle = "";
const metaDescription = "";

const ownerPhoto = "/images/placeholder.webp";

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "About", to: pagePath },
];

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "",
  jobTitle: "",
  image: absoluteUrl(ownerPhoto),
  url: pageUrl,
  worksFor: {
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: companyName,
    url: companySiteUrl,
  },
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
      innerHTML: jsonLdScript(personSchema),
    },
  ],
});
</script>

<template>
  <main>
    <SubpageHero
      heading=""
      eyebrow=""
      :breadcrumbs="breadcrumbItems"
    />

    <ContentSplitSection
      eyebrow=""
      heading=""
      heading-id="about-team-heading"
      image-first-on-mobile
    >
      <p></p>
      <template #visual>
        <div class="about-photo">
          <img
            class="about-photo__img"
            src="/images/placeholder.webp"
            alt=""
            width="1024"
            height="1365"
            loading="lazy"
            decoding="async"
          />
        </div>
      </template>
    </ContentSplitSection>

    <ContentSplitSection
      eyebrow=""
      heading=""
      heading-id="about-owner-heading"
      section-class="about-owner-section"
      variant="light"
      image-on-left
    >
      <p></p>
      <template #visual>
        <div class="about-owner">
          <img
            class="about-owner__img"
            :src="ownerPhoto"
            alt=""
            width="1024"
            height="1405"
            loading="lazy"
            decoding="async"
          />
        </div>
      </template>
    </ContentSplitSection>

    <ContentSplitSection
      eyebrow=""
      heading=""
      heading-id="about-advice-heading"
    >
      <p></p>
      <ul class="about-questions">
        <li></li>
        <li></li>
      </ul>
      <template #visual>
        <div class="about-photo">
          <img
            class="about-photo__img"
            src="/images/placeholder.webp"
            alt=""
            width="1024"
            height="1365"
            loading="lazy"
            decoding="async"
          />
        </div>
      </template>
    </ContentSplitSection>

    <PageCta
      heading=""
      heading-id="about-cta-heading"
      subtext=""
      button-text=""
    />
  </main>
</template>

<style lang="scss" scoped>
:deep(.about-owner-section .content-split__content),
:deep(.about-owner-section .content-split__visual) {
  align-self: start;
}

.about-owner {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 0.75rem;
  box-shadow: 0 12px 40px rgba(20, 20, 20, 0.18);
}

.about-owner img.about-owner__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  border-radius: 0;
  box-shadow: none;
}

.about-photo {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 0.75rem;
  box-shadow: 0 12px 40px rgba(20, 20, 20, 0.18);
}

.about-photo img.about-photo__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 28%;
  border-radius: 0;
  box-shadow: none;
}

.about-questions {
  margin: 0 0 1.1rem;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;

  li {
    position: relative;
    padding-left: 1.15rem;
    font-size: 1rem;
    line-height: 1.75;
    color: #444;

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0.7em;
      width: 0.4rem;
      height: 0.4rem;
      border-radius: 50%;
      background: var(--tertiary-bg-color);
    }
  }
}
</style>
