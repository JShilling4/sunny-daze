<script setup lang="ts">
export interface FaqItem {
  question: string;
  answer: string;
}

const { openFirst = false } = defineProps<{
  eyebrow: string;
  heading: string;
  headingId?: string;
  faqs: FaqItem[];
  openFirst?: boolean;
}>();
</script>

<template>
  <section class="faq-section" :aria-labelledby="headingId">
    <AppContainer>
      <SectionHeader
        :eyebrow="eyebrow"
        :heading="heading"
        :heading-id="headingId"
      />

      <div class="faq-section__list">
        <details
          v-for="(faq, index) in faqs"
          :key="faq.question"
          class="faq-section__item"
          :open="openFirst && index === 0"
        >
          <summary class="faq-section__question">
            {{ faq.question }}
            <AppIcon
              name="chevronDown"
              class="faq-section__chevron"
              aria-hidden="true"
            />
          </summary>
          <p class="faq-section__answer">{{ faq.answer }}</p>
        </details>
      </div>

      <p class="faq-section__more">
        Have a question we did not cover?
        <NuxtLink to="/contact">Contact us</NuxtLink>
        or browse our
        <NuxtLink to="/faqs">full FAQ page</NuxtLink>.
      </p>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.faq-section {
  background: #f7f5f0;
  padding: 4.5rem 0;

  @include r.up(md) {
    padding: 5.5rem 0;
  }
}

.faq-section__list {
  max-width: 48rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.faq-section__item {
  background: #fff;
  border-radius: 0.6rem;
  border: 1px solid #e7e2d8;
  overflow: hidden;
}

.faq-section__question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.1rem 1.25rem;
  font-size: 1rem;
  font-weight: 700;
  color: var(--secondary-bg-color);
  cursor: pointer;
  list-style: none;

  &::-webkit-details-marker {
    display: none;
  }

  &::marker {
    content: "";
  }
}

.faq-section__chevron {
  flex-shrink: 0;
  font-size: 0.85rem;
  color: var(--brand-gold-ink);
  transition: transform 0.2s ease;
}

.faq-section__item[open] .faq-section__chevron {
  transform: rotate(180deg);
}

.faq-section__answer {
  margin: 0;
  padding: 0 1.25rem 1.15rem;
  font-size: 0.95rem;
  line-height: 1.7;
  color: #333;
}

.faq-section__more {
  text-align: center;
  margin: 2rem 0 0;
  line-height: 1.8;
  font-size: 0.95rem;
  color: #333;

  a {
    color: var(--brand-gold-ink);
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 0.15em;

    &:hover {
      color: var(--secondary-bg-color);
    }
  }
}
</style>
