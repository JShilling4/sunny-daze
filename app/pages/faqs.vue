<script setup lang="ts">
import { faqs, faqCategories } from "~/constants/faqs";

useHead({
  title: "Frequently Asked Questions | []",
  meta: [
    {
      name: "description",
      content:
        "",
    },
    {
      property: "og:title",
      content: "Frequently Asked Questions | []",
    },
    {
      property: "og:description",
      content:
        "",
    },
    { property: "og:url", content: "https://[].com/faqs" },
  ],
  link: [{ rel: "canonical", href: "https://[].com/faqs" }],
});

const activeCategory = ref<string>("all");

const filteredFaqs = computed(() => {
  if (activeCategory.value === "all") return faqs;
  return faqs.filter((f) => f.category === activeCategory.value);
});
</script>

<template>
  <div>
    <SubpageHero
      heading="Frequently Asked Questions"
      subtitle=""
      eyebrow="FAQs"
    />

    <section class="faqs-page" aria-labelledby="faqs-heading">
      <AppContainer>
        <h2 id="faqs-heading" class="sr-only">All Questions</h2>

        <!-- Category filter -->
        <div class="faqs-filter" role="group" aria-label="Filter by category">
          <button
            type="button"
            class="faqs-filter__btn"
            :class="{ 'faqs-filter__btn--active': activeCategory === 'all' }"
            @click="activeCategory = 'all'"
          >
            All Questions
          </button>
          <button
            v-for="cat in faqCategories"
            :key="cat.id"
            type="button"
            class="faqs-filter__btn"
            :class="{ 'faqs-filter__btn--active': activeCategory === cat.id }"
            @click="activeCategory = cat.id"
          >
            {{ cat.label }}
          </button>
        </div>

        <div class="faqs-list">
          <FaqItem v-for="faq in filteredFaqs" :key="faq.id" :faq="faq" />
        </div>

        <!-- Still have questions? -->
        <div class="faqs-contact">
          <p class="faqs-contact__text">
            Don't see your question answered here?
          </p>
          <AppButton to="/contact" variant="secondary">
            Ask Us Directly
          </AppButton>
        </div>
      </AppContainer>
    </section>

    <CtaSection
      title="Ready to Get Started?"
      subtitle="Now that you know how we work, let's talk about what we can do for you."
    />
  </div>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.faqs-page {
  padding: 5rem 0;
  background: var(--primary-bg-color);
}

.faqs-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2.5rem;
}

.faqs-filter__btn {
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: transparent;
  color: rgba(255, 255, 255, 0.65);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    border-color 0.2s,
    background 0.2s,
    color 0.2s;

  &:hover {
    border-color: var(--secondary-bg-color);
    color: #fff;
  }

  &--active {
    background: var(--secondary-bg-color);
    border-color: var(--secondary-bg-color);
    color: #fff;
  }
}

.faqs-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 3.5rem;
}

.faqs-contact {
  text-align: center;
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.faqs-contact__text {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}
</style>
