import { normalizeSeoPath } from "~/utils/seoPath";

export default defineNuxtRouteMiddleware((to) => {
  const normalized = normalizeSeoPath(to.path);
  if (to.path === normalized) return;

  return navigateTo(
    {
      path: normalized,
      query: to.query,
      hash: to.hash,
    },
    { redirectCode: 301 },
  );
});
