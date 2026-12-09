<script setup lang="ts">
import { firstServicePhone, servicePhoneHref } from "~/constants/company";

const {
  heading,
  subtext,
  buttonText = "",
  buttonTo = "/contact",
} = defineProps<{
  heading: string;
  subtext: string;
  headingId?: string;
  buttonText?: string;
  buttonTo?: string;
}>();

const phone = firstServicePhone();
</script>

<template>
  <section class="page-cta" :aria-labelledby="headingId">
    <div class="page-cta__overlay" aria-hidden="true"></div>
    <AppContainer>
      <div class="page-cta__inner">
        <h2 :id="headingId" class="page-cta__heading">
          {{ heading }}
        </h2>
        <p class="page-cta__subtext">{{ subtext }}</p>
        <div class="page-cta__actions">
          <AppButton :to="buttonTo" variant="white" raised>
            {{ buttonText }}
          </AppButton>
          <AppButton
            v-if="phone"
            :href="servicePhoneHref(phone)"
            variant="outline-white"
          >
            <AppIcon name="phone" aria-hidden="true" />
            {{ phone.display }}
          </AppButton>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.page-cta {
  position: relative;
  background: linear-gradient(135deg, #111111 0%, #1c1c1c 50%, #3d3418 100%);
  padding: 5rem 0;
  overflow: hidden;

  @include r.up(md) {
    padding: 6rem 0;
  }
}

.page-cta__overlay {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    -55deg,
    transparent,
    transparent 40px,
    rgba(255, 255, 255, 0.018) 40px,
    rgba(255, 255, 255, 0.018) 41px
  );
  pointer-events: none;
}

.page-cta__inner {
  position: relative;
  text-align: center;
  max-width: 720px;
  margin: 0 auto;
}

.page-cta__heading {
  font-family: "Open Sans", sans-serif;
  font-style: italic;
  font-size: clamp(1.9rem, 4.5vw, 3rem);
  font-weight: 700;
  color: #fff;
  margin: 0 0 1rem;
  line-height: 1.2;
  text-wrap: balance;
}

.page-cta__subtext {
  font-size: clamp(0.95rem, 2vw, 1.1rem);
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.7;
  margin: 0 0 2.5rem;
}

.page-cta__actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 1.25rem;

  :deep(.app-button) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
    box-sizing: border-box;
    text-align: center;
  }

  @include r.up(md) {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2rem;

    :deep(.app-button) {
      width: auto;
    }
  }
}
</style>
