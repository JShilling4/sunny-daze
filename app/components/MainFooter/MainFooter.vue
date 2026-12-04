<script setup lang="ts">
import {
  bbbHorizontalSealUrl,
  bbbProfileUrl,
  bbbSealAlt,
  companyEmail,
  companyName,
  nfraHomeUrl,
  nfraLogoAlt,
  nfraLogoUrl,
  servicePhones,
  socialMedia,
} from "~/constants/company";
import { socialNetworkIconName } from "~/constants/icons";
import { navItems } from "~/components/MainHeader/navItems";
import type { NavSubItem } from "~/types";

const servicesNavItem = navItems.find(
  (item) => item.kind === "dropdown" && item.id === "services",
);

const footerServiceLinks: NavSubItem[] =
  servicesNavItem?.kind === "dropdown" ? servicesNavItem.children : [];

const footerQuickLinks: NavSubItem[] = [
  ...navItems.map(({ label, to }) => ({ label, to })),
  { label: "Service Area", to: "/service-area" },
  { label: "FAQs", to: "/faqs" },
];
</script>

<template>
  <footer class="footer">
    <div class="footer-main">
      <AppContainer>
        <div class="footer-grid">
          <div class="footer-brand">
            <RouterLink to="/" class="footer-logo">
              <img
                class="footer-logo__img"
                src="/images/placeholder.webp"
                :alt="companyName"
                width="698"
                height="382"
              />
            </RouterLink>
            <div class="footer-badges">
              <a
                v-if="bbbProfileUrl"
                class="footer-badge footer-badge--bbb"
                :href="bbbProfileUrl"
                target="_blank"
                rel="noopener noreferrer nofollow"
                :aria-label="bbbSealAlt"
              >
                <img
                  class="footer-badge__image"
                  :src="bbbHorizontalSealUrl"
                  :alt="bbbSealAlt"
                  width="250"
                  height="52"
                />
              </a>
              <a
                v-if="nfraHomeUrl && nfraLogoUrl"
                class="footer-badge footer-badge--nfra"
                :href="nfraHomeUrl"
                target="_blank"
                rel="noopener noreferrer nofollow"
                :aria-label="nfraLogoAlt"
              >
                <img
                  class="footer-badge__image"
                  :src="nfraLogoUrl"
                  :alt="nfraLogoAlt"
                  width="230"
                  height="80"
                />
              </a>
            </div>
          </div>

          <div class="footer-links footer-links--quick">
            <h3 class="footer-heading">Quick Links</h3>
            <ul>
              <li v-for="item in footerQuickLinks" :key="item.to">
                <RouterLink :to="item.to">{{ item.label }}</RouterLink>
              </li>
            </ul>
          </div>

          <div class="footer-links">
            <h3 class="footer-heading">Services</h3>
            <ul>
              <li v-for="item in footerServiceLinks" :key="item.to">
                <RouterLink :to="item.to">{{ item.label }}</RouterLink>
              </li>
            </ul>
          </div>

          <div class="footer-contact">
            <h3 class="footer-heading">Contact Us</h3>
            <ul class="contact-list">
              <li v-for="phone in servicePhones" :key="phone.tel">
                <a :href="phone.tel">{{ phone.display }}</a>
              </li>
              <li v-if="companyEmail">
                <a :href="`mailto:${companyEmail}`">{{ companyEmail }}</a>
              </li>
              <li class="contact-list__socials">
                <a
                  v-for="social in socialMedia"
                  :key="social.url"
                  :href="social.url"
                  :aria-label="social.name"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <AppIcon :name="socialNetworkIconName(social)" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </AppContainer>
    </div>

    <MainFooterBottom />
  </footer>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.footer {
  margin-top: auto;
}

.footer-main {
  background-color: #000;
  color: var(--secondary-text-color);
  padding: 1.5rem 0 1.75rem;

  @include r.up(md) {
    padding: 3rem 2rem;
  }
}

.footer-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr));
  gap: 2.5rem;
  align-items: start;

  @include r.down(md) {
    grid-template-columns: 1fr;
    gap: 2.25rem;
    text-align: center;
  }
}

.footer-brand {
  min-width: 0;

  .footer-logo {
    display: block;
    width: fit-content;
    max-width: 100%;

    @include r.down(md) {
      margin: 0 auto;
    }

    @include r.up(lg) {
      margin-right: 2rem;
    }
  }

  .footer-logo__img {
    display: block;
    width: min(100%, 16rem);
    height: auto;

    @include r.down(md) {
      margin-inline: auto;
    }
  }

  .footer-badges {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    width: min(100%, 22.5rem);
    margin-top: 0.85rem;

    @include r.down(md) {
      width: min(100%, 20rem);
      margin-inline: auto;
    }
  }

  .footer-badge {
    display: block;
    min-width: 0;
    line-height: 0;
    text-decoration: none;

    // Same rendered height: width share follows each mark's aspect ratio.
    &--bbb {
      flex: 1.672 1 0;
    }

    &--nfra {
      flex: 1 1 0;
    }
  }

  .footer-badge__image {
    display: block;
    width: 100%;
    height: auto;
  }

  .tagline {
    margin-top: 1rem;
    font-size: 0.95rem;
    line-height: 1.5;
  }
}

.footer-heading {
  font-size: 1rem;
  position: relative;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 1rem;
  color: var(--secondary-text-color);

  &:after {
    content: "";
    position: absolute;
    height: 1px;
    width: 7rem;
    bottom: -7px;
    left: 50%;
    transform: translate(-50%, 0);
    background-color: var(--tertiary-bg-color);

    @include r.up(md) {
      left: 0;
      transform: translate(0, 0);
    }
  }
}

.footer-links {
  &--quick ul {
    grid-template-columns: auto auto;
    gap: 0.5rem 4rem;

    @include r.down(md) {
      grid-template-columns: 1fr 1fr;
      gap: 0.65rem 1.25rem;
    }
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;

    display: grid;
    grid-template-columns: 1fr;
    gap: 0.5rem;
    width: fit-content;

    @include r.down(md) {
      margin: 0 auto;
      width: min(100%, 18rem);
      text-align: center;
    }

    li {
      margin-bottom: 0; // Overridden by grid gap
    }

    a {
      color: var(--secondary-text-color);
      text-decoration: none;
      font-size: 0.95rem;
      transition: opacity 0.2s;
      display: inline-block;
      padding: 0.25rem 0;

      @include r.down(md) {
        line-height: 1.35;
        min-width: 0;
        padding: 0.35rem 0.25rem;
      }

      &:hover {
        opacity: 0.85;
        text-decoration: underline;
      }
    }
  }
}

.contact-list {
  list-style: none;
  padding: 0;
  margin: 0;

  @include r.down(md) {
    display: grid;
    gap: 0.9rem;
    justify-items: center;
    text-align: center;
  }

  li {
    margin-bottom: 0.6rem;
    font-size: 0.95rem;

    @include r.down(md) {
      margin-bottom: 0;
      line-height: 1.45;
    }
  }

  .contact-list__socials {
    display: flex;
    gap: 0.75rem;
    margin-top: 0.25rem;

    @include r.down(md) {
      justify-content: center;
      margin-top: 0.15rem;
    }

    svg {
      width: 1.75rem;
      height: 1.75rem;
      color: #fff;
      transition: opacity 0.2s;

      &:hover {
        opacity: 0.75;
      }
    }
  }

  a {
    color: var(--secondary-text-color);
    text-decoration: none;
    transition: opacity 0.2s;

    @include r.down(md) {
      display: inline-block;
      padding: 0.1rem 0;
    }

    &:hover {
      opacity: 0.85;
      text-decoration: underline;
    }
  }
}
</style>
