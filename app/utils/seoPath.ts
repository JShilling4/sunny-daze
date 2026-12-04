function stripTrailingSlash(path: string): string {
  if (path !== "/" && path.endsWith("/")) {
    return path.replace(/\/+$/, "") || "/";
  }
  return path;
}

/** Normalize a URL path for SEO (no trailing slash except `/`). */
export function normalizeSeoPath(path: string): string {
  return stripTrailingSlash(path);
}
