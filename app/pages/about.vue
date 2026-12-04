<script setup lang="ts">
import {
  companyName,
  companySiteUrl,
  thumbtackReviewCountLabel,
} from "~/constants/company";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  businessId,
  jsonLdScript,
} from "~/utils/structured-data";

const pagePath = "/about";
const pageUrl = absoluteUrl(pagePath);
const pageTitle = `About ${companyName} | Columbus, OH`;
const metaDescription =
  "Meet David Rountree and the Edward Home Repair crew in Columbus, Ohio. More than 13 years of experience, free estimates, and a team glad to walk the job with you.";

const ownerPhoto = "/images/owner-david-rountree.webp";

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "About", to: pagePath },
];

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "David Rountree",
  jobTitle: "Owner",
  image: absoluteUrl(ownerPhoto),
  url: pageUrl,
  worksFor: {
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: companyName,
    url: companySiteUrl,
  },
};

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
  script: [
    {
      type: "application/ld+json",
      innerHTML: jsonLdScript(buildBreadcrumbSchema(breadcrumbItems)),
    },
    {
      type: "application/ld+json",
      innerHTML: jsonLdScript(personSchema),
    },
  ],
});
</script>

<template>
  <main>
    <SubpageHero
      :heading="`About ${companyName}`"
      eyebrow="Columbus & Central Ohio"
      :breadcrumbs="breadcrumbItems"
    />

    <ContentSplitSection
      eyebrow="The crew"
      heading="Our Team"
      heading-id="about-team-heading"
      image-first-on-mobile
    >
      <p>
        Edward Home Repair is a Columbus crew with more than 13 years of
        experience in homes like yours. Long-established homeowners and people
        in their first house are welcome here. Bring us the problem, and we
        will take the time to look at it with you.
      </p>
      <p>
        We are a Top Pro on Thumbtack, with
        {{ thumbtackReviewCountLabel }} five-star reviews. Those reviews speak
        for the team's dedication to quality work.
      </p>
      <p>
        A recent project the team is fond of was a remodel in Dublin, Ohio. It
        took about six months, and we were glad to stay with that house from
        the first walk-through to the last day on site.
      </p>
      <template #visual>
        <div class="about-photo">
          <img
            class="about-photo__img"
            src="/images/team-photo-1.webp"
            alt="Crew member working under floor joists in a crawl space"
            width="1024"
            height="1365"
            loading="lazy"
            decoding="async"
          />
        </div>
      </template>
    </ContentSplitSection>

    <ContentSplitSection
      eyebrow="Owner"
      heading="David Rountree"
      heading-id="about-owner-heading"
      section-class="about-owner-section"
      variant="light"
      image-on-left
    >
      <p>
        David Rountree owns Edward Home Repair, and he is glad you are here.
        He learned foundation repair first, then moved upward through the house
        into waterproofing, crawl spaces, and drainage.
      </p>
      <p>
        His training came from networks across the country. For many years
        those groups offered hands-on training and troubleshooting support when
        a repair needed another look. He brings that same care to your home.
      </p>
      <p>
        The inspection is free. You will see the problem, the plan, and the
        cost before anything starts. Please ask questions. We are glad to walk
        through the details until you feel clear about the work.
      </p>
      <template #visual>
        <div class="about-owner">
          <img
            class="about-owner__img"
            :src="ownerPhoto"
            alt="David Rountree, owner of Edward Home Repair"
            width="1024"
            height="1405"
            loading="lazy"
            decoding="async"
          />
        </div>
      </template>
    </ContentSplitSection>

    <ContentSplitSection
      eyebrow="Before you call"
      heading="Begin With the End in Mind"
      heading-id="about-advice-heading"
    >
      <p>
        Begin with the end in mind. What is the problem, and what do you want
        after the project is completed? A clear picture of the trouble, and of
        the home you want when the work is done, is a good place to start.
      </p>
      <p>
        Two more questions are worth sitting with before you hire anyone.
      </p>
      <ul class="about-questions">
        <li>What do I want from this experience with a contractor?</li>
        <li>Why am I calling this company to help me?</li>
      </ul>
      <p>
        Estimates are free, and your questions help both of us understand the
        work. Call anytime. We are happy to talk it through with you.
      </p>
      <template #visual>
        <div class="about-photo">
          <img
            class="about-photo__img"
            src="/images/branded-truck.webp"
            alt="Edward Home Repair trailer parked at a job"
            width="1024"
            height="1365"
            loading="lazy"
            decoding="async"
          />
        </div>
      </template>
    </ContentSplitSection>

    <PageCta
      heading="Call Anytime"
      heading-id="about-cta-heading"
      subtext="Estimates are free. Tell us the problem and what you want when the job is done. We are glad to help."
      button-text="Get a free estimate"
    />
  </main>
</template>

<style lang="scss" scoped>
:deep(.about-owner-section .content-split__content),
:deep(.about-owner-section .content-split__visual) {
  align-self: start;
}

.about-owner {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 0.75rem;
  box-shadow: 0 12px 40px rgba(20, 20, 20, 0.18);
}

.about-owner img.about-owner__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  border-radius: 0;
  box-shadow: none;
}

.about-photo {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 0.75rem;
  box-shadow: 0 12px 40px rgba(20, 20, 20, 0.18);
}

.about-photo img.about-photo__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 28%;
  border-radius: 0;
  box-shadow: none;
}

.about-questions {
  margin: 0 0 1.1rem;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;

  li {
    position: relative;
    padding-left: 1.15rem;
    font-size: 1rem;
    line-height: 1.75;
    color: #444;

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0.7em;
      width: 0.4rem;
      height: 0.4rem;
      border-radius: 50%;
      background: var(--tertiary-bg-color);
    }
  }
}
</style>
