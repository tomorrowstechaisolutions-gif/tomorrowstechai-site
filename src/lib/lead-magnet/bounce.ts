import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { suppress } from "@/lib/email-marketing/suppression";
import { normalizeEmail } from "@/lib/email-marketing/types";

type SentTags = Record<string, string> | { name: string; value: string }[] | undefined;

/**
 * A free-guide email hard bounced: flag the lead and stop emailing the address.
 * Returns false when the email was not one of ours, or the lead's address has
 * been corrected since it was sent. Throws if it could not be saved, so the
 * webhook answers 500 and Resend tries again; every step is safe to repeat.
 */
export async function flagBouncedLead(db: SupabaseClient, sent: SentTags, sentTo: string | undefined): Promise<boolean> {
  const tag = (name: string) => (Array.isArray(sent) ? sent.find((t) => t.name === name)?.value : sent?.[name]);
  const leadId = tag("lead_id");
  if (tag("kind") !== "lead_magnet" || !leadId || !sentTo) return false;

  const { data: lead, error } = await db.from("leads").select("id, email, tags").eq("id", leadId).maybeSingle();
  if (error) throw new Error(error.message);
  if (!lead?.email || normalizeEmail(lead.email as string) !== normalizeEmail(sentTo)) return false;

  const tags = (lead.tags ?? []) as string[];
  if (tags.includes("bad_email")) return true;

  await suppress(db, { email: sentTo, reason: "hard_bounce", leadId, note: "Free guide email bounced." });
  const { error: updateError } = await db
    .from("leads")
    .update({ tags: [...tags, "bad_email"], email_consent: false })
    .eq("id", leadId);
  if (updateError) throw new Error(updateError.message);
  await db.from("lead_events").insert({
    lead_id: leadId,
    type: "email_failed",
    body: "The free guide email bounced: this address does not work.",
    actor: "system",
  });
  return true;
}
