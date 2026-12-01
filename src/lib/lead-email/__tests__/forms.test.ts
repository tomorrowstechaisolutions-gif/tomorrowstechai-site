import { beforeEach, describe, expect, it, vi } from "vitest";
import { fakeSupabase } from "@/test-support/fake-supabase";

const h = vi.hoisted(() => ({ db: null as unknown, intake: vi.fn(), send: vi.fn(), takesMail: vi.fn(), notify: vi.fn() }));
vi.mock("server-only", () => ({}));
vi.mock("resend", () => ({ Resend: class { emails = { send: h.send }; } }));
vi.mock("@/lib/supabase/admin", () => ({ supabaseAdmin: () => h.db, supabaseConfigured: () => true }));
vi.mock("@/lib/campaign/intake", () => ({ intakeLead: h.intake }));
vi.mock("@/lib/notifications/owner", () => ({ notifyOwner: async (_k: string, _s: string, go: () => unknown) => { h.notify(); await go(); } }));
vi.mock("@/lib/system-emails/store", () => ({ emailCopy: async () => ({}) }));
vi.mock("@/lib/rate-limit", () => ({ clientIp: () => "ip", rateLimitDurable: async () => ({ ok: true }) }));
vi.mock("@/lib/lead-email/domain", () => ({ domainTakesMail: h.takesMail }));

import { POST as contact } from "@/app/api/contact/route";
import { POST as guide } from "@/app/api/guide/lead/route";
import { GET as confirm, HEAD } from "@/app/api/lead-email/confirm/route";
import { flagBouncedLead } from "@/lib/lead-magnet/bounce";
import { leadEmailToken, readLeadEmailToken } from "../token";

let tables: ReturnType<typeof fakeSupabase>["tables"];
const post = (route: typeof contact, body: object) =>
  route(new Request("http://localhost/", { method: "POST", body: JSON.stringify({ name: "Pat Doe", email: "pat@example.com", elapsed_ms: 9000, ...body }) }));
const toVisitor = () => h.send.mock.calls.map((c) => c[0]).filter((m) => m.to === "pat@example.com");

beforeEach(() => {
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "k");
  vi.stubEnv("RESEND_API_KEY", "t");
  const f = fakeSupabase({
    leads: [{ id: "lead-1", email: "pat@example.com", tags: ["kept"], email_consent: true }],
    lead_events: [], email_suppressions: [], lead_followups: [{ id: "f", lead_id: "lead-1", status: "pending" }],
  });
  tables = f.tables; h.db = f.db;
  h.intake.mockReset().mockResolvedValue({ stored: true, duplicate: false, leadId: "lead-1" });
  h.send.mockReset().mockResolvedValue({ error: null });
  h.takesMail.mockReset().mockResolvedValue(true);
  h.notify.mockReset();
});

describe.each([["contact", contact, { message: "Can you help us with scheduling?" }], ["guide", guide, {}]] as const)("%s form", (_n, route, extra) => {
  it("refuses a domain that takes no mail, in words the page shows, and saves nothing", async () => {
    h.takesMail.mockResolvedValue(false);
    const res = await post(route, extra);
    expect(res.status).toBe(400);
    expect((await res.json()).error).toMatch(/valid/i);
    expect(h.intake).not.toHaveBeenCalled();
    expect(h.notify).not.toHaveBeenCalled();
  });
  it("emails a new lead one confirm link, and marks them unconfirmed until it is clicked", async () => {
    expect((await post(route, extra)).status).toBe(200);
    expect(toVisitor()).toHaveLength(1);
    expect(toVisitor()[0].text).toContain(`/api/lead-email/confirm?t=${leadEmailToken("lead-1")}`);
    expect(toVisitor()[0].tags).toContainEqual({ name: "lead_id", value: "lead-1" });
    expect(tables.leads[0].tags).toEqual(["kept", "email_unconfirmed"]);
  });
  it("does not email somebody already in the CRM", async () => {
    h.intake.mockResolvedValue({ stored: true, duplicate: true, leadId: "lead-1" });
    await post(route, extra);
    expect(toVisitor()).toHaveLength(0);
    expect(tables.leads[0].tags).toEqual(["kept"]);
  });
  it("never repeats what the visitor typed, so the form cannot be used to send spam", async () => {
    await post(route, { ...extra, name: "BUY-NOW spam.example" });
    expect(toVisitor()[0].text + toVisitor()[0].subject).not.toMatch(/BUY-NOW|spam\.example/);
  });
  it("still succeeds for the visitor when that email fails", async () => {
    h.send.mockImplementation(async (m: { to: string }) => { if (m.to === "pat@example.com") throw new Error("down"); return { error: null }; });
    expect((await post(route, extra)).status).toBe(200);
  });
});

it("does not answer a sales pitch", async () => {
  await post(contact, { message: "We can help you get more customers." });
  expect(toVisitor()).toHaveLength(0);
});

describe("the confirm link", () => {
  const click = (t: string) => confirm(new Request(`http://localhost/api/lead-email/confirm?t=${t}`));
  beforeEach(() => { tables.leads[0].tags = ["kept", "email_unconfirmed"]; });
  it("confirms once and thanks them", async () => {
    const res = await click(leadEmailToken("lead-1")!);
    await click(leadEmailToken("lead-1")!);
    expect(res.headers.get("location")).toMatch(/\/email-confirmed$/);
    expect(tables.leads[0].tags).toEqual(["kept", "email_confirmed"]);
    expect(tables.lead_events).toHaveLength(1);
  });
  it("ignores a forged link", async () => {
    expect((await click("lead-1.junk")).headers.get("location")).not.toMatch(/email-confirmed/);
    expect(tables.leads[0].tags).toContain("email_unconfirmed");
  });
  it("does not confirm on HEAD", async () => {
    expect((await HEAD()).status).toBe(204);
  });
  it("does not change consent", async () => {
    tables.leads[0].email_consent = false;
    await click(leadEmailToken("lead-1")!);
    expect(tables.leads[0].email_consent).toBe(false);
  });
  it("reads only its own tokens", () => {
    expect(readLeadEmailToken(leadEmailToken("lead-1"))).toBe("lead-1");
    expect(readLeadEmailToken(null)).toBeNull();
    expect(readLeadEmailToken("lead-2." + leadEmailToken("lead-1")!.split(".")[1])).toBeNull();
  });
});

it("a bounced confirmation flags the lead and cancels its follow-ups", async () => {
  expect(await flagBouncedLead(h.db as never, { kind: "lead_confirm", lead_id: "lead-1" }, "pat@example.com")).toBe(true);
  expect(tables.leads[0].tags).toContain("bad_email");
  expect(tables.lead_followups[0].status).toBe("cancelled");
});
