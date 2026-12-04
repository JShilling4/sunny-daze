import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { H3Event } from "h3";

export const thankYouCookieName = "site_thanks";

const COOKIE_SECRET = "site-thank-you-v1";
/** Time allowed between a successful submit and the thank-you page load. */
const GRANT_MS = 2 * 60 * 1000;
/** How long a refresh can still open the page after the first view. */
const VIEW_MS = 20 * 1000;

type CookieKind = "i" | "c";

function sign(kind: CookieKind, exp: number, nonce: string) {
  const payload = `${kind}.${exp}.${nonce}`;
  const sig = createHmac("sha256", COOKIE_SECRET)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function cookieOptions(event: H3Event, maxAgeSeconds: number) {
  const secure =
    getRequestProtocol(event, { xForwardedProto: true }) === "https";
  return {
    httpOnly: true,
    secure,
    sameSite: "lax" as const,
    path: "/thank-you",
    maxAge: maxAgeSeconds,
  };
}

/** Valid grant (`i`) or already-viewed (`c`) cookie. Expired and forged values fail. */
export function readThankYouCookie(value: string | undefined) {
  if (!value) {
    return null;
  }
  const parts = value.split(".");
  if (parts.length !== 4) {
    return null;
  }
  const [kind, expRaw, nonce, sig] = parts;
  if ((kind !== "i" && kind !== "c") || !expRaw || !nonce || !sig) {
    return null;
  }
  if (!/^\d+$/.test(expRaw) || !/^[a-f0-9]{32}$/.test(nonce)) {
    return null;
  }
  const payload = `${kind}.${expRaw}.${nonce}`;
  const expected = createHmac("sha256", COOKIE_SECRET)
    .update(payload)
    .digest("base64url");
  const actualBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expected);
  if (
    actualBuf.length !== expectedBuf.length ||
    !timingSafeEqual(actualBuf, expectedBuf)
  ) {
    return null;
  }
  const exp = Number(expRaw);
  if (exp < Date.now()) {
    return null;
  }
  return { kind: kind as CookieKind, exp, nonce };
}

export function createThankYouGrantToken(now = Date.now()) {
  const exp = now + GRANT_MS;
  const nonce = randomBytes(16).toString("hex");
  return sign("i", exp, nonce);
}

export function grantThankYouAccess(event: H3Event) {
  setCookie(
    event,
    thankYouCookieName,
    createThankYouGrantToken(),
    cookieOptions(event, GRANT_MS / 1000),
  );
}

/** First page view shortens the cookie so a later refresh or shared link stops working. */
export function consumeThankYouAccess(event: H3Event, nonce: string) {
  const exp = Date.now() + VIEW_MS;
  setCookie(
    event,
    thankYouCookieName,
    sign("c", exp, nonce),
    cookieOptions(event, VIEW_MS / 1000),
  );
}

export function clearThankYouAccess(event: H3Event) {
  deleteCookie(event, thankYouCookieName, cookieOptions(event, 0));
}
