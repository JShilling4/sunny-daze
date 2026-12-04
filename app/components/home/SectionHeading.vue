<script setup lang="ts">
const {
  variant = "ink",
  headingId = undefined,
  subtext = undefined,
} = defineProps<{
  label: string;
  heading: string;
  headingId?: string;
  subtext?: string;
  variant?: "ink" | "inverse";
}>();
</script>

<template>
  <div
    class="home-section-heading"
    :class="{ 'home-section-heading--inverse': variant === 'inverse' }"
  >
    <p class="home-section-heading__label">{{ label }}</p>
    <h2 :id="headingId" class="home-section-heading__heading">
      {{ heading }}
    </h2>
    <p v-if="subtext" class="home-section-heading__subtext">{{ subtext }}</p>
  </div>
</template>

<style lang="scss" scoped>
.home-section-heading {
  text-align: left;
  max-width: 36rem;
}

.home-section-heading__label {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin: 0 0 0.8rem;
  font-size: 0.84rem;
  font-weight: 700;
  line-height: 1.3;
  color: #6b5310;

  &::before {
    content: "";
    width: 1.65rem;
    height: 2px;
    background: currentColor;
    flex-shrink: 0;
  }
}

.home-section-heading__heading {
  margin: 0 0 0.75rem;
  font-family: "Open Sans", sans-serif;
  font-style: normal;
  font-weight: 700;
  font-size: clamp(1.85rem, 3.5vw, 2.65rem);
  line-height: 1.12;
  letter-spacing: -0.02em;
  color: var(--secondary-bg-color);
  text-wrap: balance;
}

.home-section-heading__subtext {
  margin: 0;
  max-width: 34rem;
  font-size: 1.05rem;
  line-height: 1.6;
  color: #3a3a3a;
}

.home-section-heading--inverse {
  .home-section-heading__label {
    color: var(--tertiary-bg-color);
  }

  .home-section-heading__heading {
    color: #fff;
  }

  .home-section-heading__subtext {
    color: rgba(255, 255, 255, 0.76);
  }
}
</style>
