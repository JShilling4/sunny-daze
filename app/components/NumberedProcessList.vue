<script setup lang="ts">
export interface NumberedProcessStep {
  number: string;
  title: string;
  desc: string;
}

defineProps<{
  eyebrow: string;
  heading: string;
  headingId?: string;
  steps: NumberedProcessStep[];
}>();
</script>

<template>
  <section class="numbered-process" :aria-labelledby="headingId">
    <AppContainer>
      <SectionHeader
        :eyebrow="eyebrow"
        :heading="heading"
        :heading-id="headingId"
      />

      <ol class="numbered-process__list">
        <li
          v-for="step in steps"
          :key="step.number"
          class="numbered-process__item"
        >
          <span class="numbered-process__number" aria-hidden="true">
            {{ step.number }}
          </span>
          <div class="numbered-process__body">
            <h3 class="numbered-process__title">{{ step.title }}</h3>
            <p class="numbered-process__desc">{{ step.desc }}</p>
          </div>
        </li>
      </ol>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.numbered-process {
  background: #fff;
  padding: 4.5rem 0;

  @include r.up(md) {
    padding: 5.5rem 0;
  }
}

.numbered-process__list {
  list-style: none;
  padding: 0;
  margin: 0 auto;
  max-width: 52rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.numbered-process__item {
  display: flex;
  gap: 1.25rem;
  align-items: flex-start;
  padding: 1.5rem 1.75rem;
  background: #f7f6f3;
  border-radius: 0.75rem;
  border: 1px solid #e4e0d8;
}

.numbered-process__number {
  flex-shrink: 0;
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--brand-gold-ink);
  line-height: 1;
  opacity: 0.85;
}

.numbered-process__title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--secondary-bg-color);
  margin: 0 0 0.4rem;
}

.numbered-process__desc {
  font-size: 0.95rem;
  line-height: 1.65;
  color: #333;
  margin: 0;
}
</style>
