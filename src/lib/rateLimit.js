import { createHash } from "node:crypto";

const WINDOW_SECONDS = 15 * 60; // 15 minutes
const MAX_REQUESTS = 5;

function getClientKey(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const ip =
    forwardedFor?.split(",")[0]?.trim() || realIp?.trim() || "unknown";

  // Hash IP addresses before storing keys in Redis.
  const hash = createHash("sha256").update(ip).digest("hex").slice(0, 24);
  return `portfolio:contact:rl:${hash}`;
}

/**
 * Optional distributed rate limiter backed by Upstash Redis REST API.
 * Suitable for serverless deployments (no per-instance in-memory Map).
 * When UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN are unset, this
 * cleanly reports `{ enforced: false }` instead of faking rate limiting.
 */
export async function checkContactRateLimit(request) {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!url || !token) {
    return {
      allowed: true,
      enforced: false,
      retryAfterSeconds: 0,
    };
  }

  const key = getClientKey(request);

  try {
    const response = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, WINDOW_SECONDS, "NX"],
        ["TTL", key],
      ]),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("[contact-ratelimit] Upstash responded:", response.status);
      return { allowed: true, enforced: false, retryAfterSeconds: 0 };
    }

    const results = await response.json();
    const count = Number(results?.[0]?.result ?? 0);
    const ttl = Number(results?.[2]?.result ?? WINDOW_SECONDS);

    if (count > MAX_REQUESTS) {
      return {
        allowed: false,
        enforced: true,
        retryAfterSeconds: ttl > 0 ? ttl : WINDOW_SECONDS,
      };
    }

    return { allowed: true, enforced: true, retryAfterSeconds: 0 };
  } catch (error) {
    console.error("[contact-ratelimit] Request failed:", error?.message);
    return { allowed: true, enforced: false, retryAfterSeconds: 0 };
  }
}
