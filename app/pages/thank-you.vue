<script setup lang="ts">
import { companyName, servicePhones } from "~/constants/company";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  jsonLdScript,
} from "~/utils/structured-data";

const firstServicePhone = servicePhones[0]!;

const pagePath = "/thank-you";
const pageUrl = absoluteUrl(pagePath);

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "Thank You", to: pagePath },
];

const pageTitle = `Thank You | ${companyName}`;
const metaDescription = `Your message was sent. ${companyName} will follow up about your crawl space, waterproofing, or structural repair request in Central Ohio.`;

useHead({
  title: pageTitle,
  meta: [
    { key: "robots", name: "robots", content: "noindex, nofollow" },
    { name: "description", content: metaDescription },
    { property: "og:title", content: pageTitle },
    { property: "og:description", content: metaDescription },
    { property: "og:url", content: pageUrl },
  ],
  link: [{ rel: "canonical", href: pageUrl }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: jsonLdScript(buildBreadcrumbSchema(breadcrumbItems)),
    },
  ],
});
</script>

<template>
  <div>
    <SubpageHero
      heading="Thank You"
      eyebrow="Message Sent"
      :breadcrumbs="breadcrumbItems"
    />
    <section class="thanks" aria-labelledby="thanks-heading">
      <AppContainer>
        <div class="panel">
          <h2 id="thanks-heading" class="title">We received your message</h2>
          <p class="lead">
            Thanks — your message was sent. A member of our team will reach out
            shortly.
          </p>

          <div class="next">
            <h3 class="next__title">What happens next</h3>
            <ol class="next__list">
              <li>Our team reviews your request promptly</li>
              <li>We schedule a free inspection at a time that works for you</li>
              <li>You get a clear plan and estimate before any work begins</li>
            </ol>
          </div>

          <div class="actions">
            <AppButton :href="firstServicePhone.tel" variant="gold" raised>
              <AppIcon name="phone" aria-hidden="true" />
              Call {{ firstServicePhone.display }}
            </AppButton>
            <AppButton to="/" variant="outline-secondary">
              Back to home
            </AppButton>
          </div>
        </div>
      </AppContainer>
    </section>
  </div>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.thanks {
  padding: 4.5rem 0 5rem;
  background-color: #fff;
  color: var(--secondary-bg-color);
  border-top: 1px solid #e8e4dc;
}

.panel {
  max-width: 40rem;
  margin: 0 auto;
}

.title {
  margin: 0 0 0.75rem;
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--secondary-bg-color);
}

.lead {
  margin: 0 0 2rem;
  font-size: 1.05rem;
  line-height: 1.7;
  color: #333;
}

.next {
  background: var(--base-light-bg-color);
  border: 1px solid #e8e4dc;
  border-radius: 16px;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.next__title {
  margin: 0 0 0.9rem;
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--secondary-bg-color);
}

.next__list {
  margin: 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  li {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #333;
  }
}

.actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.75rem;

  .app-button {
    width: 100%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }

  @include r.up(sm) {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;

    .app-button {
      width: auto;
    }
  }
}
</style>
