<script setup lang="ts">
defineProps<{
  eyebrow: string;
  heading: string;
  headingId?: string;
  subtext: string;
  items: string[];
  ctaTo?: string;
  ctaLabel?: string;
}>();
</script>

<template>
  <section class="signs-checklist" :aria-labelledby="headingId">
    <AppContainer>
      <div class="signs-checklist__inner">
        <div class="signs-checklist__content">
          <SectionHeader
            :eyebrow="eyebrow"
            :heading="heading"
            :heading-id="headingId"
            :subtext="subtext"
            align="start"
          />
          <AppButton
            v-if="ctaTo && ctaLabel"
            :to="ctaTo"
            variant="primary"
          >
            {{ ctaLabel }}
          </AppButton>
        </div>

        <ul class="signs-checklist__list">
          <li
            v-for="item in items"
            :key="item"
            class="signs-checklist__item"
          >
            <AppIcon name="circleCheck" aria-hidden="true" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.signs-checklist {
  background: #fff;
  padding: 4.5rem 0;
  border-top: 1px solid #e8e4dc;

  @include r.up(md) {
    padding: 5.5rem 0;
  }
}

.signs-checklist__inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: start;

  @include r.up(lg) {
    grid-template-columns: 1fr 1fr;
    gap: 3.5rem;
  }
}

.signs-checklist__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.signs-checklist__item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem 1.15rem;
  background: #f7f5f0;
  border-radius: 0.5rem;
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--secondary-bg-color);

  svg {
    flex-shrink: 0;
    margin-top: 0.15rem;
    color: #16a34a;
    font-size: 1rem;
  }
}
</style>
