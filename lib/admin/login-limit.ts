import "server-only";

// Process-wide limit for this single-admin installation. A deployment with
// multiple workers must additionally rate-limit at its shared gateway/store.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;
const state = globalThis as typeof globalThis & {
  adminLoginLimit?: { attempts: number; resetAt: number; busy: boolean };
};

export function beginLoginAttempt(): { allowed: true; release: () => void } | { allowed: false; retryAfter: number } {
  const now = Date.now();
  const bucket = state.adminLoginLimit ??= { attempts: 0, resetAt: now + WINDOW_MS, busy: false };
  if (bucket.resetAt <= now) {
    bucket.attempts = 0;
    bucket.resetAt = now + WINDOW_MS;
  }
  if (bucket.busy || bucket.attempts >= MAX_ATTEMPTS) {
    return { allowed: false, retryAfter: bucket.busy ? 1 : Math.ceil((bucket.resetAt - now) / 1000) };
  }
  bucket.attempts += 1;
  bucket.busy = true;
  return { allowed: true, release: () => { bucket.busy = false; } };
}
