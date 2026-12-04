<script setup lang="ts">
import { companyName, servicePhones } from "~/constants/company";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  jsonLdScript,
} from "~/utils/structured-data";
import {
  createHoneypotFields,
  type HoneypotField,
} from "~/utils/contact-honeypot";

const firstServicePhone = servicePhones[0]!;

const pagePath = "/contact";
const pageUrl = absoluteUrl(pagePath);

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "Contact", to: pagePath },
];

const pageTitle = `Contact Us | ${companyName}`;
const metaDescription =
  "Send a message to Edward Home Repair in Columbus, Ohio about moisture, waterproofing, or foundation issues.";

useHead({
  title: pageTitle,
  meta: [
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

const form = reactive({
  name: "",
  phone: "",
  email: "",
  city: "",
  message: "",
});

const errors = reactive({
  name: "",
  email: "",
  city: "",
  message: "",
});

const honeypotFields = ref<HoneypotField[]>([]);
const formLoadedAt = ref(0);
const submitting = ref(false);
const submitError = ref("");

onMounted(() => {
  honeypotFields.value = createHoneypotFields();
  formLoadedAt.value = Date.now();
});

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clearFieldErrors() {
  errors.name = "";
  errors.email = "";
  errors.city = "";
  errors.message = "";
}

function buildHoneypotPayload() {
  return Object.fromEntries(
    honeypotFields.value.map((field) => [field.name, field.value]),
  );
}

async function onSubmit() {
  clearFieldErrors();
  submitError.value = "";

  let ok = true;
  if (!form.name.trim()) {
    errors.name = "Please enter your name.";
    ok = false;
  }
  if (!form.email.trim()) {
    errors.email = "Please enter your email.";
    ok = false;
  } else if (!validateEmail(form.email)) {
    errors.email = "Please enter a valid email address.";
    ok = false;
  }
  if (!form.city.trim()) {
    errors.city = "Please enter your city.";
    ok = false;
  }
  if (!form.message.trim()) {
    errors.message = "Please enter a message.";
    ok = false;
  }

  if (!ok) {
    return;
  }

  submitting.value = true;
  try {
    await $fetch("/api/contact", {
      method: "POST",
      credentials: "same-origin",
      body: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        city: form.city.trim(),
        message: form.message.trim(),
        loadedAt: formLoadedAt.value,
        honeypot: buildHoneypotPayload(),
      },
    });

    // Full document load so Tag Manager records a page view on /thank-you.
    window.location.assign("/thank-you");
  } catch (error: unknown) {
    const fetchError = error as {
      statusCode?: number;
      data?: { statusMessage?: string };
    };
    if (fetchError.statusCode === 429) {
      submitError.value =
        fetchError.data?.statusMessage ??
        "Too many messages sent recently. Please wait and try again.";
    } else {
      submitError.value =
        "Something went wrong. Please try again or call us.";
    }
    submitting.value = false;
  }
}
</script>

<template>
  <div>
    <SubpageHero
      heading="Contact Us"
      eyebrow="Get In Touch"
      :breadcrumbs="breadcrumbItems"
    />
    <section class="contact-main" aria-labelledby="contact-heading">
      <AppContainer>
        <div class="layout">
          <div class="intro">
            <h2 id="contact-heading" class="section-title">
              Send a Message
            </h2>
            <p class="copy">
              Worried about moisture, musty odors, sagging floors, or mold
              underneath your home? Tell us what you are seeing and where you
              are located—we will follow up to help you plan the right fix, with
              no pressure and no obligation.
            </p>
            <div class="schedule-promo">
              <p class="schedule-promo__text">
                Want someone at the house? Pick a time for a free inspection.
              </p>
              <AppButton to="/free-estimate" variant="gold" raised>
                Schedule a Free Inspection
              </AppButton>
            </div>

            <div class="contact-info" aria-label="Contact information">
              <a :href="firstServicePhone.tel" class="contact-info__item">
                <div class="contact-info__icon-wrap">
                  <AppIcon
                    name="phone"
                    class="contact-info__icon"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <span class="contact-info__label">Call us</span>
                  <span class="contact-info__value">{{
                    firstServicePhone.display
                  }}</span>
                </div>
              </a>
            </div>

            <div class="contact-promise">
              <h3 class="contact-promise__title">What happens next</h3>
              <ol class="contact-promise__list">
                <li>Our team reviews your request promptly</li>
                <li>
                  We schedule a free inspection at a time that works for you
                </li>
                <li>
                  You get a clear plan and estimate before any work begins
                </li>
              </ol>
            </div>
          </div>

          <form class="form" novalidate @submit.prevent="onSubmit">
            <div
              v-for="field in honeypotFields"
              :key="field.name"
              class="hp-field"
              aria-hidden="true"
            >
              <label :for="field.name">
                {{ field.label }}
                <input
                  :id="field.name"
                  v-model="field.value"
                  type="text"
                  :name="field.name"
                  tabindex="-1"
                  autocomplete="off"
                />
              </label>
            </div>
            <div class="field">
              <label for="contact-name">Name <span class="req">*</span></label>
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                name="name"
                autocomplete="name"
                required
                :aria-invalid="Boolean(errors.name)"
                :aria-describedby="errors.name ? 'err-name' : undefined"
              />
              <p
                v-if="errors.name"
                id="err-name"
                class="field-error"
                role="alert"
              >
                {{ errors.name }}
              </p>
            </div>

            <div class="field">
              <label for="contact-phone">Phone</label>
              <input
                id="contact-phone"
                v-model="form.phone"
                type="tel"
                name="phone"
                autocomplete="tel"
              />
            </div>

            <div class="field">
              <label for="contact-email"
                >Email <span class="req">*</span></label
              >
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                name="email"
                autocomplete="email"
                required
                :aria-invalid="Boolean(errors.email)"
                :aria-describedby="errors.email ? 'err-email' : undefined"
              />
              <p
                v-if="errors.email"
                id="err-email"
                class="field-error"
                role="alert"
              >
                {{ errors.email }}
              </p>
            </div>

            <div class="field">
              <label for="contact-city">City <span class="req">*</span></label>
              <input
                id="contact-city"
                v-model="form.city"
                type="text"
                name="city"
                autocomplete="address-level2"
                required
                :aria-invalid="Boolean(errors.city)"
                :aria-describedby="errors.city ? 'err-city' : undefined"
              />
              <p
                v-if="errors.city"
                id="err-city"
                class="field-error"
                role="alert"
              >
                {{ errors.city }}
              </p>
            </div>

            <div class="field">
              <label for="contact-message"
                >Message <span class="req">*</span></label
              >
              <textarea
                id="contact-message"
                v-model="form.message"
                name="message"
                rows="6"
                required
                placeholder="E.g. damp crawl space, musty smell, sagging floor—anything that helps us prepare."
                :aria-invalid="Boolean(errors.message)"
                :aria-describedby="errors.message ? 'err-message' : undefined"
              />
              <p
                v-if="errors.message"
                id="err-message"
                class="field-error"
                role="alert"
              >
                {{ errors.message }}
              </p>
            </div>

            <p v-if="submitError" class="field-error form-banner" role="alert">
              {{ submitError }}
            </p>

            <AppButton
              type="submit"
              variant="gold"
              raised
              class="submit-btn"
              :disabled="submitting"
            >
              {{ submitting ? "Sending…" : "Send Message" }}
            </AppButton>
          </form>
        </div>
      </AppContainer>
    </section>
  </div>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.contact-main {
  padding: 6rem 0 5rem;
  background-color: #fff;
  color: var(--secondary-bg-color);
  border-top: 1px solid #e8e4dc;
}

.layout {
  display: flex;
  flex-direction: column;
  gap: 3rem;

  @include r.up(lg) {
    flex-direction: row;
    align-items: flex-start;
    gap: 4rem;
  }
}

.intro {
  flex: 1;
  min-width: 0;
}

.section-title {
  font-size: 1.75rem;
  font-weight: 700;
  margin: 0 0 1rem;
  color: var(--secondary-bg-color);
}

.copy {
  margin: 0 0 2rem;
  font-size: 0.975rem;
  line-height: 1.75;
  color: #444;
  max-width: 34rem;
}

.schedule-promo {
  margin: 0 0 2rem;
}

.schedule-promo__text {
  margin: 0 0 1rem;
  font-size: 0.975rem;
  line-height: 1.75;
  color: #444;
  max-width: 34rem;
}

/* Contact info items */
.contact-info {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 2.5rem;
}

.contact-info__item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: var(--base-light-bg-color);
  border: 1px solid #e8e4dc;
  border-radius: 12px;
  text-decoration: none;
  color: var(--secondary-bg-color);
  transition:
    border-color 0.2s,
    background 0.2s,
    box-shadow 0.2s;

  &:hover {
    border-color: var(--brand-gold-ink);
    background: #fff;
    box-shadow: 0 2px 12px rgba(20, 20, 20, 0.08);
  }

  div {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
  }
}

.contact-info__icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 10px;
  background: linear-gradient(
    135deg,
    var(--tertiary-bg-faded),
    rgba(222, 182, 51, 0.12)
  );
  flex-shrink: 0;
}

.contact-info__icon {
  width: 1rem;
  height: 1rem;
  color: var(--brand-gold-ink);
}

.contact-info__label {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--brand-gold-ink);
}

.contact-info__value {
  font-size: 0.925rem;
  font-weight: 600;
  color: var(--secondary-bg-color);
}

/* What happens next */
.contact-promise {
  background: var(--base-light-bg-color);
  border: 1px solid #e8e4dc;
  border-radius: 16px;
  padding: 1.5rem;
}

.contact-promise__title {
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--secondary-bg-color);
  margin: 0 0 0.9rem;
}

.contact-promise__list {
  padding-left: 1.25rem;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  li {
    font-size: 0.875rem;
    line-height: 1.6;
    color: #333;
  }
}

/* Form */
.hp-field {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
  pointer-events: none;
}

.form {
  position: relative;
  flex: 1;
  min-width: 0;
  background: var(--secondary-bg-color);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 8px 28px rgba(20, 20, 20, 0.22);

  @include r.up(lg) {
    max-width: 36rem;
  }
}

.field {
  margin-bottom: 1.25rem;
}

label {
  display: block;
  font-weight: 600;
  font-size: 0.875rem;
  margin-bottom: 0.45rem;
  color: #fff;
}

.req {
  color: var(--tertiary-bg-color);
  font-weight: 700;
}

input,
textarea {
  width: 100%;
  padding: 0.7rem 1rem;
  border: 1px solid #d4cfc4;
  border-radius: 8px;
  font: inherit;
  font-size: 0.95rem;
  color: var(--secondary-bg-color);
  background-color: #fff;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;

  &::placeholder {
    color: #8a847a;
  }

  &:focus {
    outline: none;
    border-color: var(--brand-gold-ink);
    box-shadow: 0 0 0 3px var(--tertiary-bg-faded);
  }
}

textarea {
  resize: vertical;
  min-height: 8rem;
}

.field-error {
  margin: 0.35rem 0 0;
  font-size: 0.825rem;
  color: #fecaca;
}

.form-banner {
  margin: 0 0 1rem;
}

.submit-btn {
  width: 100%;
  margin-top: 0.25rem;

  @include r.up(sm) {
    width: auto;
    min-width: 12rem;
  }
}
</style>
