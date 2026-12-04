<script setup lang="ts">
import type { AppIconName } from "~/constants/icons";

export interface IconLinkCardItem {
  icon?: AppIconName | null;
  title: string;
  desc: string;
  to: string;
}

const {
  variant = "service",
  linkLabel = "Learn More",
  useServiceIllustrations = false,
} = defineProps<{
  eyebrow: string;
  heading: string;
  headingId?: string;
  subtext?: string;
  items: IconLinkCardItem[];
  variant?: "service" | "related";
  linkLabel?: string;
  sectionClass?: string;
  ctaTo?: string;
  ctaLabel?: string;
  ctaVariant?: "primary" | "outline-secondary";
  /** When true, service cards use custom illustration assets when available. */
  useServiceIllustrations?: boolean;
}>();
</script>

<template>
  <section
    class="icon-link-grid-section"
    :class="[sectionClass, `icon-link-grid-section--${variant}`]"
    :aria-labelledby="headingId"
  >
    <AppContainer>
      <SectionHeader
        :eyebrow="eyebrow"
        :heading="heading"
        :heading-id="headingId"
        :subtext="subtext"
      />

      <ul class="icon-link-grid-section__list">
        <IconLinkCard
          v-for="item in items"
          :key="item.to"
          :icon="item.icon"
          :title="item.title"
          :desc="item.desc"
          :to="item.to"
          :variant="variant"
          :link-label="linkLabel"
          :use-illustration="useServiceIllustrations"
        />
      </ul>

      <div v-if="ctaTo && ctaLabel" class="icon-link-grid-section__cta">
        <AppButton :to="ctaTo" :variant="ctaVariant ?? 'primary'">
          {{ ctaLabel }}
        </AppButton>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.icon-link-grid-section {
  padding: 5rem 0;

  @include r.up(md) {
    padding: 6rem 0;
  }

  &--service {
    background-color: #f7f5f0;
  }

  &--related {
    background: #fff;
    padding: 4.5rem 0;

    @include r.up(md) {
      padding: 5.5rem 0;
    }
  }
}

.icon-link-grid-section__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;

  .icon-link-grid-section--related & {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.25rem;

    @include r.up(sm) {
      grid-template-columns: 1fr 1fr;
    }

    @include r.up(lg) {
      grid-template-columns: repeat(4, 1fr);
    }
  }
}

.icon-link-grid-section__cta {
  text-align: center;
  margin-top: 3rem;

  .icon-link-grid-section--related & {
    margin-top: 2.5rem;
  }
}
</style>
