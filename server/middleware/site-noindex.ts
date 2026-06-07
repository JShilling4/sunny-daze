import { isSiteLive } from "~/utils/site-live";

export default defineEventHandler((event) => {
  const config = useRuntimeConfig();

  if (isSiteLive(config.public.siteLive)) {
    return;
  }

  setHeader(event, "X-Robots-Tag", "noindex, nofollow, noarchive");
});
