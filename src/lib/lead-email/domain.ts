import { resolve4, resolveMx } from "node:dns/promises";

type Lookups = {
  mx: (domain: string) => Promise<{ exchange: string }[]>;
  a: (domain: string) => Promise<string[]>;
};

/** The only answers that mean "no such thing". Anything else is our lookup failing, not their address. */
const MISSING = new Set(["ENOTFOUND", "ENODATA"]);
const isMissing = (err: unknown) => MISSING.has((err as { code?: string })?.code ?? "");

/**
 * False only when the address's domain certainly cannot receive mail. A slow
 * or broken lookup counts as true: a real person is never turned away over it.
 */
export async function domainTakesMail(
  email: string,
  lookups: Lookups = { mx: resolveMx, a: resolve4 },
  timeoutMs = 2500
): Promise<boolean> {
  const domain = email.split("@").pop() ?? "";
  if (!domain.includes(".")) return false;

  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<boolean>((done) => {
    timer = setTimeout(() => done(true), timeoutMs);
  });
  try {
    return await Promise.race([look(domain, lookups), late]);
  } finally {
    clearTimeout(timer);
  }
}

async function look(domain: string, { mx, a }: Lookups): Promise<boolean> {
  try {
    const records = await mx(domain);
    // A single empty host is how a domain says it takes no mail at all.
    if (records.length > 0) return records.some((r) => r.exchange !== "" && r.exchange !== ".");
  } catch (err) {
    if (!isMissing(err)) return true;
  }
  try {
    return (await a(domain)).length > 0;
  } catch (err) {
    return !isMissing(err);
  }
}
