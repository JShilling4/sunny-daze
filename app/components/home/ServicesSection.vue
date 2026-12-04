<script setup lang="ts">
import { getServiceIllustration } from "~/constants/service-icons";
import { homeServicesByGroup } from "~/constants/services";

const serviceGroups = homeServicesByGroup();
</script>

<template>
  <section class="home-services" aria-labelledby="home-services-heading">
    <AppContainer>
      <div class="home-services__layout">
        <HomeSectionHeading
          label="What We Fix"
          heading="Basement, Drainage & Crawl Space Services"
          heading-id="home-services-heading"
        />

        <div class="home-services__panel">
          <ul class="home-services__groups">
            <li
              v-for="group in serviceGroups"
              :key="group.id"
              class="home-services__group"
            >
              <h3 class="home-services__group-label">{{ group.label }}</h3>
              <ul class="home-services__list">
                <li
                  v-for="service in group.services"
                  :key="service.path"
                  class="home-services__row"
                >
                  <NuxtLink :to="service.path" class="home-services__link">
                    <img
                      class="home-services__icon"
                      :src="getServiceIllustration(service.path)"
                      alt=""
                      width="56"
                      height="56"
                    />
                    <span class="home-services__copy">
                      <span class="home-services__title">{{ service.name }}</span>
                      <span class="home-services__desc">{{ service.symptom }}</span>
                    </span>
                    <AppIcon
                      name="arrowRight"
                      class="home-services__arrow"
                      aria-hidden="true"
                    />
                  </NuxtLink>
                </li>
              </ul>
            </li>
          </ul>

          <div class="home-services__unsure">
            <p class="home-services__unsure-copy">
              Not sure what you're dealing with?
            </p>
            <AppButton to="/free-estimate" variant="primary" raised>
              Get a free inspection
            </AppButton>
          </div>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-services {
  background: #fff;
  padding: 4.5rem 0 4.25rem;

  @include r.up(md) {
    padding: 5.75rem 0 5.25rem;
  }
}

.home-services__layout {
  display: grid;
  gap: 2rem;

  @include r.up(lg) {
    grid-template-columns: minmax(16rem, 0.78fr) minmax(0, 1.22fr);
    gap: 4rem;
    align-items: start;
  }
}

.home-services__groups {
  list-style: none;
  margin: 0;
  padding: 0;
}

.home-services__group + .home-services__group {
  margin-top: 1.35rem;
}

.home-services__group-label {
  margin: 0 0 0.35rem;
  padding: 0.5rem 0.85rem;
  background: #141414;
  color: var(--tertiary-bg-color);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1.2;
  text-transform: uppercase;
}

.home-services__list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.home-services__row + .home-services__row {
  border-top: 1px solid #cfc6b8;
}

.home-services__link {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  min-height: 4.75rem;
  padding: 0.95rem 0.35rem;
  text-decoration: none;
  color: inherit;

  &:hover,
  &:focus-visible {
    background: #f7f4ee;

    .home-services__title {
      color: #6b5310;
    }

    .home-services__arrow {
      transform: translateX(0.2rem);
      color: #6b5310;
    }
  }

  &:focus-visible {
    outline: 2px solid #6b5310;
    outline-offset: 2px;
    border-radius: 0.45rem;
  }
}

.home-services__icon {
  display: block;
  flex-shrink: 0;
  width: 3.5rem;
  height: 3.5rem;
  object-fit: contain;
}

.home-services__copy {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
  flex: 1;
}

.home-services__title {
  font-size: 1.08rem;
  font-weight: 700;
  line-height: 1.25;
  color: var(--secondary-bg-color);
  transition: color 0.15s ease;
}

.home-services__desc {
  font-size: 0.94rem;
  line-height: 1.4;
  color: #3d3d3d;
}

.home-services__arrow {
  flex-shrink: 0;
  font-size: 1rem;
  color: #6b5310;
  transition:
    transform 0.15s ease,
    color 0.15s ease;
}

.home-services__unsure {
  display: grid;
  gap: 0.85rem;
  margin-top: 1.5rem;
  padding: 1.1rem 0 0;
  overflow: hidden;
  background: #f4f0e8;
  border-radius: 0.75rem;

  @include r.up(md) {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 1.25rem;
    padding: 1.15rem 1.25rem;
    overflow: visible;
  }

  :deep(.app-button) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 3rem;
    padding: 0.85rem 1.35rem;
    border-radius: 0;
    text-align: center;
    box-sizing: border-box;

    @include r.up(md) {
      width: auto;
      border-radius: var(--button-border-radius);
    }
  }
}

.home-services__unsure-copy {
  margin: 0;
  padding: 0 1.15rem;
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--secondary-bg-color);

  @include r.up(md) {
    padding: 0;
  }
}
</style>
