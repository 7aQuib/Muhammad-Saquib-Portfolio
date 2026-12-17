import { headers } from "next/headers";

/**
 * Escapes HTML special characters to prevent HTML injection in email templates.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Best-effort client IP lookup behind Vercel/reverse proxies for Server Action rate limiting.
 */
export async function getClientIp(): Promise<string> {
  try {
    const hdrs = await headers();
    const forwarded = hdrs.get("x-forwarded-for");
    if (forwarded) {
      return forwarded.split(",")[0].trim();
    }
    return hdrs.get("x-real-ip") || "unknown";
  } catch {
    return "unknown";
  }
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

/**
 * In-memory sliding window guard per IP + action key to mitigate automated form floods
 * inside warm Fluid Compute instances (complements Vercel WAF rate limits).
 */
export async function enforceRateLimit(
  actionKey: string,
  maxRequests: number,
  windowMs: number
): Promise<{ allowed: true } | { allowed: false; retryAfterSeconds: number }> {
  const ip = await getClientIp();
  const key = `${actionKey}:${ip}`;
  const now = Date.now();

  // Opportunistic cleanup to keep memory bounded
  if (rateLimitStore.size > 500) {
    for (const [k, v] of rateLimitStore.entries()) {
      if (v.resetAt <= now) {
        rateLimitStore.delete(k);
      }
    }
  }

  const existing = rateLimitStore.get(key);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true };
}
