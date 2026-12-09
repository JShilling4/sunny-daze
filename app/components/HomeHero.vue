<script setup lang="ts">
import { firstServicePhone, servicePhoneHref } from "~/constants/company";

const phone = firstServicePhone();
const reduceMotion = ref(false);
const videoFailed = ref(false);
const showVideo = computed(() => !reduceMotion.value && !videoFailed.value);

onMounted(() => {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sync = () => {
    reduceMotion.value = media.matches;
  };
  sync();
  media.addEventListener("change", sync);
  onUnmounted(() => media.removeEventListener("change", sync));
});
</script>

<template>
  <section class="home-hero" aria-labelledby="home-hero-heading">
    <div class="home-hero__media" aria-hidden="true">
      <img class="home-hero__poster" src="/images/hero-poster.jpg" alt="" />
      <video
        v-if="showVideo"
        class="home-hero__video"
        autoplay
        muted
        loop
        playsinline
        poster="/images/hero-poster.jpg"
        @error="videoFailed = true"
      >
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div class="home-hero__scrim"></div>
    </div>
    <AppContainer>
      <div class="home-hero__content">
        <div class="home-hero__copy">
          <p class="home-hero__eyebrow">Portage, Indiana</p>
          <h1 id="home-hero-heading">A Portage salon for every kind of tan</h1>
          <p>
            Sunny Daze has lay-down and stand-up beds at several levels, a
            VersaSpa spray tan, and red light therapy. Stop in on Central
            Avenue, or call and we’ll help you pick a place to start.
          </p>
          <div class="home-hero__actions">
            <AppButton
              v-if="phone"
              :href="servicePhoneHref(phone)"
              variant="tertiary"
              raised
            >
              Call {{ phone.display }}
            </AppButton>
            <AppButton to="/free-tan" variant="gold" raised>Free tan</AppButton>
          </div>
        </div>
        <figure class="home-hero__promo">
          <img
            class="home-hero__promo-photo"
            src="/images/hero-promo.jpg"
            alt=""
            width="534"
            height="569"
          />
        </figure>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 100svh;
  color: #fff;
}

.home-hero__media {
  position: absolute;
  inset: 0;
}

.home-hero__poster,
.home-hero__video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.home-hero__scrim {
  position: absolute;
  inset: 0;
  background: rgba(10, 32, 64, 0.55);
}

.home-hero__content {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 2rem;
  align-items: center;
  padding: 4rem 0;
  width: 100%;

  @include r.up(lg) {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    gap: 3rem;
  }
}

.home-hero__copy {
  max-width: 40rem;
}

.home-hero__promo {
  margin: 0;
  width: min(100%, 22rem);
  aspect-ratio: 165 / 176;
  justify-self: center;

  @include r.up(lg) {
    width: min(100%, 28rem);
    justify-self: end;
  }
}

.home-hero__promo-photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 18%;
  -webkit-mask-image: url("/images/hero-promo-mask.svg");
  mask-image: url("/images/hero-promo-mask.svg");
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
}

.home-hero__eyebrow {
  margin: 0 0 0.5rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.home-hero h1 {
  margin: 0 0 1rem;
  font-size: clamp(2.2rem, 5vw, 4rem);
  line-height: 1.05;
}

.home-hero__actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1.5rem;

  @include r.up(md) {
    flex-direction: row;
    flex-wrap: wrap;
  }
}
</style>
