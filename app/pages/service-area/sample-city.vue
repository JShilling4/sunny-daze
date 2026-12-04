<script setup lang="ts">
import { getServiceAreaCity } from "~/constants/service-areas";

const city = getServiceAreaCity("sample-city");
if (!city) {
  throw new Error("Missing sample city");
}
</script>

<template>
  <GeoCityPage :city="city" />
</template>
