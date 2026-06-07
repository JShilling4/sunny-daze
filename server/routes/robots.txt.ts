import { isSiteLive } from "~/utils/site-live";

export default defineEventHandler((event) => {
  const config = useRuntimeConfig();
  const siteLive = isSiteLive(config.public.siteLive);

  setHeader(event, "Content-Type", "text/plain; charset=utf-8");

  if (!siteLive) {
    setHeader(event, "X-Robots-Tag", "noindex, nofollow, noarchive");
    return ["User-agent: *", "Disallow: /", ""].join("\n");
  }

  return ["User-agent: *", "Disallow:", ""].join("\n");
});
