<script setup lang="ts">
import {
  companyAddress,
  companyAddressSingleLine,
  companyEmail,
  companyName,
  companySiteUrl,
  firstServicePhone,
} from "~/constants/company";
import { absoluteUrl } from "~/utils/structured-data";

const phone = firstServicePhone();
const hasCompanyAddress = [
  companyAddress.streetLine1,
  companyAddress.city,
  companyAddress.state,
  companyAddress.postalCode,
].some((part) => part !== "");

const pagePath = "/privacy-policy";
const pageUrl = absoluteUrl(pagePath);

const pageTitle = "";
const metaDescription = "";

useHead({
  title: pageTitle,
  meta: [
    { name: "description", content: metaDescription },
    { property: "og:title", content: pageTitle },
    { property: "og:description", content: metaDescription },
    { property: "og:url", content: pageUrl },
    { property: "og:type", content: "website" },
    { name: "twitter:title", content: pageTitle },
    { name: "twitter:description", content: metaDescription },
  ],
  link: [{ rel: "canonical", href: pageUrl }],
});
</script>

<template>
  <div>
    <SubpageHero heading="" eyebrow="" />

    <section class="privacy-page" aria-labelledby="privacy-heading">
      <AppContainer>
        <article class="privacy-content">
          <p class="privacy-content__updated"></p>

          <p v-if="companySiteUrl">
            <a :href="companySiteUrl">{{ companySiteUrl.replace("https://", "") }}</a>
          </p>

          <h2 id="privacy-heading"></h2>
          <p></p>
          <ul>
            <li></li>
            <li></li>
            <li></li>
          </ul>

          <h2></h2>
          <p></p>
          <ul>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
          </ul>
          <p></p>

          <h2></h2>
          <p></p>
          <ul>
            <li></li>
            <li></li>
            <li></li>
          </ul>
          <p></p>

          <h2></h2>
          <p></p>

          <h2></h2>
          <p></p>

          <h2></h2>
          <p></p>

          <h2></h2>
          <p></p>

          <h2></h2>
          <p></p>

          <h2></h2>
          <p></p>

          <h2></h2>
          <p></p>
          <ul class="privacy-content__contact">
            <li>
              <strong>{{ companyName }}</strong>
            </li>
            <li v-if="hasCompanyAddress">{{ companyAddressSingleLine }}</li>
            <li v-if="phone">
              Phone:
              <a :href="phone.tel">{{ phone.display }}</a>
            </li>
            <li v-if="companyEmail">
              Email:
              <a :href="`mailto:${companyEmail}`">{{ companyEmail }}</a>
            </li>
          </ul>
        </article>
      </AppContainer>
    </section>
  </div>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.privacy-page {
  padding: 4.5rem 0;
  background: #f7f5f0;

  @include r.up(md) {
    padding: 5.5rem 0;
  }
}

.privacy-content {
  max-width: 42rem;
  margin: 0 auto;
  font-size: 0.95rem;
  line-height: 1.75;
  color: #444;

  &__updated {
    margin: 0 0 1.5rem;
    font-size: 0.875rem;
    color: #666;
  }

  &__contact {
    list-style: none;
    margin: 0;
    padding: 0;

    li + li {
      margin-top: 0.35rem;
    }
  }

  h2 {
    margin: 2rem 0 0.75rem;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--secondary-bg-color);
    line-height: 1.3;

    &:first-of-type {
      margin-top: 0;
    }
  }

  p {
    margin: 0 0 1rem;
  }

  ul:not(.privacy-content__contact) {
    margin: 0 0 1rem;
    padding-left: 1.25rem;

    li + li {
      margin-top: 0.5rem;
    }
  }

  a {
    color: var(--brand-gold-ink);
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 0.15em;

    &:hover {
      color: var(--secondary-bg-color);
    }
  }
}
</style>
