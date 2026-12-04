<script setup lang="ts">
// Shared section heading styles for in-page sections. Use this component
// (or a section wrapper that renders it) instead of custom eyebrow/heading markup.
const {
  variant = "default",
  compact = false,
  align = "center",
} = defineProps<{
  eyebrow?: string;
  heading: string;
  headingId?: string;
  subtext?: string;
  variant?: "default" | "light";
  compact?: boolean;
  align?: "center" | "start";
}>();

const isLight = computed(() => variant === "light");
</script>

<template>
  <div
    class="section-header"
    :class="{
      'section-header--light': isLight,
      'section-header--compact': compact,
      'section-header--start': align === 'start',
    }"
  >
    <p
      v-if="eyebrow"
      class="section-eyebrow"
      :class="{ 'section-eyebrow--light': isLight }"
    >
      {{ eyebrow }}
    </p>
    <h2
      :id="headingId"
      class="section-heading"
      :class="{ 'section-heading--light': isLight }"
    >
      {{ heading }}
    </h2>
    <p
      v-if="subtext"
      class="section-subtext"
      :class="{ 'section-subtext--light': isLight }"
    >
      {{ subtext }}
    </p>
  </div>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.section-header {
  text-align: center;
  margin-bottom: 3rem;

  @include r.up(md) {
    margin-bottom: 3.5rem;
  }

  &--light.section-header--compact,
  &--compact {
    margin-bottom: 2.5rem;
  }

  &--light:not(&--compact) {
    margin-bottom: 2.75rem;
  }

  &--start {
    text-align: left;
    margin-bottom: 0;

    &:has(.section-subtext) .section-heading {
      margin-bottom: 0.5rem;
    }

    &:not(:has(.section-subtext)) .section-heading {
      margin-bottom: 1.25rem;
    }

    .section-subtext {
      margin-left: 0;
      margin-right: 0;
      max-width: none;
      margin-bottom: 1.75rem;
    }
  }
}

.section-eyebrow {
  display: inline-block;
  font-family: "Open Sans", sans-serif;
  font-style: italic;
  font-size: clamp(0.85rem, 2.4vw, 1.2rem);
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--brand-gold-ink);
  margin-bottom: clamp(0.75rem, 2vw, 1rem);

  @include r.up(lg) {
    letter-spacing: 0.14em;
  }

  &--light {
    color: var(--tertiary-bg-color);
  }
}

.section-heading {
  font-family: "Open Sans", sans-serif;
  font-style: italic;
  font-size: clamp(1.7rem, 4vw, 2.6rem);
  font-weight: 700;
  color: var(--secondary-bg-color);
  line-height: 1.2;
  margin: 0 0 1rem;

  &--light {
    color: #fff;
  }
}

.section-subtext {
  font-size: clamp(0.95rem, 2vw, 1.1rem);
  color: #333;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.7;

  &--light {
    color: rgba(255, 255, 255, 0.78);
  }
}
</style>
