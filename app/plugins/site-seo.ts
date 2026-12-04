import { useSiteLive } from "~/composables/useSiteLive";

export default defineNuxtPlugin(() => {
  const { siteLive } = useSiteLive();

  useHead(() => {
    const robots = siteLive.value ? "index, follow" : "noindex, nofollow";

    return {
      meta: [
        { key: "robots", name: "robots", content: robots },
        { key: "googlebot", name: "googlebot", content: robots },
      ],
    };
  });
});
