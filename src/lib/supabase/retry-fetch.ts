type Fetch = typeof fetch;

const TRIES = 3;
const sleep = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

/**
 * The database gateway stamps each request with a short-lived token, and now
 * and then its clock is a moment ahead of the database's, which then answers
 * 401 "JWT issued at future". The query was refused before it ran, so asking
 * again a second later is safe, writes included. Nothing else is retried.
 */
export function retryFutureJwt(inner: Fetch, wait: (ms: number) => Promise<void> = sleep): Fetch {
  return async (input, init) => {
    const repeatable =
      !(input instanceof Request) && (init?.body == null || typeof init.body === "string");
    for (let attempt = 1; ; attempt++) {
      const res = await inner(input, init);
      if (res.status !== 401 || !repeatable || attempt >= TRIES) return res;
      const text = await res.clone().text().catch(() => "");
      if (!text.includes("JWT issued at future")) return res;
      await wait(1000 * attempt);
    }
  };
}
