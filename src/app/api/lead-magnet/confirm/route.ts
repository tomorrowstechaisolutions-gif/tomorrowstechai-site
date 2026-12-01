import { MAGNETS, SITE } from "@/lib/forms/email-content";
import { confirmMagnetLead } from "@/lib/lead-magnet/confirm";
import { readMagnetToken } from "@/lib/lead-magnet/token";
import { supabaseAdmin, supabaseConfigured } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const to = (path: string) =>
  new Response(null, { status: 303, headers: { Location: `${SITE}${path}`, "Cache-Control": "no-store" } });

/** The link in a free-guide email. Whatever happens to our records, a good link always gets them the PDF. */
export async function GET(request: Request) {
  const link = readMagnetToken(new URL(request.url).searchParams.get("t"));
  const magnet = link ? MAGNETS[link.magnetId] : undefined;
  if (!link || !magnet) return to("/free");

  try {
    if (supabaseConfigured()) await confirmMagnetLead(supabaseAdmin(), link.leadId, magnet);
  } catch (err) {
    console.error("Lead magnet confirm failed:", err instanceof Error ? err.message : err);
  }
  return to(magnet.pdfPath);
}

/** Link checkers ask with HEAD, which Next would otherwise answer by running GET. */
export async function HEAD() {
  return new Response(null, { status: 204 });
}
