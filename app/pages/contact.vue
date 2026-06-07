<script setup lang="ts">
import { companyEmail } from "~/constants/company";

useHead({
  title: "Contact Us | []",
  meta: [
    {
      name: "description",
      content:
        "Get in touch with []. Request a free quote, ask a question, or []",
    },
    { property: "og:title", content: "Contact Us | Shilling Digital" },
    {
      property: "og:description",
      content:
        "Get in touch with []. Request a free quote, ask a question, or []",
    },
    { property: "og:url", content: "https://[].com/contact" },
  ],
  link: [{ rel: "canonical", href: "https://[].com/contact" }],
});

const form = reactive({
  name: "",
  phone: "",
  email: "",
  message: "",
  website: "",
});

const formLoadedAt = ref(0);

onMounted(() => {
  formLoadedAt.value = Date.now();
});

const errors = reactive({
  name: "",
  email: "",
  message: "",
});

const submitting = ref(false);
const submitSuccess = ref(false);
const submitError = ref("");

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clearFieldErrors() {
  errors.name = "";
  errors.email = "";
  errors.message = "";
}

async function onSubmit() {
  clearFieldErrors();
  submitError.value = "";
  submitSuccess.value = false;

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
      body: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        website: form.website,
        formLoadedAt: formLoadedAt.value,
      },
    });

    submitSuccess.value = true;
    form.name = "";
    form.phone = "";
    form.email = "";
    form.message = "";
    form.website = "";
    formLoadedAt.value = Date.now();
  } catch {
    submitError.value =
      "Something went wrong. Please try again or email us directly.";
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div>
    <SubpageHero
      heading="Let's Talk About Your Business"
      subtitle="Fill out the form and we'll get back to you within one business day — no pressure, no obligation."
      eyebrow="Contact Us"
    />
    <section class="contact-main" aria-labelledby="contact-heading">
      <AppContainer>
        <div class="layout">
          <div class="intro">
            <h2 id="contact-heading" class="section-title">Get in Touch</h2>
            <p class="copy">
              Whether you're ready to start a project or just exploring your
              options, we're happy to chat. Tell us about your business and what
              you're looking to achieve — we'll be honest about what will work.
            </p>

            <div class="contact-info" aria-label="Contact information">
              <a :href="`mailto:${companyEmail}`" class="contact-info__item">
                <div class="contact-info__icon-wrap">
                  <AppIcon
                    name="envelope"
                    class="contact-info__icon"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <span class="contact-info__label">Email Us</span>
                  <span class="contact-info__value">{{ companyEmail }}</span>
                </div>
              </a>
            </div>

            <div class="contact-promise">
              <h3 class="contact-promise__title">What Happens Next?</h3>
              <ol class="contact-promise__list">
                <li>We'll review your message within one business day</li>
                <li>We'll schedule a free 30-minute consultation call</li>
                <li>You'll receive a custom proposal at no obligation</li>
              </ol>
            </div>
          </div>

          <form class="form" novalidate @submit.prevent="onSubmit">
            <p class="hp-field" aria-hidden="true">
              <label for="contact-website">Website</label>
              <input
                id="contact-website"
                v-model="form.website"
                type="text"
                name="website"
                tabindex="-1"
                autocomplete="off"
              />
            </p>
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
              <label for="contact-message"
                >Message <span class="req">*</span></label
              >
              <textarea
                id="contact-message"
                v-model="form.message"
                name="message"
                rows="6"
                required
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

            <p v-if="submitSuccess" class="form-success" role="status">
              Thanks — your message was sent. We will get back to you soon.
            </p>
            <p v-if="submitError" class="field-error form-banner" role="alert">
              {{ submitError }}
            </p>

            <AppButton
              type="submit"
              variant="secondary"
              class="submit-btn"
              :disabled="submitting"
            >
              {{ submitting ? "Sending…" : "Submit" }}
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
  padding: 4rem 0 5rem;
  background-color: var(--primary-bg-color);
  color: #fff;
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
  font-weight: 800;
  margin: 0 0 1rem;
  color: #fff;
}

.copy {
  margin: 0 0 2rem;
  font-size: 0.975rem;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.72);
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
  background: var(--base-dark-bg-color);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 12px;
  text-decoration: none;
  color: #fff;
  transition:
    border-color 0.2s,
    background 0.2s;

  &:hover {
    border-color: var(--secondary-bg-color);
    background: rgba(0, 178, 215, 0.06);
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
    rgba(0, 178, 215, 0.2),
    rgba(89, 235, 226, 0.1)
  );
  flex-shrink: 0;
}

.contact-info__icon {
  width: 1rem;
  height: 1rem;
  color: var(--secondary-bg-color);
}

.contact-info__label {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--secondary-bg-color);
}

.contact-info__value {
  font-size: 0.925rem;
  font-weight: 600;
  color: #fff;
}

/* What happens next */
.contact-promise {
  background: var(--base-dark-bg-color);
  border: 1px solid rgba(255, 255, 255, 0.07);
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
    color: rgba(255, 255, 255, 0.72);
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
  background: var(--base-dark-bg-color);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 20px;
  padding: 2rem;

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
  color: rgba(255, 255, 255, 0.85);
}

.req {
  color: var(--tertiary-bg-color);
  font-weight: 700;
}

input,
textarea {
  width: 100%;
  padding: 0.7rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  font: inherit;
  font-size: 0.95rem;
  color: #fff;
  background-color: #1f1f1f;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;

  &::placeholder {
    color: rgba(255, 255, 255, 0.3);
  }

  &:focus {
    outline: none;
    border-color: var(--secondary-bg-color);
    box-shadow: 0 0 0 3px rgba(0, 178, 215, 0.15);
  }
}

textarea {
  resize: vertical;
  min-height: 8rem;
}

.field-error {
  margin: 0.35rem 0 0;
  font-size: 0.825rem;
  color: #f87171;
}

.form-banner {
  margin: 0 0 1rem;
}

.form-success {
  margin: 0 0 1rem;
  font-size: 0.95rem;
  color: var(--tertiary-bg-color);
  font-weight: 600;
}

.submit-btn {
  width: 100%;
  border: none;
  margin-top: 0.25rem;

  @include r.up(sm) {
    width: auto;
    min-width: 12rem;
  }
}
</style>
