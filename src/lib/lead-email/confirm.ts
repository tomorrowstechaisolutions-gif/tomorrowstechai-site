import "server-only";
import { Resend } from "resend";
import type { SupabaseClient } from "@supabase/supabase-js";
import { fromEmail } from "@/lib/campaign/emails";
import { SITE } from "@/lib/forms/email-content";
import { UNCONFIRMED_TAG } from "@/lib/lead-magnet/confirm";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { leadEmailToken } from "./token";

/** Shown when the address's domain cannot receive mail. Tess's page only shows messages with "valid" in them. */
export const BAD_DOMAIN_MESSAGE = "Enter a valid email address. That one can't receive mail.";

/**
 * Emails a brand-new lead one link that proves their address works. A click
 * marks them confirmed; a hard bounce flags them (lead-magnet/bounce.ts).
 *
 * The wording is fixed. Nothing the visitor typed goes into it, not even a
 * name, so the form cannot be used to send a stranger somebody else's words.
 * Best effort: whatever happens here, the visitor's message already went through.
 */
export async function askToConfirm(leadId: string, email: string): Promise<void> {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const token = leadEmailToken(leadId);
    if (!apiKey || !token) return;

    const db = supabaseAdmin();
    const { data } = await db.from("leads").select("tags").eq("id", leadId).maybeSingle();
    const tags = ((data as { tags?: string[] | null } | null)?.tags ?? []) as string[];
    await db.from("leads").update({ tags: [...new Set([...tags, UNCONFIRMED_TAG])] }).eq("id", leadId);

    const sent = await new Resend(apiKey).emails.send({
      from: fromEmail(),
      to: email,
      subject: "We got your message · Tomorrow’s Tech AI",
      text: `Hi,

Thanks for reaching out to Tomorrow’s Tech AI. We'll be in touch within one business day.

One quick thing: click here so we know this address reaches you.

${SITE}/api/lead-email/confirm?t=${token}

If you didn't contact us, ignore this email. You won't be added to any list by it.

— John
Founder, Tomorrow’s Tech AI
${SITE}`,
      tags: [{ name: "kind", value: "lead_confirm" }, { name: "lead_id", value: leadId }],
    });
    if (sent.error) console.error("Lead confirm email:", sent.error.message);
  } catch (err) {
    console.error("Lead confirm email:", err instanceof Error ? err.message : err);
  }
}

/** They clicked it. Consent is left alone: this proves the address, it is not a sign-up. */
export async function confirmLeadEmail(db: SupabaseClient, leadId: string): Promise<void> {
  const { data, error } = await db.from("leads").select("id, tags").eq("id", leadId).maybeSingle();
  if (error) throw new Error(error.message);
  const tags = ((data?.tags ?? []) as string[]);
  if (!data || tags.includes("email_confirmed")) return;

  const { error: updateError } = await db
    .from("leads")
    .update({ tags: [...tags.filter((t) => t !== UNCONFIRMED_TAG), "email_confirmed"] })
    .eq("id", leadId);
  if (updateError) throw new Error(updateError.message);
  await db.from("lead_events").insert({ lead_id: leadId, type: "system", body: "Confirmed their email address.", actor: "system" });
}
