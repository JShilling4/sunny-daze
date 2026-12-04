<script setup lang="ts">
import type { BreadcrumbItem } from "~/utils/structured-data";

defineProps<{
  heading: string;
  eyebrow?: string;
  breadcrumbs?: BreadcrumbItem[];
}>();

const heroBackground = "/images/subpage_hero_bg.webp";
</script>

<template>
  <section
    class="subpage-hero"
    :class="{ 'subpage-hero--has-breadcrumb': !!breadcrumbs?.length }"
    aria-labelledby="subpage-hero-heading"
  >
    <div class="subpage-hero__bg" aria-hidden="true">
      <img
        class="subpage-hero__bg-image"
        :src="heroBackground"
        alt=""
        loading="eager"
        fetchpriority="high"
        decoding="async"
      />
    </div>
    <div class="subpage-hero__gradient" aria-hidden="true"></div>
    <div class="subpage-hero__overlay" aria-hidden="true"></div>
    <AppContainer
      v-if="breadcrumbs?.length"
      class="subpage-hero__breadcrumb-wrap"
    >
      <AppBreadcrumb :items="breadcrumbs" class="subpage-hero__breadcrumb" />
    </AppContainer>
    <AppContainer class="subpage-hero__content">
      <p v-if="eyebrow" class="subpage-hero__eyebrow">{{ eyebrow }}</p>
      <h1 id="subpage-hero-heading" class="subpage-hero__heading">
        {{ heading }}
      </h1>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.subpage-hero {
  --hero-pad-top: 2.25rem;
  --hero-pad-bottom: 3.25rem;
  --hero-breadcrumb-pad-top: 1rem;
  --hero-content-pad-top: 1.75rem;
  position: relative;
  z-index: 1;
  padding: 0 0 var(--hero-pad-bottom);
  overflow: hidden;
  color: var(--secondary-text-color);
  background-color: var(--primary-bg-color);

  @include r.up(md) {
    --hero-pad-top: 3.5rem;
    --hero-pad-bottom: 5rem;
    --hero-breadcrumb-pad-top: 1.15rem;
    --hero-content-pad-top: 2.75rem;
  }

  @include r.up(lg) {
    --hero-pad-top: 4rem;
    --hero-pad-bottom: 5.75rem;
    --hero-content-pad-top: 3.25rem;
  }

  &:not(.subpage-hero--has-breadcrumb) .subpage-hero__content {
    --hero-content-pad-top: var(--hero-pad-top);
  }
}

.subpage-hero__bg,
.subpage-hero__gradient,
.subpage-hero__overlay {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.subpage-hero__bg {
  overflow: hidden;
}

.subpage-hero__bg-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.subpage-hero__gradient {
  background: rgba(20, 20, 20, 0.74);
}

.subpage-hero__overlay {
  background: repeating-linear-gradient(
    -55deg,
    transparent,
    transparent 40px,
    rgba(255, 255, 255, 0.02) 40px,
    rgba(255, 255, 255, 0.02) 41px
  );
  pointer-events: none;
}

.subpage-hero :deep(.container) {
  position: relative;
  z-index: 1;
}

.subpage-hero__breadcrumb-wrap {
  position: relative;
  z-index: 1;
  padding-top: var(--hero-breadcrumb-pad-top);
}

.subpage-hero__content {
  position: relative;
  z-index: 1;
  padding-top: var(--hero-content-pad-top);
}

.subpage-hero__breadcrumb {
  margin: 0;
  color: var(--secondary-text-color);
}

.subpage-hero__eyebrow {
  margin: 0 0 0.65rem;
  font-family: "Open Sans", sans-serif;
  font-style: italic;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--tertiary-bg-color);
}

.subpage-hero__heading {
  margin: 0;
  font-family: "Open Sans", sans-serif;
  font-style: italic;
  font-size: 1.65rem;
  font-weight: 700;
  line-height: 1.2;

  @include r.up(md) {
    font-size: 2rem;
  }
}
</style>
