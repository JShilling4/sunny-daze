<script setup lang="ts">
import type { NuxtError } from "#app";
import { companyName, servicePhones } from "~/constants/company";
import type { BreadcrumbItem } from "~/utils/structured-data";

const props = defineProps({
  error: {
    type: Object as () => NuxtError,
    required: true,
  },
});

const firstServicePhone = servicePhones[0]!;

const isNotFound = computed(() => props.error?.statusCode === 404);

const requestedPath = computed(() => {
  const data = props.error?.data;
  if (!data || typeof data !== "object" || !("path" in data)) return "";
  const path = (data as { path?: unknown }).path;
  if (typeof path !== "string" || !path.startsWith("/")) return "";
  return path.length > 180 ? `${path.slice(0, 177)}…` : path;
});

const heading = computed(() =>
  isNotFound.value ? "Page Not Found" : "Something Went Wrong",
);

const lead = computed(() =>
  isNotFound.value
    ? "That address isn't a page on this site. Head home, browse services, or call and we'll point you the right way."
    : "This page didn't load. Refresh and try again, or call us and we'll help from here.",
);

const breadcrumbItems = computed<BreadcrumbItem[]>(() => [
  { label: "Home", to: "/" },
  { label: heading.value },
]);

const pageTitle = computed(() => `${heading.value} | ${companyName}`);

const metaDescription = computed(() =>
  isNotFound.value
    ? `That page isn't on the ${companyName} site. Basement waterproofing, crawl space encapsulation, and foundation repair in Columbus, Ohio.`
    : `This page didn't load. Call ${companyName} in Columbus, Ohio for waterproofing, crawl space, and foundation repair.`,
);

const helpfulLinks = [
  { label: "Services", to: "/services" },
  { label: "Service area", to: "/service-area" },
  { label: "Contact", to: "/contact" },
  { label: "FAQs", to: "/faqs" },
] as const;

useHead(() => ({
  title: pageTitle.value,
  meta: [
    { key: "robots", name: "robots", content: "noindex, nofollow" },
    { name: "description", content: metaDescription.value },
    { property: "og:title", content: pageTitle.value },
    { property: "og:description", content: metaDescription.value },
  ],
}));

function internalRedirect(href: string): string | null {
  if (href.startsWith("/")) return href;
  if (typeof window === "undefined") return null;
  try {
    const url = new URL(href, window.location.origin);
    if (url.origin !== window.location.origin) return null;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

function onAppClick(event: MouseEvent) {
  if (event.defaultPrevented) return;
  if (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  const target = event.target;
  const element =
    target instanceof Element
      ? target
      : target instanceof Node
        ? target.parentElement
        : null;
  if (!element) return;

  const anchor = element.closest("a");
  if (!anchor) return;

  const linkTarget = anchor.getAttribute("target");
  if (linkTarget && linkTarget !== "_self") return;

  const href = anchor.getAttribute("href");
  if (!href || href.startsWith("#")) return;

  const redirect = internalRedirect(href);
  if (!redirect) return;

  event.preventDefault();
  void clearError({ redirect });
}

function reloadPage() {
  if (typeof window !== "undefined") window.location.reload();
}
</script>

<template>
  <div class="app" @click.capture="onAppClick">
    <MainHeader />
    <main>
      <SubpageHero
        :heading="heading"
        :eyebrow="isNotFound ? '404' : 'Error'"
        :breadcrumbs="breadcrumbItems"
      />
      <section class="missing" aria-labelledby="missing-heading">
        <AppContainer>
          <div class="panel">
            <h2 id="missing-heading" class="title">
              {{ isNotFound ? "This page isn't here" : "The page didn't load" }}
            </h2>
            <p class="lead">{{ lead }}</p>
            <p v-if="isNotFound && requestedPath" class="path">
              Nothing at
              <span class="path__value">{{ requestedPath }}</span>
            </p>

            <div class="actions">
              <AppButton to="/" variant="primary" raised>
                Back to home
              </AppButton>
              <AppButton
                v-if="!isNotFound"
                variant="outline-secondary"
                @click="reloadPage"
              >
                Try again
              </AppButton>
              <AppButton
                :href="firstServicePhone.tel"
                variant="outline-secondary"
              >
                <AppIcon name="phone" aria-hidden="true" />
                Call {{ firstServicePhone.display }}
              </AppButton>
            </div>

            <div v-if="isNotFound" class="links">
              <h3 class="links__title">Common pages</h3>
              <ul class="links__list">
                <li v-for="link in helpfulLinks" :key="link.to">
                  <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
                </li>
              </ul>
            </div>
          </div>
        </AppContainer>
      </section>
    </main>
    <MainFooter />
  </div>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.missing {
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
  margin: 0;
  font-size: 1.05rem;
  line-height: 1.7;
  color: #333;
}

.path {
  margin: 1.25rem 0 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: #333;
}

.path__value {
  font-weight: 700;
  color: var(--secondary-bg-color);
  overflow-wrap: anywhere;
}

.actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.75rem;
  margin-top: 2rem;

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

.links {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e8e4dc;
}

.links__title {
  margin: 0 0 0.9rem;
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--secondary-bg-color);
}

.links__list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  margin: 0;
  padding: 0;

  a {
    color: var(--secondary-bg-color);
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 3px;

    &:hover {
      color: var(--brand-gold-ink);
    }
  }
}
</style>
