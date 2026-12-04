import { robotsDirective } from "~/constants/seo";
import { useSiteLive } from "~/composables/useSiteLive";

export default defineNuxtPlugin(() => {
  const { siteLive } = useSiteLive();

  useHead(() => {
    const robots = robotsDirective(siteLive.value);

    return {
      meta: [
        { key: "robots", name: "robots", content: robots },
        { key: "googlebot", name: "googlebot", content: robots },
      ],
    };
  });
});
