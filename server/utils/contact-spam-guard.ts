const MIN_FORM_AGE_MS = 3_000;
const MAX_FORM_AGE_MS = 2 * 60 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

const rateLimitHits = new Map<string, number[]>();

function pruneRateLimitStore(now: number) {
  if (rateLimitHits.size < 500) {
    return;
  }
  for (const [ip, timestamps] of rateLimitHits) {
    const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
    if (recent.length === 0) {
      rateLimitHits.delete(ip);
    } else {
      rateLimitHits.set(ip, recent);
    }
  }
}

export function isHoneypotTriggered(
  honeypot: Record<string, string> | undefined,
): boolean {
  if (!honeypot) {
    return false;
  }
  return Object.values(honeypot).some((value) => value.trim().length > 0);
}

export function isFormTimingValid(loadedAt: unknown): boolean {
  if (typeof loadedAt !== "number" || !Number.isFinite(loadedAt)) {
    return false;
  }
  const elapsed = Date.now() - loadedAt;
  return elapsed >= MIN_FORM_AGE_MS && elapsed <= MAX_FORM_AGE_MS;
}

export function isContactRateLimited(ip: string): boolean {
  const now = Date.now();
  pruneRateLimitStore(now);

  const recent = (rateLimitHits.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    return true;
  }

  recent.push(now);
  rateLimitHits.set(ip, recent);
  return false;
}
