/** Simple in-memory daily cap per IP — protects free env quota on Vercel. */

type Bucket = { day: string; count: number };

const buckets = new Map<string, Bucket>();

function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

export function companionDailyLimit(): number {
  const n = Number(process.env.COMPANION_DAILY_LIMIT || "80");
  return Number.isFinite(n) && n > 0 ? Math.min(500, Math.floor(n)) : 80;
}

export function checkCompanionRateLimit(ip: string): {
  ok: boolean;
  remaining: number;
  limit: number;
} {
  const limit = companionDailyLimit();
  const day = todayUtc();
  const key = ip || "unknown";
  let b = buckets.get(key);
  if (!b || b.day !== day) {
    b = { day, count: 0 };
    buckets.set(key, b);
  }
  const remaining = Math.max(0, limit - b.count);
  return { ok: b.count < limit, remaining, limit };
}

export function bumpCompanionRateLimit(ip: string) {
  const day = todayUtc();
  const key = ip || "unknown";
  let b = buckets.get(key);
  if (!b || b.day !== day) b = { day, count: 0 };
  b.count += 1;
  buckets.set(key, b);
}
