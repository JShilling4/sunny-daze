<script setup lang="ts">
import {
  companyAddressSingleLine,
  companyEmail,
  companyName,
  companySiteUrl,
  servicePhones,
} from "~/constants/company";
import { absoluteUrl } from "~/utils/structured-data";

const firstServicePhone = servicePhones[0]!;

const pagePath = "/privacy-policy";
const pageUrl = absoluteUrl(pagePath);

const pageTitle = `Privacy Policy | ${companyName}`;
const metaDescription = `How ${companyName} collects, uses, and protects personal information when you visit our website or contact us for foundation and waterproofing services in Central Ohio.`;

const lastUpdated = "June 1, 2026";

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
    <SubpageHero
      heading="Privacy Policy"
      eyebrow="Your Privacy"
    />

    <section class="privacy-page" aria-labelledby="privacy-heading">
      <AppContainer>
        <article class="privacy-content">
          <p class="privacy-content__updated">
            <strong>Last updated:</strong> {{ lastUpdated }}
          </p>

          <p>
            {{ companyName }} ("we," "us," or "our") respects your privacy. This
            Privacy Policy describes how we handle personal information when you
            visit
            <a :href="companySiteUrl">{{ companySiteUrl.replace("https://", "") }}</a>
            (the "Site") or contact us about crawl space repair, encapsulation,
            waterproofing, and related services.
          </p>

          <h2 id="privacy-heading">Information we collect</h2>
          <p>We may collect the following types of information:</p>
          <ul>
            <li>
              <strong>Information you provide.</strong> When you use our contact
              form, call us, or email us, we may receive your name, phone
              number, email address, message content, and any other details you
              choose to share.
            </li>
            <li>
              <strong>Automatic technical data.</strong> Like most websites, our
              hosting provider may log information such as your IP address,
              browser type, device type, referring pages, and the date and time
              of your visit. We use this data to operate and secure the Site.
            </li>
            <li>
              <strong>Cookies and similar technologies.</strong> The Site may use
              cookies or local storage needed for basic functionality. Third-party
              services linked from or embedded on the Site (described below) may
              set their own cookies according to their policies.
            </li>
          </ul>

          <h2>How we use your information</h2>
          <p>We use personal information to:</p>
          <ul>
            <li>Respond to inquiries and provide estimates or service information;</li>
            <li>Schedule inspections, communicate about projects, and deliver services;</li>
            <li>Operate, maintain, and improve the Site;</li>
            <li>Protect against fraud, abuse, and security issues; and</li>
            <li>Comply with applicable law.</li>
          </ul>
          <p>
            We do not sell your personal information. We do not use your
            information for unrelated marketing without your consent.
          </p>

          <h2>How we share information</h2>
          <p>
            We share information only as needed to run our business and the Site,
            including with:
          </p>
          <ul>
            <li>
              <strong>Service providers</strong> that help us host the Site, deliver
              email (for example, when you submit our contact form).
            </li>
            <li>
              <strong>Professional advisors</strong> when required (for example,
              accountants or attorneys).
            </li>
            <li>
              <strong>Authorities</strong> if we believe disclosure is required by
              law or necessary to protect rights, safety, or property.
            </li>
          </ul>
          <p>
            These parties are authorized to use your information only as needed
            to perform services for us and are expected to protect it.
          </p>

          <h2>Third-party links and services</h2>
          <p>
            The Site may link to third-party websites (such as social media or
            map services) or include embedded tools. Those services have their own
            privacy policies, which we do not control. We encourage you to review
            their policies before providing information to them.
          </p>

          <h2>Data retention</h2>
          <p>
            We keep personal information only as long as needed for the purposes
            described in this policy, to meet legal or accounting requirements, or
            to resolve disputes. Retention periods vary depending on the type of
            information and how it was collected.
          </p>

          <h2>Your choices</h2>
          <p>
            You may request access to, correction of, or deletion of personal
            information we hold about you, subject to legal exceptions. To make a
            request, contact us using the information below. You may also opt out
            of non-essential communications by telling us when you contact us.
          </p>

          <h2>Security</h2>
          <p>
            We use reasonable administrative, technical, and physical safeguards
            to protect personal information. No method of transmission over the
            Internet or electronic storage is completely secure, and we cannot
            guarantee absolute security.
          </p>

          <h2>Children's privacy</h2>
          <p>
            The Site is not directed to children under 13, and we do not knowingly
            collect personal information from children under 13. If you believe a
            child has provided us information, please contact us so we can delete
            it.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this Privacy Policy from time to time. The "Last
            updated" date at the top of this page indicates when it was last
            revised. Continued use of the Site after changes are posted means you
            accept the updated policy.
          </p>

          <h2>Contact us</h2>
          <p>
            If you have questions about this Privacy Policy or our privacy
            practices, contact us:
          </p>
          <ul class="privacy-content__contact">
            <li>
              <strong>{{ companyName }}</strong>
            </li>
            <li>{{ companyAddressSingleLine }}</li>
            <li>
              Phone:
              <a :href="firstServicePhone.tel">{{ firstServicePhone.display }}</a>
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
