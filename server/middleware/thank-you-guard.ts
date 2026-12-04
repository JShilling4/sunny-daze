import {
  clearThankYouAccess,
  consumeThankYouAccess,
  readThankYouCookie,
  thankYouCookieName,
} from "../utils/thank-you-access";

function thankYouPath(pathname: string) {
  if (pathname === "/thank-you") {
    return "page";
  }
  if (pathname.startsWith("/thank-you/")) {
    return "subresource";
  }
  return null;
}

function noStore(event: Parameters<typeof setHeader>[0]) {
  setHeader(event, "cache-control", "private, no-store");
  setHeader(event, "netlify-cdn-cache-control", "no-store");
}

export default defineEventHandler((event) => {
  const pathname = getRequestURL(event).pathname.replace(/\/+$/, "") || "/";
  const target = thankYouPath(pathname);
  if (!target) {
    return;
  }

  const method = event.method.toUpperCase();
  if (method !== "GET" && method !== "HEAD") {
    return;
  }

  noStore(event);

  const access = readThankYouCookie(getCookie(event, thankYouCookieName));
  if (!access) {
    clearThankYouAccess(event);
    if (target === "subresource") {
      throw createError({ statusCode: 404, statusMessage: "Not found" });
    }
    return sendRedirect(event, "/contact", 302);
  }

  if (target === "page" && access.kind === "i") {
    consumeThankYouAccess(event, access.nonce);
  }
});
