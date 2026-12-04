<script setup lang="ts">
import type { AppIconName } from "~/constants/icons";
import { getServiceIllustration } from "~/constants/service-icons";

const {
  variant = "service",
  linkLabel = "Learn More",
  useIllustration = false,
  to,
} = defineProps<{
  icon?: AppIconName | null;
  title: string;
  desc: string;
  to: string;
  variant?: "service" | "related";
  linkLabel?: string;
  useIllustration?: boolean;
}>();

const illustrationSrc = computed(() => {
  if (!useIllustration || variant !== "service") {
    return undefined;
  }
  return getServiceIllustration(to);
});
</script>

<template>
  <li class="icon-link-card-item" :class="`icon-link-card-item--${variant}`">
    <NuxtLink
      :to="to"
      class="icon-link-card"
      :class="`icon-link-card--${variant}`"
    >
      <div v-if="illustrationSrc" class="icon-link-card__header">
        <img
          class="icon-link-card__illustration"
          :src="illustrationSrc"
          :alt="`${title} service illustration`"
          loading="lazy"
          width="80"
          height="80"
        />
        <h3 class="icon-link-card__title">{{ title }}</h3>
      </div>
      <template v-else>
        <div v-if="icon" class="icon-link-card__icon" aria-hidden="true">
          <AppIcon :name="icon" />
        </div>
        <h3 class="icon-link-card__title">{{ title }}</h3>
      </template>
      <p class="icon-link-card__desc">{{ desc }}</p>
      <span class="icon-link-card__link">
        {{ linkLabel }}
        <AppIcon name="arrowRight" aria-hidden="true" />
      </span>
    </NuxtLink>
  </li>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.icon-link-card-item {
  &--service {
    flex: 0 0 100%;

    @include r.up(sm) {
      flex: 0 0 calc(50% - 0.75rem);
    }

    @include r.up(lg) {
      flex: 0 0 calc(33.333% - 1rem);
    }
  }
}

.icon-link-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  border-radius: 0.75rem;
  text-decoration: none;
  color: inherit;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;

  &--service {
    background: #fff;
    padding: 1rem 1.75rem 1.5rem;
    border: 1px solid #e7e2d8;
    box-shadow: 0 2px 12px rgba(20, 20, 20, 0.06);

    &:hover,
    &:focus-visible {
      transform: translateY(-4px);
      box-shadow: 0 12px 32px rgba(20, 20, 20, 0.14);
      border-color: var(--brand-gold-ink);
    }

    &:focus-visible {
      outline: 2px solid var(--brand-gold-ink);
      outline-offset: 3px;
    }
  }

  &--related {
    background: #f7f6f3;
    border: 1px solid #e4e0d8;
    padding: 1.75rem 1.5rem;

    &:focus-visible {
      outline: 2px solid var(--brand-gold-ink);
      outline-offset: 2px;
    }
  }
}

.icon-link-card__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;

  &:not(&--illustration) {
    color: #fff;
    background: linear-gradient(135deg, var(--primary-bg-color), #7a600e);
  }

  .icon-link-card--service &:not(&--illustration) {
    width: 3.25rem;
    height: 3.25rem;
    border-radius: 0.6rem;
    font-size: 1.2rem;
    box-shadow: 0 4px 12px rgba(222, 182, 51, 0.28);
    margin-bottom: 1.15rem;
  }

  .icon-link-card--related & {
    width: 2.75rem;
    height: 2.75rem;
    border-radius: 0.5rem;
    font-size: 1rem;
  }
}

.icon-link-card__header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.icon-link-card__illustration {
  flex: 0 0 3.5rem;
  width: 4.5rem;
  height: 4.5rem;
  object-fit: contain;
  object-position: center;
  transition: transform 0.25s ease;

  .icon-link-card--service:hover & {
    transform: scale(1.07);
  }
}

.icon-link-card__title {
  font-weight: 700;
  color: var(--secondary-bg-color);
  margin: 0 0 0.65rem;

  .icon-link-card__header & {
    margin-bottom: 0;
  }

  .icon-link-card--service & {
    font-size: 1.1rem;
  }

  .icon-link-card--related & {
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
}

.icon-link-card__desc {
  color: #333;
  line-height: 1.65;
  flex: 1;
  margin: 0 0 1.35rem;

  .icon-link-card--service & {
    font-size: 0.92rem;
  }

  .icon-link-card--related & {
    font-size: 0.88rem;
    line-height: 1.6;
    margin-bottom: 1rem;
  }
}

.icon-link-card__link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--brand-gold-ink);
  text-decoration: none;
  margin-top: auto;
  transition:
    gap 0.2s ease,
    color 0.2s ease;

  .icon-link-card--service & {
    font-size: 0.85rem;
  }

  .icon-link-card--related & {
    font-size: 0.82rem;
    letter-spacing: 0.05em;
  }

  .icon-link-card:hover &,
  .icon-link-card:focus-visible & {
    color: var(--secondary-bg-color);
    gap: 0.7rem;
  }

  svg {
    font-size: 0.75em;
    transition: transform 0.2s ease;
  }

  .icon-link-card:hover & svg,
  .icon-link-card:focus-visible & svg {
    transform: translateX(2px);
  }
}
</style>
