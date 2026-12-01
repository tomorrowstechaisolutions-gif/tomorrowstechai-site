import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { emailCopy } from "@/lib/system-emails/store";
import { MAGNETS, SITE, buildMagnetDownloadEmail } from "@/lib/forms/email-content";
import { isBotSubmission } from "@/lib/spam-trap";
import { clientIp, rateLimitDurable } from "@/lib/rate-limit";
import { intakeLead } from "@/lib/campaign/intake";
import { UNCONFIRMED_TAG } from "@/lib/lead-magnet/confirm";
import { magnetToken } from "@/lib/lead-magnet/token";
import { supabaseAdmin, supabaseConfigured } from "@/lib/supabase/admin";

export const runtime = "nodejs";

/**
 * Records a request as a CRM lead: source "lead_magnet", tagged with the
 * guide, and attributed to the page and UTM tags it came from (so a LinkedIn
 * post linking to /free/<guide>?utm_source=linkedin shows up as such).
 * A new lead is saved unconfirmed and without consent, so nothing mails it
 * until they click the link in the guide email (./confirm/route.ts).
 * Best effort: a CRM hiccup never costs the visitor their guide.
 */
async function recordDownloadLead(opts: {
  email: string;
  firstName: string;
  magnetId: string;
  magnetTitle: string;
  ip: string;
  req: NextRequest;
}): Promise<string | null> {
  try {
    let landing: URL | null = null;
    try {
      const ref = opts.req.headers.get("referer");
      landing = ref ? new URL(ref) : null;
    } catch {
      landing = null;
    }
    const utm = (k: string) => landing?.searchParams.get(k)?.slice(0, 200) || null;

    const result = await intakeLead({
      first_name: opts.firstName,
      last_name: "",
      email: opts.email,
      services_interested: [`Free guide: ${opts.magnetTitle}`],
      source: "lead_magnet",
      campaign: opts.magnetTitle,
      landing_page: landing ? landing.pathname : null,
      utm_source: utm("utm_source"),
      utm_medium: utm("utm_medium"),
      utm_campaign: utm("utm_campaign"),
      utm_content: utm("utm_content"),
      utm_term: utm("utm_term"),
      email_consent: false,
      sms_consent: false,
      consent_text: "Requested a free guide by email and joined the Tomorrow’s Tech AI email list.",
      ip_address: opts.ip,
      user_agent: opts.req.headers.get("user-agent"),
      schedule_followups: false,
    });
    if (!result.stored || !result.leadId || !supabaseConfigured()) return null;

    const db = supabaseAdmin();
    const tags = ["lead_magnet", `magnet:${opts.magnetId}`, ...(result.duplicate ? [] : [UNCONFIRMED_TAG])];
    const { data: current } = await db.from("leads").select("tags").eq("id", result.leadId).maybeSingle();
    const existing = ((current as { tags?: string[] | null } | null)?.tags ?? []) as string[];
    await db.from("leads").update({ tags: Array.from(new Set([...existing, ...tags])) }).eq("id", result.leadId);
    await db.from("lead_events").insert({
      lead_id: result.leadId,
      type: "form_submit",
      body: `Asked for the free guide: ${opts.magnetTitle}. The download happens when they click the link in the email.`,
      actor: "system",
      meta: { magnet: opts.magnetId, landing_page: landing?.pathname ?? null, utm_source: utm("utm_source"), duplicate: result.duplicate },
    });
    return result.leadId;
  } catch (err) {
    console.error("Lead magnet CRM record failed:", err);
    return null;
  }
}

// Whitelist of lead magnets and their emails: src/lib/forms/email-content.ts.

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const ip = clientIp(req);
    const limit = await rateLimitDurable(`lead-magnet:${ip}`, { max: 5, windowMs: 60 * 60 * 1000 });
    if (!limit.ok) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const firstName =
      typeof body.firstName === "string" ? body.firstName.trim().slice(0, 100) : "";
    const magnetId =
      typeof body.magnet === "string" ? body.magnet.trim() : "operations-audit";

    if (!email || !isValidEmail(email) || email.length > 200) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const magnet = MAGNETS[magnetId];
    if (!magnet) {
      return NextResponse.json(
        { error: "Unknown download." },
        { status: 400 }
      );
    }

    // Looks exactly like a real success, but nothing is emailed or stored.
    if (isBotSubmission(body as Record<string, unknown>, "lead-magnet", 1500)) {
      return NextResponse.json({ ok: true, title: magnet.title }, { status: 200 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      "Tomorrow’s Tech AI <hello@tomorrowstechai.com>";

    if (!apiKey) {
      return NextResponse.json(
        { error: "This download isn't configured yet. Try again shortly." },
        { status: 500 }
      );
    }

    // 1. Save them in the CRM, unconfirmed.
    const leadId = await recordDownloadLead({ email, firstName, magnetId: magnet.id, magnetTitle: magnet.title, ip, req });

    // 2. Email the link. Clicking it confirms the address, joins the list and
    // tells John. Without a saved lead there is nothing to confirm, so the
    // email carries the PDF itself and nobody joins the list.
    const token = leadId ? magnetToken(leadId, magnet.id) : null;
    const mail = buildMagnetDownloadEmail(
      magnet,
      firstName,
      await emailCopy("forms.magnet_download"),
      token ? `${SITE}/api/lead-magnet/confirm?t=${token}` : undefined
    );
    const sent = await new Resend(apiKey).emails.send({
      from: fromEmail,
      to: email,
      subject: mail.subject,
      text: mail.text,
      // How the Resend webhook finds the lead if this bounces.
      ...(leadId ? { tags: [{ name: "kind", value: "lead_magnet" }, { name: "lead_id", value: leadId }] } : {}),
    });
    if (sent.error) {
      console.error("Lead magnet email send error:", sent.error);
      return NextResponse.json(
        { error: "We couldn't send the email. Check the address and try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, title: magnet.title }, { status: 200 });
  } catch (err) {
    console.error("Lead magnet API error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
