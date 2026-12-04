<script setup lang="ts">
import {
  serviceAreaRadiusBlurb,
  serviceAreas,
  serviceAreaGeoPath,
} from "~/constants/service-areas";

const areaSubtext = `${serviceAreaRadiusBlurb} Don't see your city listed? Contact us anyway—we cover nearby townships and unincorporated addresses across Central Ohio.`;
</script>

<template>
  <section class="home-area" aria-labelledby="home-area-heading">
    <AppContainer>
      <div class="home-area__layout">
        <HomeSectionHeading
          class="home-area__intro"
          variant="inverse"
          label="Our Service Area"
          heading="Serving Greater Columbus, OH"
          heading-id="home-area-heading"
          :subtext="areaSubtext"
        />

        <figure class="home-area__map">
          <img
            src="/images/service-area-columbus-oh.webp"
            alt="Map of the Edward Home Repair service area around Columbus, Ohio, covering communities inside and near I-270 including Dublin, Westerville, Hilliard, Gahanna, Reynoldsburg, Pickerington, and Grove City."
            width="1254"
            height="1254"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div class="home-area__details">
          <ul class="home-area__list">
            <li v-for="area in serviceAreas" :key="area.slug">
              <NuxtLink
                :to="serviceAreaGeoPath(area.slug)"
                class="home-area__link"
              >
                <AppIcon
                  name="locationDot"
                  class="home-area__pin"
                  aria-hidden="true"
                />
                <span>{{ area.name }}</span>
              </NuxtLink>
            </li>
          </ul>

          <div class="home-area__cta">
            <AppButton to="/service-area" variant="outline-white">
              View Full Service Area
            </AppButton>
          </div>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-area {
  background: #1c1c1c;
  padding: 4.5rem 0;

  @include r.up(md) {
    padding: 5.5rem 0;
  }
}

.home-area__layout {
  display: grid;
  grid-template-areas:
    "intro"
    "map"
    "details";
  gap: 1.75rem;
  align-items: start;

  @include r.up(lg) {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
    grid-template-areas:
      "intro map"
      "details map";
    column-gap: 2.75rem;
    row-gap: 1.5rem;
  }

  @include r.up(xl) {
    grid-template-columns: minmax(0, 1fr) minmax(16rem, 32rem);
    column-gap: 4rem;
  }
}

.home-area__intro {
  grid-area: intro;
}

.home-area__map {
  grid-area: map;
  margin: 0;
  justify-self: center;
  width: min(100%, 22rem);

  @include r.up(md) {
    width: min(100%, 26rem);
  }

  @include r.up(lg) {
    grid-row: 1 / -1;
    align-self: center;
    width: 100%;
    max-width: 32rem;
  }

  img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 0.85rem;
  }
}

.home-area__details {
  grid-area: details;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.home-area__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 1.5rem;

  @include r.up(sm) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @include r.up(lg) {
    grid-template-columns: 1fr 1fr;
    column-gap: 2rem;
  }

  @include r.up(xl) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.home-area__link {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.8rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.98rem;
  font-weight: 600;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    color: var(--tertiary-bg-color);
  }

  &:focus-visible {
    outline: 2px solid var(--tertiary-bg-color);
    outline-offset: 2px;
  }
}

.home-area__pin {
  flex-shrink: 0;
  color: var(--tertiary-bg-color);
  font-size: 0.9rem;
}

.home-area__cta {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  margin-top: 0;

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
