<script setup lang="ts">
import {
  servicePhones,
  googleReviewUrl,
  googleReviewRating,
  googleReviewCountLabel,
  thumbtackProfileUrl,
  thumbtackReviewRating,
  thumbtackReviewCountLabel,
  yelpProfileUrl,
  yelpReviewRating,
  yelpReviewCountLabel,
} from "~/constants/company";

const firstServicePhone = servicePhones[0]!;
const heroBackground = "/images/hero_bg.webp";
const heroWorkCollage = "/images/hero_work_collage.webp";
</script>

<template>
  <section class="home-hero">
    <div class="home-hero__bg" aria-hidden="true">
      <img
        class="home-hero__bg-image"
        :src="heroBackground"
        alt=""
        loading="eager"
        fetchpriority="high"
        decoding="async"
      />
    </div>
    <div class="home-hero__gradient" aria-hidden="true"></div>
    <div class="overlay" aria-hidden="true"></div>
    <AppContainer>
      <div class="hero-inner">
        <div class="content-block">
          <p class="hero-eyebrow">
            Columbus Waterproofing &amp; Foundation Repair
          </p>
          <h1 class="hero-heading">
            Protecting Homes From Water &amp; Foundation Damage
          </h1>
          <p class="hero-subtext">
            With over a decade of hands-on experience, Edward Home Repair will
            diagnose and fix your foundation, drainage, and crawl space issues.
          </p>
          <div class="btn-container">
            <AppButton to="/free-estimate" variant="gold" raised>
              Get a Free Estimate
            </AppButton>
            <AppButton
              :href="firstServicePhone.tel"
              variant="outline-white"
              class="hero-phone-btn"
            >
              <AppIcon
                name="phone"
                class="hero-phone-btn__icon"
                aria-hidden="true"
              />
              <span>{{ firstServicePhone.display }}</span>
            </AppButton>
          </div>

          <div class="review-badges">
            <a
              :href="thumbtackProfileUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="review-badge"
              :aria-label="`Edward Home Repair on Thumbtack, ${thumbtackReviewRating} star rating from ${thumbtackReviewCountLabel} reviews`"
            >
              <svg
                class="review-badge__logo review-badge__logo--thumbtack"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0" />
                <path
                  fill="#fff"
                  d="M8.973 10.385a3.7 3.7 0 0 1-.564 1.957L8 13l-.409-.658a3.7 3.7 0 0 1-.564-1.957v-3.14C7.51 6.62 8.231 6.4 8.973 6.4zM4 5.69V4h8v1.69z"
                />
              </svg>
              <span class="review-badge__body">
                <span class="review-badge__line">
                  <span class="review-badge__rating">{{
                    thumbtackReviewRating.toFixed(1)
                  }}</span>
                  <span class="review-badge__stars" aria-hidden="true">
                    <AppIcon
                      v-for="n in thumbtackReviewRating"
                      :key="n"
                      name="star"
                    />
                  </span>
                </span>
                <span class="review-badge__count"
                  >{{ thumbtackReviewCountLabel }} reviews</span
                >
              </span>
            </a>

            <a
              :href="yelpProfileUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="review-badge"
              :aria-label="`Edward Home Repair on Yelp, ${yelpReviewRating} star rating from ${yelpReviewCountLabel} reviews`"
            >
              <AppIcon
                name="yelp"
                class="review-badge__logo review-badge__logo--yelp"
                aria-hidden="true"
              />
              <span class="review-badge__body">
                <span class="review-badge__line">
                  <span class="review-badge__rating">{{
                    yelpReviewRating.toFixed(1)
                  }}</span>
                  <span class="review-badge__stars" aria-hidden="true">
                    <AppIcon
                      v-for="n in yelpReviewRating"
                      :key="n"
                      name="star"
                    />
                  </span>
                </span>
                <span class="review-badge__count"
                  >{{ yelpReviewCountLabel }} reviews</span
                >
              </span>
            </a>

            <a
              :href="googleReviewUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="review-badge"
              :aria-label="`Edward Home Repair on Google, ${googleReviewRating} star rating from ${googleReviewCountLabel} reviews`"
            >
              <svg
                class="review-badge__logo"
                viewBox="0 0 24 24"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span class="review-badge__body">
                <span class="review-badge__line">
                  <span class="review-badge__rating">{{
                    googleReviewRating.toFixed(1)
                  }}</span>
                  <span class="review-badge__stars" aria-hidden="true">
                    <AppIcon
                      v-for="n in googleReviewRating"
                      :key="n"
                      name="star"
                    />
                  </span>
                </span>
                <span class="review-badge__count"
                  >{{ googleReviewCountLabel }} reviews</span
                >
              </span>
            </a>
          </div>
        </div>

        <figure class="hero-collage">
          <img
            class="hero-collage__image"
            :src="heroWorkCollage"
            alt="Finished crawl space encapsulation, foundation repair, sump pump, and basement waterproofing"
            width="1376"
            height="768"
            loading="eager"
            decoding="async"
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
  justify-content: center;
  align-items: center;
  min-height: 560px;
  background-color: #111111;
  z-index: 1;
  overflow: hidden;

  @include r.up(sm) {
    min-height: 600px;
  }

  @include r.up(md) {
    min-height: 660px;
  }

  @include r.up(lg) {
    min-height: 680px;
  }

  @include r.up(xl) {
    min-height: 720px;
  }
}

.home-hero__bg,
.home-hero__gradient,
.overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.home-hero__bg {
  overflow: hidden;
}

.home-hero__bg-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.home-hero__gradient {
  background: linear-gradient(
    180deg,
    rgba(12, 14, 18, 0.78) 0%,
    rgba(12, 14, 18, 0.62) 55%,
    rgba(12, 14, 18, 0.72) 100%
  );

  @include r.up(lg) {
    background: linear-gradient(
      90deg,
      rgba(12, 14, 18, 0.86) 0%,
      rgba(12, 14, 18, 0.72) 34%,
      rgba(12, 14, 18, 0.42) 62%,
      rgba(12, 14, 18, 0.28) 100%
    );
  }
}

.overlay {
  background: repeating-linear-gradient(
    -55deg,
    transparent,
    transparent 40px,
    rgba(255, 255, 255, 0.018) 40px,
    rgba(255, 255, 255, 0.018) 41px
  );
}

// ── Layout ───────────────────────────────────────────────────────────────────

.hero-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: 1.75rem;
  padding: 3rem 0 2.25rem;

  @include r.up(md) {
    gap: 2rem;
    padding: 3.5rem 0 2.75rem;
  }

  @include r.up(lg) {
    grid-template-columns: minmax(0, 1.05fr) minmax(16rem, 0.95fr);
    gap: 2.5rem;
    padding: 3.75rem 0;
  }

  @include r.up(xl) {
    gap: 3.25rem;
    padding: 4.25rem 0;
  }
}

// ── Copy block ───────────────────────────────────────────────────────────────

.content-block {
  container-type: inline-size;
  position: relative;
  text-align: center;
  width: 100%;
  max-width: 40rem;
  margin: 0 auto;

  @include r.up(lg) {
    text-align: left;
    max-width: none;
    margin: 0;
  }
}

.hero-collage {
  position: relative;
  z-index: 1;
  margin: 0 auto;
  width: 100%;
  min-width: 0;
  max-width: 40rem;
  border-radius: 0.75rem;
  overflow: hidden;
  box-shadow:
    0 16px 40px rgba(0, 0, 0, 0.4),
    0 0 0 1px rgba(255, 255, 255, 0.14);

  @include r.up(lg) {
    max-width: none;
    margin: 0;
    border-radius: 0.9rem;
  }
}

.hero-collage__image {
  display: block;
  width: 100%;
  height: auto;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: clamp(0.68rem, 1.5vw, 0.78rem);
  font-weight: 500;
  letter-spacing: 0.01em;
  color: #deb633;
  margin-bottom: 1rem;
  padding: 0.6rem 0.85rem 0.6rem 0.85rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 2rem;
  background: rgba(255, 255, 255, 0.06);
}

.hero-heading {
  font-size: clamp(2.1rem, 5.5vw, 3.75rem);
  font-family: "Open Sans", sans-serif;
  font-style: italic;
  font-weight: 700;
  margin-bottom: 1.25rem;
  color: #fff;
  line-height: 1.25;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.4);
  text-wrap: balance;
}

.hero-subtext {
  font-size: clamp(1.05rem, 2.2vw, 1.15rem);
  font-weight: 400;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.82);
  margin-bottom: 2.5rem;
  max-width: 580px;
  margin-left: auto;
  margin-right: auto;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.4);

  @include r.up(lg) {
    max-width: none;
    width: 100%;
    margin-left: 0;
    margin-right: 0;
    font-size: 1.05rem;
    line-height: 1.6;
    text-wrap: pretty;
  }

  @include r.up(xl) {
    font-size: 1.1rem;
    line-height: 1.55;
  }
}

.btn-container {
  display: grid;
  grid-template-columns: 1fr;
  width: 100%;
  margin-inline: auto;
  align-items: stretch;
  gap: 0.75rem;

  @include r.up(md) {
    grid-template-columns: 1fr 1fr;
    width: max-content;
    max-width: 100%;
    gap: 0.85rem;
  }

  @include r.up(lg) {
    margin-inline: 0;
  }

  :deep(.app-button) {
    margin: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 3.25rem;
    white-space: nowrap;
    letter-spacing: 0.01em;
    font-size: 1.0625rem;
    line-height: 1.2;
    padding: 0.95rem 1.5rem;
  }

  @include r.up(md) {
    :deep(.app-button) {
      min-width: 15.75rem;
      padding-inline: 1.75rem;
    }
  }

  // Icon stays in the side padding so the number is centered in the button
  :deep(.hero-phone-btn) {
    position: relative;
  }

  :deep(.hero-phone-btn__icon) {
    position: absolute;
    left: 1.2rem;
    width: 1em;
    height: 1em;
    pointer-events: none;
  }
}

// ── Review badges ────────────────────────────────────────────────────────────

.review-badges {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.65rem;
  margin-top: 1.75rem;

  @include r.up(lg) {
    justify-content: flex-start;
  }
}

.review-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.45rem 0.85rem 0.45rem 0.55rem;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 0.7rem;
  background: rgba(255, 255, 255, 0.08);
  text-decoration: none;
  transition:
    background 0.2s ease,
    border-color 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.14);
    border-color: rgba(255, 255, 255, 0.28);
  }
}

.review-badge__logo {
  width: 1.65rem;
  height: 1.65rem;
  flex-shrink: 0;
}

.review-badge__logo--thumbtack {
  color: #009fd9;
}

.review-badge__logo--yelp {
  color: #d32323;
}

.review-badge__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.2rem;
}

.review-badge__line {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.review-badge__rating {
  font-size: 0.88rem;
  font-weight: 700;
  color: #fff;
  line-height: 1;
}

.review-badge__stars {
  display: inline-flex;
  gap: 0.08rem;
  color: #deb633;
  font-size: 0.68rem;
  line-height: 1;
}

.review-badge__count {
  display: inline-flex;
  align-items: center;
  gap: 0.28rem;
  font-size: 0.72rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1;
}
</style>
