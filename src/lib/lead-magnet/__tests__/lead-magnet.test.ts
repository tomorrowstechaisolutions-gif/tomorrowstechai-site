import { beforeEach, describe, expect, it, vi } from "vitest";
import { fakeSupabase } from "@/test-support/fake-supabase";

const h = vi.hoisted(() => ({ db: null as unknown, intake: vi.fn(), send: vi.fn(), join: vi.fn(), notify: vi.fn() }));
vi.mock("server-only", () => ({}));
vi.mock("resend", () => ({
  Resend: class {
    emails = { send: h.send };
    contacts = { create: h.join };
  },
}));
vi.mock("@/lib/supabase/admin", () => ({ supabaseAdmin: () => h.db, supabaseConfigured: () => true }));
vi.mock("@/lib/campaign/intake", () => ({ intakeLead: h.intake }));
vi.mock("@/lib/notifications/owner", () => ({ notifyOwner: h.notify }));
vi.mock("@/lib/system-emails/store", () => ({ emailCopy: async () => ({}) }));
vi.mock("@/lib/rate-limit", () => ({ clientIp: () => "ip", rateLimitDurable: async () => ({ ok: true }) }));

import { POST } from "@/app/api/lead-magnet/route";
import { GET, HEAD } from "@/app/api/lead-magnet/confirm/route";
import { flagBouncedLead } from "../bounce";
import { magnetToken, readMagnetToken } from "../token";

const MAGNET = "ai-business-bot-playbook";
let tables: ReturnType<typeof fakeSupabase>["tables"];

function useLead(over: Record<string, unknown> = {}) {
  const fake = fakeSupabase({
    leads: [{ id: "lead-1", email: "pat@example.com", first_name: "Pat", tags: ["email_unconfirmed"], email_consent: false, unsubscribed_at: null, do_not_contact: false, ...over }],
    lead_events: [],
    email_suppressions: [],
  });
  tables = fake.tables;
  h.db = fake.db;
}
const lead = () => tables.leads[0];
const ask = (over: object = {}) =>
  POST(new Request("http://localhost/api/lead-magnet", {
    method: "POST",
    body: JSON.stringify({ email: "pat@example.com", firstName: "Pat", magnet: MAGNET, elapsed_ms: 9000, ...over }),
  }) as never);
const click = (t: string) => GET(new Request(`http://localhost/api/lead-magnet/confirm?t=${t}`));

beforeEach(() => {
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-key");
  vi.stubEnv("RESEND_API_KEY", "test");
  useLead({ tags: [] });
  h.intake.mockReset().mockResolvedValue({ stored: true, duplicate: false, leadId: "lead-1" });
  h.send.mockReset().mockResolvedValue({ error: null });
  h.join.mockReset().mockResolvedValue({ error: null });
  h.notify.mockReset().mockResolvedValue(undefined);
});

describe("link token", () => {
  it("round-trips without carrying the email address", () => {
    const t = magnetToken("lead-1", MAGNET)!;
    expect(readMagnetToken(t)).toEqual({ leadId: "lead-1", magnetId: MAGNET });
  });
  it("rejects an edited token, junk, and a token for another guide", () => {
    const t = magnetToken("lead-1", MAGNET)!;
    expect(readMagnetToken(t.replace("lead-1", "lead-2"))).toBeNull();
    expect(readMagnetToken(t.replace(MAGNET, "human-advantage"))).toBeNull();
    expect(readMagnetToken("junk")).toBeNull();
    expect(readMagnetToken(null)).toBeNull();
  });
});

describe("asking for a guide", () => {
  it("never returns the PDF to the page", async () => {
    const res = await ask();
    expect(res.status).toBe(200);
    expect(JSON.stringify(await res.json())).not.toContain(".pdf");
  });
  it("does not give the PDF to a caught bot either, and emails nothing", async () => {
    const res = await ask({ elapsed_ms: 10 });
    expect(JSON.stringify(await res.json())).not.toContain(".pdf");
    expect(h.send).not.toHaveBeenCalled();
  });
  it("emails a confirm link, tagged so a bounce can find the lead", async () => {
    await ask();
    const mail = h.send.mock.calls[0][0];
    expect(mail.text).toContain(`/api/lead-magnet/confirm?t=${magnetToken("lead-1", MAGNET)}`);
    expect(mail.text).not.toContain(".pdf");
    expect(mail.tags).toContainEqual({ name: "lead_id", value: "lead-1" });
  });
  it("saves a new lead unconfirmed and without consent, off the list, and does not notify John", async () => {
    await ask();
    expect(h.intake.mock.calls[0][0].email_consent).toBe(false);
    expect(lead().tags).toContain("email_unconfirmed");
    expect(h.join).not.toHaveBeenCalled();
    expect(h.notify).not.toHaveBeenCalled();
  });
  it("does not mark somebody already in the CRM as unconfirmed", async () => {
    h.intake.mockResolvedValue({ stored: true, duplicate: true, leadId: "lead-1" });
    await ask();
    expect(lead().tags).not.toContain("email_unconfirmed");
  });
  it("says so when the email cannot be sent", async () => {
    h.send.mockResolvedValue({ error: { message: "down" } });
    expect((await ask()).status).toBe(502);
  });
  it("still emails the guide when the lead could not be saved", async () => {
    h.intake.mockResolvedValue({ stored: false, duplicate: false, leadId: null });
    expect((await ask()).status).toBe(200);
    expect(h.send.mock.calls[0][0].text).toContain(".pdf");
  });
});

describe("clicking the link", () => {
  beforeEach(() => useLead());
  const token = () => magnetToken("lead-1", MAGNET)!;

  it("sends them to the PDF and confirms the lead", async () => {
    const res = await click(token());
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toContain("ai-business-bot-playbook.pdf");
    expect(lead().tags).toEqual(expect.arrayContaining(["email_confirmed", `confirmed:${MAGNET}`]));
    expect(lead().tags).not.toContain("email_unconfirmed");
    expect(lead().email_consent).toBe(true);
    expect(h.join).toHaveBeenCalledTimes(1);
    expect(h.notify).toHaveBeenCalledTimes(1);
  });
  it("does it once, however often they click", async () => {
    await click(token());
    const again = await click(token());
    expect(again.status).toBe(303);
    expect(h.join).toHaveBeenCalledTimes(1);
    expect(tables.lead_events).toHaveLength(1);
  });
  it.each([{ unsubscribed_at: "2026-01-01" }, { do_not_contact: true }])("gives the PDF but never re-subscribes: %o", async (over) => {
    useLead(over);
    const res = await click(token());
    expect(res.headers.get("location")).toContain(".pdf");
    expect(h.join).not.toHaveBeenCalled();
    expect(lead().email_consent).toBe(false);
  });
  it("does not restore consent an older lead withdrew", async () => {
    useLead({ tags: [] });
    await click(token());
    expect(lead().email_consent).toBe(false);
    expect(h.join).not.toHaveBeenCalled();
  });
  it("never re-subscribes a suppressed address", async () => {
    tables.email_suppressions.push({ email: "pat@example.com", reason: "complaint" });
    await click(token());
    expect(h.join).not.toHaveBeenCalled();
    expect(lead().email_consent).toBe(false);
  });
  it("sends a bad link to the guides page and changes nothing", async () => {
    const res = await click("junk");
    expect(res.headers.get("location")).toMatch(/\/free$/);
    expect(lead().tags).toEqual(["email_unconfirmed"]);
  });
  it("does not confirm on a HEAD request", async () => {
    expect((await HEAD()).status).toBe(204);
    expect(lead().tags).toEqual(["email_unconfirmed"]);
  });
  it("still gives them the PDF if saving fails", async () => {
    h.join.mockRejectedValue(new Error("down"));
    expect((await click(token())).headers.get("location")).toContain(".pdf");
  });
});

describe("a guide email that hard bounces", () => {
  beforeEach(() => useLead());
  const tags = { kind: "lead_magnet", lead_id: "lead-1" };

  it("flags the lead and suppresses the address, once", async () => {
    expect(await flagBouncedLead(h.db as never, tags, "pat@example.com")).toBe(true);
    await flagBouncedLead(h.db as never, tags, "pat@example.com");
    expect(lead().tags).toContain("bad_email");
    expect(lead().email_consent).toBe(false);
    expect(tables.email_suppressions[0]).toMatchObject({ email: "pat@example.com", reason: "hard_bounce" });
    expect(tables.lead_events).toHaveLength(1);
  });
  it("reads tags sent as a list", async () => {
    expect(await flagBouncedLead(h.db as never, [{ name: "kind", value: "lead_magnet" }, { name: "lead_id", value: "lead-1" }], "pat@example.com")).toBe(true);
  });
  it("leaves other emails alone", async () => {
    expect(await flagBouncedLead(h.db as never, undefined, "pat@example.com")).toBe(false);
    expect(await flagBouncedLead(h.db as never, { kind: "invoice", lead_id: "lead-1" }, "pat@example.com")).toBe(false);
  });
  it("leaves the lead alone if its address has since been corrected", async () => {
    expect(await flagBouncedLead(h.db as never, tags, "old@example.com")).toBe(false);
    expect(lead().tags).not.toContain("bad_email");
  });
});
