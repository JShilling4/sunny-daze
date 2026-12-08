<script setup lang="ts">
import {
  companyAddressMapsUrl,
  companyAddressSingleLine,
  companyEmail,
  companyHours,
  firstServicePhone,
  servicePhoneHref,
} from "~/constants/company";

const phone = firstServicePhone();
</script>

<template>
  <section class="home-visit" aria-labelledby="home-visit-heading">
    <AppContainer>
      <div class="home-visit__grid">
        <img
          src="/images/visit.jpg"
          alt="Calm turquoise water under a pale sky"
        />
        <div>
          <h2 id="home-visit-heading">Visit the salon</h2>
          <a :href="companyAddressMapsUrl">{{ companyAddressSingleLine }}</a>
          <a v-if="phone" :href="servicePhoneHref(phone)">{{ phone.display }}</a>
          <a :href="`mailto:${companyEmail}`">{{ companyEmail }}</a>
          <ul>
            <li v-for="row in companyHours" :key="row.days">
              {{ row.days }}: {{ row.hours }}. Last tan {{ row.lastTan }}.
            </li>
          </ul>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-visit {
  padding: 4rem 0;
  color: var(--primary-bg-color);
}

.home-visit__grid {
  display: grid;
  gap: 1.5rem;

  @include r.up(md) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
  }
}

.home-visit img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.home-visit a,
.home-visit li {
  display: block;
  margin-top: 0.75rem;
}
</style>
