import { isSiteLive } from "../utils/site-live";

export function allowSearchIndexing(
  siteLive: string | boolean | undefined,
): boolean {
  return isSiteLive(siteLive);
}

export function robotsDirective(
  siteLive: string | boolean | undefined,
): "index, follow" | "noindex, nofollow" {
  return allowSearchIndexing(siteLive) ? "index, follow" : "noindex, nofollow";
}
