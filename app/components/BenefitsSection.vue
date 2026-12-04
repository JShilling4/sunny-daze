<script setup lang="ts">
import type { AppIconName } from "~/constants/icons";

export interface BenefitItem {
  icon: AppIconName;
  title: string;
  desc: string;
}

defineProps<{
  eyebrow: string;
  heading: string;
  headingId?: string;
  subtext?: string;
  items: BenefitItem[];
}>();
</script>

<template>
  <section class="dark-benefits" :aria-labelledby="headingId">
    <AppContainer>
      <SectionHeader
        :eyebrow="eyebrow"
        :heading="heading"
        :heading-id="headingId"
        :subtext="subtext"
        variant="light"
        compact
      />

      <ul class="dark-benefits__grid">
        <li
          v-for="item in items"
          :key="item.title"
          class="dark-benefits__card"
        >
          <div class="dark-benefits__icon" aria-hidden="true">
            <AppIcon :name="item.icon" />
          </div>
          <h3 class="dark-benefits__title">{{ item.title }}</h3>
          <p class="dark-benefits__desc">{{ item.desc }}</p>
        </li>
      </ul>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.dark-benefits {
  background: linear-gradient(
    160deg,
    #111111 0%,
    var(--secondary-bg-color) 40%,
    #3d3418 100%
  );
  padding: 5rem 0;

  @include r.up(md) {
    padding: 6rem 0;
  }
}

.dark-benefits__grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;

  @include r.up(sm) {
    grid-template-columns: 1fr 1fr;
  }

  @include r.up(lg) {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
  }
}

.dark-benefits__card {
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 0.75rem;
  padding: 2rem 1.75rem;
  text-align: center;
  transition:
    background 0.25s ease,
    transform 0.25s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.12);
    transform: translateY(-3px);
  }
}

.dark-benefits__icon {
  width: 3.25rem;
  height: 3.25rem;
  border-radius: 50%;
  background: rgba(222, 182, 51, 0.15);
  border: 1px solid rgba(222, 182, 51, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.15rem;
  color: var(--tertiary-bg-color);
  font-size: 1.2rem;
}

.dark-benefits__title {
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
  margin: 0 0 0.6rem;
}

.dark-benefits__desc {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.65;
  margin: 0;
}
</style>
