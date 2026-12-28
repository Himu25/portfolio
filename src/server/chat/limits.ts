import { isIP } from "node:net";

// Trust only an address supplied by the hosting platform, never an arbitrary
// X-Forwarded-For chain. Other hosts share the instance budget.
function visitor(headers: Headers) {
  if (process.env.VERCEL !== "1") return;
  const address = headers.get("x-vercel-forwarded-for")?.trim();
  if (address && isIP(address)) return address;
}

type Bucket = { count: number; reset: number };
export function createBudget() {
  const clients = new Map<string, Bucket>();
  let total: Bucket = { count: 0, reset: 0 };
  let active = 0;

  // Hard cap on concurrent upstream requests, plus a per-minute budget.
  // The process-wide cap also bounds the number of keys in the map.
  return (headers: Headers, now = Date.now()) => {
    if (now >= total.reset) {
      total = { count: 0, reset: now + 60_000 };
      for (const [key, bucket] of clients) if (now >= bucket.reset) clients.delete(key);
    }
    const ip = visitor(headers);
    let client = ip && clients.get(ip);
    if (!client || now >= client.reset) client = { count: 0, reset: now + 60_000 };
    const waitUntil = Math.max(total.count >= 60 ? total.reset : 0, client.count >= 12 ? client.reset : 0);
    if (waitUntil > now) return { retryAfter: Math.ceil((waitUntil - now) / 1000) };
    if (active >= 6) return { retryAfter: 2 };
    if (ip) {
      client.count++;
      clients.set(ip, client);
    }
    total.count++;
    active++;
    return {
      release: () => {
        active--;
      },
    };
  };
}

export const reserve = createBudget();
