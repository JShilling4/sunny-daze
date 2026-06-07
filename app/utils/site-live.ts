/** True only when NUXT_PUBLIC_SITE_LIVE is explicitly enabled (default: not live). */
export function isSiteLive(value: string | boolean | undefined): boolean {
  if (value === true) {
    return true;
  }
  if (value === false || value === undefined || value === "") {
    return false;
  }

  const normalized = String(value).trim().toLowerCase();
  return normalized === "true" || normalized === "1" || normalized === "yes";
}
