<script setup lang="ts">
import { featuredTestimonials } from "~/constants/testimonials";

const testimonials = featuredTestimonials;
</script>

<template>
  <section
    v-if="testimonials.length"
    class="home-reviews"
    aria-labelledby="home-reviews-heading"
  >
    <AppContainer>
      <HomeSectionHeading
        label="After the Work"
        heading="What Owners Said Once the Job Was Done"
        heading-id="home-reviews-heading"
      />

      <ul class="home-reviews__list">
        <li
          v-for="review in testimonials"
          :key="review.id"
          class="home-reviews__item"
        >
          <div
            class="home-reviews__stars"
            role="img"
            :aria-label="`${review.stars} out of 5 stars`"
          >
            <AppIcon
              v-for="n in review.stars"
              :key="n"
              name="star"
              aria-hidden="true"
            />
          </div>
          <blockquote class="home-reviews__quote">
            {{ review.text }}
          </blockquote>
          <footer class="home-reviews__footer">
            <p class="home-reviews__name">{{ review.name }}</p>
            <p class="home-reviews__location">{{ review.location }}</p>
          </footer>
        </li>
      </ul>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-reviews {
  background: #fff;
  padding: 4.5rem 0;

  @include r.up(md) {
    padding: 5.5rem 0;
  }
}

.home-reviews__list {
  list-style: none;
  margin: 2.75rem 0 0;
  padding: 0;
  display: grid;
  gap: 2rem;

  @include r.up(md) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.5rem;
  }
}

.home-reviews__item {
  display: flex;
  flex-direction: column;
  padding-top: 1rem;
  border-top: 2px solid var(--tertiary-bg-color);
}

.home-reviews__stars {
  display: flex;
  gap: 0.2rem;
  margin-bottom: 0.85rem;
  color: var(--brand-gold-ink);
  font-size: 0.8rem;
}

.home-reviews__quote {
  margin: 0 0 1.25rem;
  font-size: 1.02rem;
  line-height: 1.6;
  color: #2a2a2a;
}

.home-reviews__footer {
  margin-top: auto;
}

.home-reviews__name,
.home-reviews__location {
  margin: 0;
}

.home-reviews__name {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--secondary-bg-color);
}

.home-reviews__location {
  font-size: 0.82rem;
  color: #666;
}
</style>
