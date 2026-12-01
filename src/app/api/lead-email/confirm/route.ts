import { SITE } from "@/lib/forms/email-content";
import { confirmLeadEmail } from "@/lib/lead-email/confirm";
import { readLeadEmailToken } from "@/lib/lead-email/token";
import { supabaseAdmin, supabaseConfigured } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const to = (path: string) =>
  new Response(null, { status: 303, headers: { Location: `${SITE}${path}`, "Cache-Control": "no-store" } });

export async function GET(request: Request) {
  const leadId = readLeadEmailToken(new URL(request.url).searchParams.get("t"));
  if (!leadId) return to("/contact");
  try {
    if (supabaseConfigured()) await confirmLeadEmail(supabaseAdmin(), leadId);
  } catch (err) {
    console.error("Lead email confirm failed:", err instanceof Error ? err.message : err);
  }
  return to("/email-confirmed");
}

/** Link checkers ask with HEAD, which Next would otherwise answer by running GET. */
export async function HEAD() {
  return new Response(null, { status: 204 });
}
