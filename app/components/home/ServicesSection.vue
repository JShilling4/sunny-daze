<script setup lang="ts">
import { siteServices } from "~/constants/services";
</script>

<template>
  <section>
    <p v-for="service in siteServices" :key="service.path">{{ service.name }}</p>
  </section>
</template>
