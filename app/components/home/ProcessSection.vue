<script setup lang="ts">
const steps = [
  {
    number: "01",
    title: "Free Inspection",
    desc: "We inspect the basement, crawl space, or foundation and show you the moisture, drainage, and structural problems. No charge.",
  },
  {
    number: "02",
    title: "Custom Plan",
    desc: "We write a plan for your home and walk through the work, the timeline, and the cost before anything starts.",
  },
  {
    number: "03",
    title: "Expert Repair",
    desc: "Our crew does the waterproofing or foundation repair and cleans up when the job is done.",
  },
] as const;
</script>

<template>
  <section class="home-process" aria-labelledby="home-process-heading">
    <AppContainer>
      <HomeSectionHeading
        label="Our Process"
        heading="From the Inspection to the Finished Repair"
        heading-id="home-process-heading"
        subtext="Basement waterproofing, crawl space work, and foundation repair follow the same three steps."
      />

      <ol class="home-process__steps">
        <li v-for="step in steps" :key="step.number" class="home-process__step">
          <span class="home-process__number" aria-hidden="true">
            {{ step.number }}
          </span>
          <h3 class="home-process__title">{{ step.title }}</h3>
          <p class="home-process__desc">{{ step.desc }}</p>
        </li>
      </ol>

      <div class="home-process__cta">
        <AppButton to="/free-estimate" variant="primary" raised>
          <span class="hide-mobile">Schedule Free Inspection</span>
          <span class="show-mobile-only">Free Inspection</span>
        </AppButton>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-process {
  background: #f3efe6;
  padding: 4.5rem 0 4.25rem;

  @include r.up(md) {
    padding: 5.5rem 0 5rem;
  }
}

.home-process__steps {
  list-style: none;
  margin: 2.75rem 0 0;
  padding: 0;
  display: grid;
  gap: 1.75rem;

  @include r.up(md) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0;
  }
}

.home-process__step {
  padding-top: 1.15rem;
  border-top: 2px solid var(--brand-gold-ink);

  @include r.up(md) {
    padding: 1.25rem 1.5rem 0;

    &:first-child {
      padding-left: 0;
    }

    &:last-child {
      padding-right: 0;
    }
  }
}

.home-process__number {
  display: block;
  margin-bottom: 0.65rem;
  font-size: 1.65rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--brand-gold-ink);
}

.home-process__title {
  margin: 0 0 0.5rem;
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--secondary-bg-color);
}

.home-process__desc {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: #333;
}

.home-process__cta {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  margin-top: 2.5rem;

  @include r.up(md) {
    align-items: flex-start;
  }

  :deep(.app-button) {
    width: 100%;
    box-sizing: border-box;
    text-align: center;

    @include r.up(md) {
      width: auto;
    }
  }
}
</style>
