import "server-only";
import { Resend } from "resend";
import type { SupabaseClient } from "@supabase/supabase-js";
import { adminEmail, fromEmail } from "@/lib/campaign/emails";
import { loadSuppression } from "@/lib/email-marketing/suppression";
import { normalizeEmail } from "@/lib/email-marketing/types";
import { buildOwnerMagnetEmail, type Magnet } from "@/lib/forms/email-content";
import { notifyOwner } from "@/lib/notifications/owner";
import { emailCopy } from "@/lib/system-emails/store";

const DEFAULT_AUDIENCE_ID = "47085ffe-414f-4530-a900-9d4ff86ad98d";

/** On a lead whose address nobody has proved works yet. */
export const UNCONFIRMED_TAG = "email_unconfirmed";

/**
 * They clicked the link in the guide email, so the address works: confirm the
 * lead, join the list and tell John. Once per lead and guide.
 *
 * Never a way back onto the list for somebody who left it. Consent is restored
 * only on a lead this form created unconfirmed, never one that withdrew it.
 */
export async function confirmMagnetLead(db: SupabaseClient, leadId: string, magnet: Magnet): Promise<void> {
  const { data, error } = await db
    .from("leads")
    .select("id, email, first_name, tags, email_consent, unsubscribed_at, do_not_contact")
    .eq("id", leadId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data?.email) return;

  const tags = (data.tags ?? []) as string[];
  const done = `confirmed:${magnet.id}`;
  if (tags.includes(done)) return;

  const email = normalizeEmail(data.email as string);
  const wasUnconfirmed = tags.includes(UNCONFIRMED_TAG);
  // The missing consent is what this click supplies, so it alone does not block an unconfirmed lead.
  const blockedAs = (await loadSuppression(db, [email])).blocked.get(email);
  const mayJoin = !blockedAs || (blockedAs === "no_consent" && wasUnconfirmed);

  const { error: updateError } = await db
    .from("leads")
    .update({
      tags: [...new Set([...tags.filter((t) => t !== UNCONFIRMED_TAG), "email_confirmed", done])],
      ...(mayJoin && wasUnconfirmed ? { email_consent: true, consent_at: new Date().toISOString() } : {}),
    })
    .eq("id", leadId);
  if (updateError) throw new Error(updateError.message);

  await db.from("lead_events").insert({
    lead_id: leadId,
    type: "form_submit",
    body: `Confirmed their email and opened the free guide: ${magnet.title}.`,
    actor: "system",
    meta: { magnet: magnet.id, confirmed: true },
  });

  const apiKey = process.env.RESEND_API_KEY;
  if (!mayJoin || !apiKey) return;
  const resend = new Resend(apiKey);
  const audienceId = process.env.RESEND_AUDIENCE_ID || DEFAULT_AUDIENCE_ID;
  const firstName = (data.first_name as string | null) ?? "";

  const joined = await resend.contacts.create({ audienceId, email, firstName: firstName || undefined, unsubscribed: false });
  // Already on the list, or the list is down: the confirmation is saved either way.
  if (joined.error) {
    console.error("Lead magnet list join:", joined.error.message);
    return;
  }

  await notifyOwner("lead.magnet_download", `${magnet.title}: ${email}`, async () => {
    const mail = buildOwnerMagnetEmail({ magnet, email, firstName, audienceId }, await emailCopy("forms.owner_magnet"));
    const res = await resend.emails.send({ from: fromEmail(), to: adminEmail(), subject: mail.subject, text: mail.text });
    return !res.error;
  });
}
