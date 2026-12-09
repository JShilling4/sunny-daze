<script setup lang="ts">
import { firstServicePhone, servicePhoneHref } from "~/constants/company";

const phone = firstServicePhone();
</script>

<template>
  <section class="home-close" aria-labelledby="home-close-heading">
    <AppContainer>
      <h2 id="home-close-heading">Walk-ins are welcome</h2>
      <p>
        Come by during salon hours. The last tan starts 15 minutes before close.
      </p>
      <div class="home-close__actions">
        <AppButton
          v-if="phone"
          :href="servicePhoneHref(phone)"
          variant="tertiary"
          raised
        >
          Call {{ phone.display }}
        </AppButton>
        <AppButton to="/free-tan" variant="gold" raised>Free tan</AppButton>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
@use "~/styles/responsive" as r;

.home-close {
  background: #0a2040;
  color: #fff;
  padding: 4rem 0;
}

.home-close__actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1.5rem;

  @include r.up(md) {
    flex-direction: row;
  }
}
</style>
