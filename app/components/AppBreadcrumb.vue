<script setup lang="ts">
import type { BreadcrumbItem } from "~/utils/structured-data";

defineProps<{
  items: BreadcrumbItem[];
}>();
</script>

<template>
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <ol class="breadcrumb__list">
      <li
        v-for="(item, index) in items"
        :key="index"
        class="breadcrumb__item"
      >
        <span
          v-if="index > 0"
          class="breadcrumb__sep"
          aria-hidden="true"
        >/</span>
        <NuxtLink
          v-if="item.to"
          :to="item.to"
          class="breadcrumb__link"
        >{{ item.label }}</NuxtLink>
        <span
          v-else
          class="breadcrumb__current"
          aria-current="page"
        >{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style lang="scss" scoped>
.breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.3rem;
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 0.78rem;
  font-weight: 500;
}

.breadcrumb__item {
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.breadcrumb__sep {
  opacity: 0.45;
}

.breadcrumb__link {
  color: inherit;
  text-decoration: none;
  opacity: 0.7;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 1;
    text-decoration: underline;
    text-underline-offset: 2px;
  }
}

.breadcrumb__current {
  opacity: 0.9;
}
</style>
