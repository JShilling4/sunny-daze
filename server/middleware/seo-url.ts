import { normalizeSeoPath } from "~/utils/seoPath";

export default defineEventHandler((event) => {
  const url = getRequestURL(event);
  const { pathname } = url;

  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_nuxt/") ||
    pathname.includes(".")
  ) {
    return;
  }

  const normalized = normalizeSeoPath(pathname);
  if (pathname !== normalized) {
    return sendRedirect(event, normalized + url.search, 301);
  }
});
