<script setup lang="ts">
import {
  companyAddressLines,
  companyAddressMapsUrl,
  companyEmail,
  companyHours,
  companyName,
  companyTagline,
  firstServicePhone,
  servicePhoneHref,
  socialMedia,
} from "~/constants/company";
import { siteServices } from "~/constants/services";

const phone = firstServicePhone();
const instagram = socialMedia.find((item) => item.name === "Instagram");

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  ...siteServices.map((service) => ({
    label: service.name,
    to: service.path,
  })),
  { label: "About", to: "/about" },
  { label: "Location", to: "/location" },
  { label: "Free tan", to: "/free-tan" },
  { label: "Contact", to: "/contact" },
  { label: "Privacy", to: "/privacy-policy" },
];
</script>

<template>
  <footer class="footer">
    <AppContainer>
      <div class="footer-grid">
        <div>
          <RouterLink to="/" class="footer-logo">
            <img
              src="/images/sunny-daze-logo-new.png"
              :alt="companyName"
              width="2172"
              height="724"
            />
          </RouterLink>
          <p class="footer-tagline">{{ companyTagline }}</p>
        </div>
        <nav aria-label="Footer">
          <ul class="footer-links">
            <li v-for="link in footerLinks" :key="link.to">
              <RouterLink :to="link.to">{{ link.label }}</RouterLink>
            </li>
          </ul>
        </nav>
        <div class="footer-contact">
          <a class="footer-address" :href="companyAddressMapsUrl">
            <span v-for="line in companyAddressLines" :key="line">{{ line }}</span>
          </a>
          <a v-if="phone" :href="servicePhoneHref(phone)">{{ phone.display }}</a>
          <a :href="`mailto:${companyEmail}`">{{ companyEmail }}</a>
          <ul class="footer-hours">
            <li v-for="row in companyHours" :key="row.days">
              {{ row.days }}: {{ row.hours }}. Last tan {{ row.lastTan }}.
            </li>
          </ul>
          <a
            v-if="instagram"
            :href="instagram.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </div>
      </div>
    </AppContainer>
  </footer>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.footer {
  background: #0a2040;
  color: #fff;
  padding: 3rem 0;
}

.footer-grid {
  display: grid;
  gap: 2rem;

  @include r.up(md) {
    grid-template-columns: 1.2fr 1fr 1.2fr;
  }
}

.footer-logo img {
  display: block;
  height: 4.5rem;
  width: auto;
}

.footer-tagline {
  margin: 1rem 0 0;
}

.footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.5rem;
}

.footer a {
  color: #fff;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

.footer-address span {
  display: block;
}

.footer-contact a,
.footer-hours {
  display: block;
  margin-top: 0.75rem;
}

.footer-hours {
  list-style: none;
  padding: 0;
}
</style>
