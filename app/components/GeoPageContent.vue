<script setup lang="ts">
import type { AppIconName } from "~/constants/icons";
import {
  serviceAreaGeoPath,
  serviceAreaRadiusBlurb,
  type ServiceAreaCity,
} from "~/constants/service-areas";

const props = defineProps<{
  cityData: ServiceAreaCity;
}>();

const city = computed(() => props.cityData.name);
const county = computed(() => props.cityData.county);
const nearbyCities = computed(() => props.cityData.nearbyCities as string[]);
const localBlurb = computed(() => props.cityData.localBlurb);
const localDetail = computed(() => props.cityData.localDetail);

interface GeoServiceLink {
  label: string;
  to: string;
}

interface GeoService {
  title: string;
  icon: AppIconName;
  bullets: string[];
  links: GeoServiceLink[];
}

const services: GeoService[] = [];

const trustPoints: string[] = [];
</script>

<template>
  <div class="geo-page">
    <section class="gp-intro">
      <AppContainer>
        <div class="gp-intro-inner">
          <p class="gp-intro-text">
            <strong>{{ city }}</strong>
            <strong>{{ county }}</strong>
          </p>
        </div>
      </AppContainer>
    </section>

    <section class="gp-services">
      <AppContainer>
        <h2 class="gp-services-heading">{{ city }}</h2>
        <div class="gp-service-cards">
          <article
            v-for="svc in services"
            :key="svc.title"
            class="gp-service-card"
          >
            <div class="gp-service-icon-wrap" aria-hidden="true">
              <AppIcon :name="svc.icon" class="gp-service-icon" />
            </div>
            <h3 class="gp-service-title">{{ svc.title }}</h3>
            <ul class="gp-service-bullets">
              <li v-for="(bullet, index) in svc.bullets" :key="index">
                {{ bullet }}
              </li>
            </ul>
            <ul class="gp-service-links">
              <li v-for="link in svc.links" :key="link.to">
                <NuxtLink :to="link.to" class="gp-service-link">
                  {{ link.label }}
                  <AppIcon
                    name="arrowRight"
                    class="gp-service-arrow"
                    aria-hidden="true"
                  />
                </NuxtLink>
              </li>
            </ul>
          </article>
        </div>
      </AppContainer>
    </section>

    <section class="gp-local">
      <AppContainer>
        <div class="gp-local-inner">
          <h2 class="gp-local-heading">{{ county }}</h2>
          <p v-if="localBlurb" class="gp-local-text">{{ localBlurb }}</p>
          <p v-if="localDetail" class="gp-local-text">{{ localDetail }}</p>
        </div>
      </AppContainer>
    </section>

    <section class="gp-why">
      <AppContainer>
        <div class="gp-why-inner">
          <h2 class="gp-why-heading">{{ city }}</h2>
          <ul class="gp-why-list">
            <li
              v-for="(point, index) in trustPoints"
              :key="index"
              class="gp-why-item"
            >
              <AppIcon
                name="circleCheck"
                class="gp-why-icon"
                aria-hidden="true"
              />
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </AppContainer>
    </section>

    <section class="gp-nearby">
      <AppContainer>
        <div class="gp-nearby-inner">
          <h2 class="gp-nearby-heading">{{ city }}</h2>
          <p class="gp-nearby-lead"></p>
          <ul class="gp-nearby-list">
            <li
              v-for="nearby in nearbyCities"
              :key="nearby"
              class="gp-nearby-item"
            >
              <AppIcon
                name="locationDot"
                class="gp-nearby-icon"
                aria-hidden="true"
              />
              <NuxtLink :to="serviceAreaGeoPath(nearby)" class="gp-nearby-link">
                {{ nearby }}
              </NuxtLink>
            </li>
          </ul>
          <p class="gp-nearby-note">
            <NuxtLink to="/service-area" class="gp-nearby-all-link">
              Service Area
            </NuxtLink>
            {{ serviceAreaRadiusBlurb }}
          </p>
        </div>
      </AppContainer>
    </section>

    <PageCta
      :heading="city"
      subtext=""
      heading-id="geo-page-cta-heading"
    />
  </div>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.geo-page {
  width: 100%;
}

.gp-intro {
  padding: 3.5rem 0 3rem;
  background: #fff;

  @include r.up(md) {
    padding: 4.5rem 0 3.5rem;
  }
}

.gp-intro-inner {
  max-width: 46rem;
  margin: 0 auto;
  text-align: center;
}

.gp-intro-text {
  font-size: 1.05rem;
  line-height: 1.85;
  color: #444;
  margin: 0 0 1rem;

  @include r.up(md) {
    font-size: 1.08rem;
  }

  &:last-child {
    margin-bottom: 0;
  }
}

.gp-services {
  padding: 3.5rem 0 4rem;
  background: linear-gradient(180deg, rgba(222, 182, 51, 0.12) 0%, #fff 60%);
  border-top: 1px solid rgba(17, 17, 17, 0.06);

  @include r.up(md) {
    padding: 4.5rem 0 5rem;
  }
}

.gp-services-heading {
  text-align: center;
  font-size: clamp(1.35rem, 3vw, 1.7rem);
  font-weight: 700;
  color: var(--secondary-bg-color);
  margin: 0 0 2.5rem;

  @include r.up(md) {
    margin-bottom: 3rem;
  }
}

.gp-service-cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @include r.up(md) {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.75rem;
  }
}

.gp-service-card {
  display: flex;
  flex-direction: column;
  padding: 1.75rem 1.5rem;
  background: #fff;
  border: 1px solid rgba(17, 17, 17, 0.1);
  border-radius: 14px;
  transition:
    box-shadow 0.25s ease,
    border-color 0.25s ease;

  &:hover {
    border-color: rgba(222, 182, 51, 0.35);
    box-shadow: 0 8px 28px rgba(17, 17, 17, 0.08);
  }
}

.gp-service-icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: rgba(222, 182, 51, 0.1);
  margin-bottom: 1.1rem;
}

.gp-service-icon {
  color: var(--brand-gold-ink);
  font-size: 1.25rem;
}

.gp-service-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--secondary-bg-color);
  margin: 0 0 0.85rem;
}

.gp-service-bullets {
  flex: 1;
  margin: 0 0 1.25rem;
  padding-left: 1.1rem;
  font-size: 0.92rem;
  line-height: 1.7;
  color: #333;

  li {
    margin-bottom: 0.35rem;
  }
}

.gp-service-links {
  list-style: none;
  margin: auto 0 0;
  padding: 0;
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: 0.5rem;
}

.gp-service-links li {
  display: block;
  min-width: 0;
}

.gp-service-link {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  width: 100%;
  max-width: 100%;
  font-size: 0.93rem;
  font-weight: 600;
  color: var(--brand-gold-ink);
  text-decoration: none;
  transition: gap 0.2s ease;

  &:hover {
    gap: 0.65rem;
  }
}

.gp-service-arrow {
  font-size: 0.82rem;
}

.gp-local {
  padding: 3.5rem 0;
  background: #f6f4ef;
  border-top: 1px solid rgba(17, 17, 17, 0.06);

  @include r.up(md) {
    padding: 4.5rem 0;
  }
}

.gp-local-inner {
  max-width: 48rem;
  margin: 0 auto;
}

.gp-local-heading {
  font-size: clamp(1.3rem, 2.8vw, 1.65rem);
  font-weight: 700;
  color: var(--secondary-bg-color);
  margin: 0 0 1.1rem;
  text-align: center;
}

.gp-local-text {
  font-size: 1.02rem;
  line-height: 1.85;
  color: #444;
  margin: 0 0 1rem;

  @include r.up(md) {
    font-size: 1.05rem;
  }

  &:last-child {
    margin-bottom: 0;
  }
}

.gp-why {
  padding: 3.5rem 0;
  background: #fff;
  border-top: 1px solid rgba(17, 17, 17, 0.06);

  @include r.up(md) {
    padding: 4.5rem 0;
  }
}

.gp-why-inner {
  max-width: 44rem;
  margin: 0 auto;
}

.gp-why-heading {
  font-size: clamp(1.3rem, 2.8vw, 1.65rem);
  font-weight: 700;
  color: var(--secondary-bg-color);
  margin: 0 0 1.75rem;
  text-align: center;
}

.gp-why-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.gp-why-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 1.02rem;
  line-height: 1.65;
  color: #333;
}

.gp-why-icon {
  flex-shrink: 0;
  color: var(--brand-gold-ink);
  font-size: 1.05rem;
  margin-top: 0.22rem;
}

.gp-nearby {
  padding: 3.5rem 0;
  background: #f6f4ef;
  border-top: 1px solid rgba(17, 17, 17, 0.06);

  @include r.up(md) {
    padding: 4rem 0;
  }
}

.gp-nearby-inner {
  max-width: 44rem;
  margin: 0 auto;
  text-align: center;
}

.gp-nearby-heading {
  font-size: clamp(1.25rem, 2.5vw, 1.55rem);
  font-weight: 700;
  color: var(--secondary-bg-color);
  margin: 0 0 0.65rem;
}

.gp-nearby-lead {
  font-size: 1rem;
  line-height: 1.75;
  color: #333;
  margin: 0 0 1.5rem;
}

.gp-nearby-list {
  list-style: none;
  margin: 0 0 1.5rem;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem 1.25rem;
}

.gp-nearby-item {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 1rem;
}

.gp-nearby-icon {
  color: var(--brand-gold-ink);
  font-size: 0.9rem;
}

.gp-nearby-link {
  font-weight: 600;
  color: var(--secondary-bg-color);
  text-decoration: none;

  &:hover {
    color: var(--brand-gold-ink);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
}

.gp-nearby-note {
  font-size: 0.95rem;
  line-height: 1.7;
  color: #666;
  margin: 0;
}

.gp-nearby-all-link {
  color: var(--brand-gold-ink);
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
}
</style>
