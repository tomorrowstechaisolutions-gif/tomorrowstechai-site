import crypto from "node:crypto";
import { beforeEach, expect, it, vi } from "vitest";
import { fakeSupabase } from "@/test-support/fake-supabase";

const h = vi.hoisted(() => ({ db: null as unknown }));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase/admin", () => ({ supabaseAdmin: () => h.db, supabaseConfigured: () => true }));

import { POST } from "@/app/api/webhooks/resend/route";

let fake: ReturnType<typeof fakeSupabase>;
beforeEach(() => {
  vi.stubEnv("RESEND_WEBHOOK_SECRET", "whsec_" + Buffer.from("k").toString("base64"));
  fake = fakeSupabase({ leads: [{ id: "lead-1", email: "pat@example.com", tags: [] }], lead_events: [], email_suppressions: [], email_campaign_recipients: [] });
  h.db = fake.db;
});

function deliver(type: string, bounceType: string) {
  const body = JSON.stringify({ type, data: { email_id: "m1", to: ["pat@example.com"], tags: { kind: "lead_magnet", lead_id: "lead-1" }, bounce: { type: bounceType } } });
  const ts = String(Math.floor(Date.now() / 1000));
  const sig = crypto.createHmac("sha256", Buffer.from("k")).update(`id.${ts}.${body}`).digest("base64");
  return POST(new Request("http://localhost/", { method: "POST", body, headers: { "svix-id": "id", "svix-timestamp": ts, "svix-signature": `v1,${sig}` } }));
}

it("flags the lead on a hard bounce", async () => {
  expect((await deliver("email.bounced", "Permanent")).status).toBe(200);
  expect(fake.tables.leads[0].tags).toContain("bad_email");
});
it.each([["email.bounced", "Transient"], ["email.delivered", "Permanent"]])("ignores %s / %s", async (type, bounce) => {
  await deliver(type, bounce);
  expect(fake.tables.leads[0].tags).toEqual([]);
});
it("asks Resend to retry when the flag could not be saved", async () => {
  fake.failNext("leads", "update");
  expect((await deliver("email.bounced", "Permanent")).status).toBe(500);
});
