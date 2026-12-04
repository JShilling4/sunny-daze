import { isSiteLive } from "~/utils/site-live";

export const allowSearchIndexing = isSiteLive(process.env.NUXT_PUBLIC_SITE_LIVE);

export const robotsDirective = allowSearchIndexing
  ? "index, follow"
  : "noindex, nofollow";
