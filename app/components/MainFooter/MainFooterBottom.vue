<script setup lang="ts">
import { companyName } from "~/constants/company";
</script>

<template>
  <div class="footer-bottom">
    <AppContainer>
      <div class="footer-bottom-inner">
        <p class="copyright">
          &copy; {{ new Date().getFullYear() }} {{ companyName }}.
          <span class="footer-bottom-tail">
            <span class="footer-bottom-join" aria-hidden="true">|</span>
            <RouterLink to="/privacy-policy" class="footer-legal-link">
              Privacy Policy
            </RouterLink>
            <span class="footer-bottom-join" aria-hidden="true">|</span>
            <a
              class="footer-credit"
              href="https://shillingdigital.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Website Design by
              <span class="footer-credit__brand">Shilling Digital</span>
            </a>
          </span>
        </p>
      </div>
    </AppContainer>
  </div>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

$footer-credit-teal: color-mix(in srgb, var(--tertiary-bg-color) 5%, #0a7d9a);

.footer-bottom {
  background-color: #fff;
  color: #333;
  padding: 1rem 0;
  border-top: 1px solid
    color-mix(in srgb, var(--tertiary-bg-color) 30%, #e8e8e8);

  .footer-bottom-inner {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .copyright {
    margin: 0;
    font-size: 0.875rem;
    line-height: 1.5;
    text-align: center;
  }

  .footer-bottom-tail {
    display: inline-block;
    margin-left: 0.35rem;
    white-space: nowrap;
    vertical-align: baseline;

    @include r.down(md) {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      margin-top: 0.5rem;
      margin-left: 0;
      white-space: normal;
    }
  }

  .footer-bottom-join {
    margin: 0 0.45rem;
    color: #c5c5c5;
    font-weight: 300;
    user-select: none;

    @include r.down(md) {
      display: none;
    }
  }

  a.footer-legal-link {
    color: inherit;
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: var(--brand-gold-ink);
      text-decoration: underline;
      text-underline-offset: 0.15em;
    }

    &:focus-visible {
      outline: 2px solid var(--brand-gold-ink);
      outline-offset: 3px;
      border-radius: 2px;
      text-decoration: underline;
      text-underline-offset: 0.15em;
    }
  }

  a.footer-credit {
    color: inherit;
    text-decoration: none;
    transition: color 0.2s ease;

    .footer-credit__brand {
      font-weight: 600;
      color: $footer-credit-teal;
      transition: color 0.2s ease;
    }

    &:hover .footer-credit__brand {
      color: color-mix(
        in srgb,
        $footer-credit-teal 70%,
        var(--primary-bg-color)
      );
      text-decoration: underline;
      text-underline-offset: 0.15em;
    }

    &:focus-visible {
      outline: 2px solid var(--brand-gold-ink);
      outline-offset: 3px;
      border-radius: 2px;

      .footer-credit__brand {
        text-decoration: underline;
        text-underline-offset: 0.15em;
      }
    }
  }
}
</style>
