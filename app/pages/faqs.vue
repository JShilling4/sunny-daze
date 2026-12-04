<script setup lang="ts">
import { faqs, faqCategories } from "~/constants/faqs";
import { companyName, servicePhones } from "~/constants/company";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  jsonLdScript,
} from "~/utils/structured-data";

const firstServicePhone = servicePhones[0]!;

const pagePath = "/faqs";
const pageUrl = absoluteUrl(pagePath);

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "FAQs", to: pagePath },
];

const pageTitle = `Frequently Asked Questions | ${companyName}`;
const metaDescription =
  "Answers about basement waterproofing, foundation repair, crawl space encapsulation, inspections, pricing, and warranties from Edward Home Repair in Central Ohio.";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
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
    ...(faqs.length > 0
      ? [
          {
            type: "application/ld+json",
            innerHTML: JSON.stringify(faqSchema),
          },
        ]
      : []),
    {
      type: "application/ld+json",
      innerHTML: jsonLdScript(buildBreadcrumbSchema(breadcrumbItems)),
    },
  ],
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
      eyebrow="Common Questions"
      :breadcrumbs="breadcrumbItems"
    />

    <section class="faqs-page" aria-labelledby="faqs-heading">
      <AppContainer>
        <h2 id="faqs-heading" class="sr-only">Browse questions by topic</h2>

        <div
          class="faqs-filter"
          role="group"
          aria-label="Filter questions by topic"
        >
          <button
            type="button"
            class="faqs-filter__btn"
            :class="{ 'faqs-filter__btn--active': activeCategory === 'all' }"
            :aria-pressed="activeCategory === 'all'"
            @click="activeCategory = 'all'"
          >
            All
          </button>
          <button
            v-for="cat in faqCategories"
            :key="cat.id"
            type="button"
            class="faqs-filter__btn"
            :class="{ 'faqs-filter__btn--active': activeCategory === cat.id }"
            :aria-pressed="activeCategory === cat.id"
            @click="activeCategory = cat.id"
          >
            {{ cat.label }}
          </button>
        </div>

        <div class="faqs-list">
          <details v-for="faq in filteredFaqs" :key="faq.id" class="faqs-item">
            <summary class="faqs-item__question">
              {{ faq.question }}
              <AppIcon
                name="chevronDown"
                class="faqs-item__chevron"
                aria-hidden="true"
              />
            </summary>
            <p class="faqs-item__answer">{{ faq.answer }}</p>
          </details>

          <p v-if="filteredFaqs.length === 0" class="faqs-empty">
            <template v-if="faqs.length === 0">
              No questions yet. Call or schedule an inspection and we will
              answer yours.
            </template>
            <template v-else>
              No questions in this category yet.
              <button
                type="button"
                class="faqs-empty__link"
                @click="activeCategory = 'all'"
              >
                View all questions
              </button>
            </template>
          </p>
        </div>

        <div class="faqs-contact">
          <p class="faqs-contact__text">
            Still have a question? We are happy to walk through your crawl space
            on a free inspection—no obligation.
          </p>
          <AppButton to="/free-estimate" variant="primary" raised>
            <span class="hide-mobile">Schedule Free Inspection</span>
            <span class="show-mobile-only">Free Inspection</span>
          </AppButton>
          <AppButton :href="firstServicePhone.tel" variant="outline-secondary">
            Call {{ firstServicePhone.display }}
          </AppButton>
        </div>
      </AppContainer>
    </section>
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
  padding: 4.5rem 0;
  background: #f7f5f0;

  @include r.up(md) {
    padding: 5.5rem 0;
  }
}

.faqs-filter {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 2.5rem;
}

.faqs-filter__btn {
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  border: 1px solid #e7e2d8;
  background: #fff;
  color: #333;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    border-color 0.2s,
    background 0.2s,
    color 0.2s;

  &:hover {
    border-color: var(--secondary-bg-color);
    color: var(--secondary-bg-color);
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
  gap: 0.65rem;
  margin: 0 auto 3.5rem;
  max-width: 48rem;
}

.faqs-item {
  background: #fff;
  border-radius: 0.6rem;
  border: 1px solid #e7e2d8;
  overflow: hidden;
}

.faqs-item__question {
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

.faqs-item__chevron {
  flex-shrink: 0;
  font-size: 0.85rem;
  color: var(--brand-gold-ink);
  transition: transform 0.2s ease;
}

.faqs-item[open] .faqs-item__chevron {
  transform: rotate(180deg);
}

.faqs-item__answer {
  margin: 0;
  padding: 0 1.25rem 1.15rem;
  font-size: 0.95rem;
  line-height: 1.7;
  color: #333;
}

.faqs-empty {
  margin: 0;
  font-size: 0.95rem;
  color: #333;
}

.faqs-empty__link {
  margin-left: 0.35rem;
  padding: 0;
  border: none;
  background: none;
  color: var(--brand-gold-ink);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 0.15em;
  cursor: pointer;

  &:hover {
    color: var(--secondary-bg-color);
  }
}

.faqs-contact {
  text-align: center;
  padding: 2.5rem 0 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 1rem;
  max-width: 36rem;
  margin: 0 auto;
  border-top: 1px solid #e7e2d8;

  :deep(.app-button) {
    width: 100%;
    box-sizing: border-box;
    text-align: center;

    @include r.up(md) {
      width: auto;
      align-self: center;
    }
  }
}

.faqs-contact__text {
  font-size: 1rem;
  color: #333;
  margin: 0;
}
</style>
