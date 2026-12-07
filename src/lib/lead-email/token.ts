import "server-only";
import crypto from "node:crypto";

/** The confirm link for form leads: "<lead id>.<mac>". Same idea as lead-magnet/token.ts, different prefix. */
export function leadEmailToken(leadId: string): string | null {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) return null;
  return `${leadId}.${crypto.createHmac("sha256", key).update(`lead-email:${leadId}`).digest("hex").slice(0, 32)}`;
}

export function readLeadEmailToken(token: string | null): string | null {
  const [leadId, , ...rest] = (token ?? "").split(".");
  if (!token || !leadId || rest.length) return null;
  const a = Buffer.from(token);
  const b = Buffer.from(leadEmailToken(leadId) ?? "");
  return a.length === b.length && crypto.timingSafeEqual(a, b) ? leadId : null;
}
