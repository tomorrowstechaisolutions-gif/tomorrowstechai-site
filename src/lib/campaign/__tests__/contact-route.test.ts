import { beforeEach, describe, expect, it, vi } from "vitest";

const intake = vi.hoisted(() => vi.fn());
vi.mock("server-only", () => ({}));
vi.mock("@/lib/campaign/intake", () => ({ intakeLead: intake }));
vi.mock("@/lib/lead-email/domain", () => ({ domainTakesMail: async () => true }));
vi.mock("@/lib/notifications/owner", () => ({ notifyOwner: async () => {} }));
vi.mock("@/lib/system-emails/store", () => ({ emailCopy: async () => ({}) }));
vi.mock("@/lib/rate-limit", () => ({ clientIp: () => "ip", rateLimitDurable: async () => ({ ok: true }) }));

import { POST } from "@/app/api/contact/route";

const send = (body: object) =>
  POST(new Request("http://localhost/api/contact", {
    method: "POST",
    body: JSON.stringify({ name: "Pat Doe", email: "pat@example.com", elapsed_ms: 9000, ...body }),
  }));

beforeEach(() => {
  vi.stubEnv("RESEND_API_KEY", "test");
  intake.mockReset().mockResolvedValue({ leadId: null });
});

const PITCH = "We can help you identify businesses using Smartsheet.";

describe("contact form", () => {
  it("holds follow-ups on a sales pitch", async () => {
    expect((await send({ message: PITCH })).status).toBe(200);
    expect(intake.mock.calls[0][0].hold_followups).toBeTruthy();
  });

  it("does not hold a customer's follow-ups", async () => {
    await send({ message: "Can you help us with crew scheduling?" });
    expect(intake.mock.calls[0][0].hold_followups).toBeUndefined();
  });

  it("never holds someone who picked a service", async () => {
    await send({ message: PITCH, offer: { name: "Website", slug: "website" } });
    expect(intake.mock.calls[0][0].hold_followups).toBeUndefined();
  });
});
