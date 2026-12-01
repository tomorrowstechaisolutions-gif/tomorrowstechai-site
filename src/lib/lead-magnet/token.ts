import "server-only";
import crypto from "node:crypto";

/**
 * The link in a free-guide email: "<lead id>.<magnet id>.<mac>". It carries the
 * lead id rather than the address, so no email ends up in a URL or a log.
 * Keyed like the unsubscribe links, with its own prefix so the two never mix.
 */
function mac(leadId: string, magnetId: string): string | null {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) return null;
  return crypto.createHmac("sha256", key).update(`lead-magnet:${leadId}:${magnetId}`).digest("hex").slice(0, 32);
}

export function magnetToken(leadId: string, magnetId: string): string | null {
  const m = mac(leadId, magnetId);
  return m ? `${leadId}.${magnetId}.${m}` : null;
}

export function readMagnetToken(token: string | null): { leadId: string; magnetId: string } | null {
  const [leadId, magnetId, given, ...rest] = (token ?? "").split(".");
  if (!leadId || !magnetId || !given || rest.length) return null;
  const expected = mac(leadId, magnetId);
  const a = Buffer.from(given);
  const b = Buffer.from(expected ?? "");
  if (!expected || a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  return { leadId, magnetId };
}
