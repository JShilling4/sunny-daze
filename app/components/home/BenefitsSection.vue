<script setup lang="ts">
import { thumbtackReviewCountLabel } from "~/constants/company";

const benefits = [
  {
    title: "Free Estimates",
    desc: "No-pressure, no-obligation inspections and estimates so you know exactly what needs to be done and what it will cost.",
  },
  {
    title: "Local Experts",
    desc: "Based in Columbus, Ohio. We work on homes in the neighborhoods around our shop.",
  },
  {
    title: "Experience",
    desc: "Over a decade of hands-on experience.",
  },
  {
    title: "Trusted",
    desc: `Licensed and insured. Top Pro on Thumbtack with ${thumbtackReviewCountLabel} 5-star reviews.`,
  },
] as const;
</script>

<template>
  <section class="home-benefits" aria-labelledby="home-benefits-heading">
    <AppContainer>
      <HomeSectionHeading
        variant="inverse"
        label="Why Choose Us"
        heading="A Columbus Team You Can Count On"
        heading-id="home-benefits-heading"
      />

      <ul class="home-benefits__list">
        <li
          v-for="item in benefits"
          :key="item.title"
          class="home-benefits__item"
        >
          <h3 class="home-benefits__title">
            <span class="home-benefits__check" aria-hidden="true">
              <AppIcon name="circleCheck" />
            </span>
            {{ item.title }}
          </h3>
          <p class="home-benefits__desc">{{ item.desc }}</p>
        </li>
      </ul>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-benefits {
  background: #141414;
  padding: 4.5rem 0;

  @include r.up(md) {
    padding: 5.5rem 0;
  }
}

.home-benefits__list {
  list-style: none;
  margin: 2.75rem 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr;
  border-top: 1px solid rgba(255, 255, 255, 0.14);

  @include r.up(md) {
    grid-template-columns: 1fr 1fr;
    column-gap: 3.5rem;
  }
}

.home-benefits__item {
  padding: 1.35rem 0 1.45rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.home-benefits__title {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin: 0 0 0.45rem;
  font-size: 1.15rem;
  font-weight: 700;
  color: #fff;
}

.home-benefits__check {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  width: 1.35rem;
  height: 1.35rem;
  color: var(--tertiary-bg-color);

  // Circle-check is a gold disc with the mark cut out. A black disc behind
  // the icon shows through that cutout as the check.
  &::before {
    content: "";
    position: absolute;
    inset: 14%;
    border-radius: 50%;
    background: #000;
  }

  :deep(svg) {
    position: relative;
    z-index: 1;
    display: block;
    width: 1.35rem;
    height: 1.35rem;
  }
}

.home-benefits__desc {
  margin: 0;
  padding-left: calc(1.35rem + 0.7rem);
  max-width: 36rem;
  font-size: 0.95rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.74);
}
</style>
