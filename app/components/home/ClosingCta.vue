<script setup lang="ts">
import { servicePhones } from "~/constants/company";

const firstServicePhone = servicePhones[0]!;
</script>

<template>
  <section class="home-close" aria-labelledby="home-close-heading">
    <AppContainer>
      <div class="home-close__inner">
        <div>
          <h2 id="home-close-heading" class="home-close__heading">
            Book the Inspection
          </h2>
          <p class="home-close__subtext">
            We look at the basement, crawl space, or foundation and tell you
            what it needs, and what it costs, before any work starts.
          </p>
        </div>
        <div class="home-close__actions">
          <AppButton to="/free-estimate" variant="primary" raised>
            Get a Free Estimate
          </AppButton>
          <AppButton :href="firstServicePhone.tel" variant="outline-secondary">
            <AppIcon name="phone" aria-hidden="true" />
            {{ firstServicePhone.display }}
          </AppButton>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-close {
  background: var(--tertiary-bg-color);
  padding: 3.25rem 0;

  @include r.up(md) {
    padding: 3.75rem 0;
  }
}

.home-close__inner {
  display: grid;
  gap: 1.5rem;

  @include r.up(md) {
    grid-template-columns: minmax(0, 1.4fr) auto;
    align-items: center;
    gap: 2.5rem;
  }
}

.home-close__heading {
  margin: 0 0 0.55rem;
  font-family: "Open Sans", sans-serif;
  font-style: normal;
  font-weight: 700;
  font-size: clamp(1.7rem, 3vw, 2.35rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: #141414;
  text-wrap: balance;
}

.home-close__subtext {
  margin: 0;
  max-width: 38rem;
  font-size: 1.02rem;
  line-height: 1.55;
  color: rgba(20, 20, 20, 0.82);
}

.home-close__actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.75rem;

  @include r.up(md) {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
  }

  :deep(.app-button) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
    box-sizing: border-box;
    text-align: center;

    @include r.up(md) {
      width: auto;
    }
  }
}
</style>
