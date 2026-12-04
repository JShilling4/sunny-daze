<script setup lang="ts">
import type { AppIconName } from "~/constants/icons";

export interface IconFeatureItem {
  icon?: AppIconName;
  title: string;
  desc: string;
}

defineProps<{
  eyebrow: string;
  heading: string;
  headingId?: string;
  subtext?: string;
  items: IconFeatureItem[];
}>();
</script>

<template>
  <section class="icon-feature-grid" :aria-labelledby="headingId">
    <AppContainer>
      <SectionHeader
        :eyebrow="eyebrow"
        :heading="heading"
        :heading-id="headingId"
        :subtext="subtext"
      />

      <ul class="icon-feature-grid__list">
        <li
          v-for="item in items"
          :key="item.title"
          class="icon-feature-grid__card"
        >
          <div
            v-if="item.icon"
            class="icon-feature-grid__icon"
            aria-hidden="true"
          >
            <AppIcon :name="item.icon" />
          </div>
          <h3 class="icon-feature-grid__title">{{ item.title }}</h3>
          <p class="icon-feature-grid__desc">{{ item.desc }}</p>
        </li>
      </ul>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.icon-feature-grid {
  background: #f7f5f0;
  padding: 4.5rem 0;

  @include r.up(md) {
    padding: 5.5rem 0;
  }
}

.icon-feature-grid__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;

  @include r.up(md) {
    grid-template-columns: 1fr 1fr;
  }
}

.icon-feature-grid__card {
  background: #fff;
  border-radius: 0.75rem;
  padding: 2rem 1.75rem;
  border: 1px solid #e7e2d8;
  box-shadow: 0 2px 12px rgba(20, 20, 20, 0.06);
}

.icon-feature-grid__icon {
  width: 3rem;
  height: 3rem;
  border-radius: 0.6rem;
  background: linear-gradient(135deg, var(--primary-bg-color), #7a600e);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  color: #fff;
  font-size: 1.1rem;
}

.icon-feature-grid__title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--secondary-bg-color);
  margin: 0 0 0.5rem;
}

.icon-feature-grid__desc {
  font-size: 0.92rem;
  color: #333;
  line-height: 1.65;
  margin: 0;
}
</style>
