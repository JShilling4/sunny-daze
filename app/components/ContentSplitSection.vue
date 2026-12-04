<script setup lang="ts">
const {
  imageFirstOnMobile = false,
  imageOnLeft = false,
  variant = "default",
  visualMatchesContent = false,
} = defineProps<{
  eyebrow?: string;
  heading: string;
  headingId?: string;
  subtext?: string;
  sectionClass?: string;
  imageFirstOnMobile?: boolean;
  /** On wide screens, place the image in the left column. */
  imageOnLeft?: boolean;
  variant?: "default" | "light";
  /** On wide screens, crop the image to the height of the copy. */
  visualMatchesContent?: boolean;
}>();

const isLight = computed(() => variant === "light");
const slots = useSlots();
const hasVisual = computed(() => Boolean(slots.visual));
</script>

<template>
  <section
    class="content-split"
    :class="[
      sectionClass,
      {
        'content-split--image-first': imageFirstOnMobile,
        'content-split--image-left': imageOnLeft,
        'content-split--light': isLight,
        'content-split--match-visual': visualMatchesContent,
      },
    ]"
    :aria-labelledby="headingId"
  >
    <AppContainer>
      <div
        class="content-split__grid"
        :class="{ 'content-split__grid--text': !hasVisual }"
      >
        <div class="content-split__content">
          <SectionHeader
            :eyebrow="eyebrow"
            :heading="heading"
            :heading-id="headingId"
            :subtext="subtext"
            :variant="variant"
            align="start"
          />

          <div class="content-split__body">
            <slot />
          </div>
        </div>

        <div v-if="$slots.visual" class="content-split__visual">
          <slot name="visual" />
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.content-split {
  background: #fff;
  padding: 4rem 0;

  @include r.up(md) {
    padding: 5rem 0;
  }

  &--light {
    background: linear-gradient(155deg, #111111 0%, #1c1c1c 45%, #3d3418 100%);
  }
}

.content-split__content {
  grid-area: content;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  align-self: center;

  :deep(.section-header) {
    margin-bottom: 0;
  }

  :deep(.section-header--start .section-subtext) {
    margin-bottom: 0;
  }
}

.content-split__grid {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-areas:
    "content"
    "visual";
  gap: 1.75rem;
  align-items: center;

  @include r.up(lg) {
    grid-template-columns: 1fr 1fr;
    grid-template-areas: "content visual";
    column-gap: 3.5rem;
  }

  .content-split--image-first & {
    @include r.down(lg) {
      grid-template-areas:
        "visual"
        "content";
    }
  }

  .content-split--image-left & {
    @include r.up(lg) {
      grid-template-areas: "visual content";
    }
  }

  &--text {
    @include r.up(lg) {
      grid-template-columns: minmax(0, 46rem);
    }
  }
}

.content-split--image-first {
  @include r.down(lg) {
    .content-split__visual {
      margin-bottom: 0;
    }
  }
}

.content-split__visual {
  grid-area: visual;
  align-self: center;

  :deep(img) {
    width: 100%;
    height: auto;
    border-radius: 0.75rem;
    display: block;
    box-shadow: 0 12px 40px rgba(20, 20, 20, 0.18);
  }

  .content-split--match-visual & {
    @include r.up(lg) {
      align-self: stretch;
      position: relative;

      :deep(img) {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
      }
    }
  }

  :deep(.content-split__caption) {
    margin: 0.75rem 0 0;
    font-size: 0.82rem;
    color: #666;
    text-align: center;
  }
}

.content-split__body {
  :deep(p) {
    font-size: 1rem;
    line-height: 1.75;
    color: #444;
    margin: 0 0 1.1rem;
  }

  .content-split--light & :deep(p) {
    color: rgba(255, 255, 255, 0.78);
  }

  :deep(.content-split__actions) {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0.85rem;
    margin-top: 1.5rem;

    @include r.up(md) {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
    }
  }

  :deep(.content-split__actions .app-button) {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
    box-sizing: border-box;
    text-align: center;

    @include r.up(md) {
      width: auto;
    }
  }
}
</style>
