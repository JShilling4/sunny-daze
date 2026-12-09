<script setup lang="ts">
import { siteServices } from "~/constants/services";

const linkLabel: Record<string, string> = {
  tanning: "See tanning",
  "sunless-tanning": "See sunless tanning",
  "red-light-therapy": "See red light therapy",
};
</script>

<template>
  <section class="home-services" aria-labelledby="home-services-heading">
    <AppContainer>
      <h2 id="home-services-heading">Three ways to glow</h2>
      <p>
        Pick a bed, a spray tan, or a red light session. The staff can help
        you choose on your first visit.
      </p>
      <ul class="home-services__grid">
        <li v-for="service in siteServices" :key="service.path">
          <article>
            <img
              :src="service.image"
              :alt="service.imageAlt"
              loading="lazy"
            />
            <h3>{{ service.name }}</h3>
            <p>{{ service.summary }}</p>
            <NuxtLink :to="service.path">{{ linkLabel[service.slug] }}</NuxtLink>
          </article>
        </li>
      </ul>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-services {
  background: var(--base-light-bg-color);
  padding: 4rem 0;
  color: var(--primary-bg-color);
}

.home-services__grid {
  display: grid;
  gap: 1.5rem;
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;

  @include r.up(lg) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.home-services img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}
</style>
