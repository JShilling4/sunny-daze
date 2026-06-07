import type { H3Event } from "h3";
import { getRequestIP } from "h3";

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MIN_SUBMIT_DELAY_MS = 3000;
const MAX_FORM_AGE_MS = 60 * 60 * 1000;

interface RateLimitEntry {
  count: number;
  windowStart: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

const spamPatterns = [
  /\b(viagra|cialis|casino|crypto wallet|bitcoin investment)\b/i,
  /\[url=/i,
  /<a\s+href/i,
];

const suspiciousUserAgentPatterns =
  /curl|wget|python-requests|scrapy|httpclient|libwww-perl/i;

export function getClientIp(event: H3Event): string {
  return getRequestIP(event, { xForwardedFor: true }) ?? "unknown";
}

/** Honeypot field — bots fill hidden inputs; humans never see them. */
export function isHoneypotTriggered(value: string | undefined): boolean {
  return Boolean(value?.trim());
}

/** Reject instant submissions (automated scripts). */
export function isSubmissionTooFast(formLoadedAt: number | undefined): boolean {
  if (!formLoadedAt || !Number.isFinite(formLoadedAt)) {
    return true;
  }
  return Date.now() - formLoadedAt < MIN_SUBMIT_DELAY_MS;
}

/** Reject replayed or stale form tokens. */
export function isFormTimestampStale(formLoadedAt: number | undefined): boolean {
  if (!formLoadedAt || !Number.isFinite(formLoadedAt)) {
    return true;
  }
  return Date.now() - formLoadedAt > MAX_FORM_AGE_MS;
}

export function isRateLimited(ip: string): boolean {
  const now = Date.now();

  for (const [key, entry] of rateLimitStore) {
    if (now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
      rateLimitStore.delete(key);
    }
  }

  const entry = rateLimitStore.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { count: 1, windowStart: now });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

export function hasSpamContent(...parts: string[]): boolean {
  const combined = parts.filter(Boolean).join("\n");
  const urlCount = (combined.match(/https?:\/\//gi) ?? []).length;
  if (urlCount > 3) {
    return true;
  }
  return spamPatterns.some((pattern) => pattern.test(combined));
}

export function isSuspiciousUserAgent(userAgent: string | undefined): boolean {
  const ua = userAgent?.trim() ?? "";
  if (!ua) {
    return true;
  }
  return suspiciousUserAgentPatterns.test(ua);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
