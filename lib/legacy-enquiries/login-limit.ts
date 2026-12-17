import "server-only";

const state = globalThis as typeof globalThis & { legacyLoginLimit?: { attempts: number; resetAt: number; busy: boolean } };

// This protects this process without storing external API records or using SQL.
export function beginLegacyLogin() {
  const now = Date.now();
  const bucket = state.legacyLoginLimit ??= { attempts: 0, resetAt: now + 15 * 60_000, busy: false };
  if (bucket.resetAt <= now) { bucket.attempts = 0; bucket.resetAt = now + 15 * 60_000; }
  if (bucket.busy || bucket.attempts >= 20) return { allowed: false as const, retryAfter: bucket.busy ? 1 : Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)) };
  bucket.attempts += 1;
  bucket.busy = true;
  return { allowed: true as const, release: () => { bucket.busy = false; } };
}
