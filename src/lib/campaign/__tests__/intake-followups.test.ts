import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ db: null as unknown }));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase/admin", () => ({ supabaseAdmin: () => state.db, supabaseConfigured: () => true }));
vi.mock("@/lib/settings/store", () => ({
  businessDefaults: async () => ({ followupFirstHours: 24, followupSecondHours: 72 }),
}));

import { intakeLead } from "../intake";

type Row = Record<string, unknown>;
let saved: { leads: Row[]; events: Row[]; followups: Row[] };

beforeEach(() => {
  saved = { leads: [], events: [], followups: [] };
  const none = { ilike: () => none, eq: () => none, order: () => none, limit: async () => ({ data: [] }) };
  state.db = {
    from: (table: string) => ({
      select: () => none,
      insert: (row: Row) => {
        (table === "leads" ? saved.leads : saved.events).push(row);
        return { select: () => ({ single: async () => ({ data: { id: "lead-1" }, error: null }) }), error: null };
      },
      upsert: async (rows: Row[]) => {
        saved.followups.push(...rows);
        return { error: null };
      },
    }),
  };
});

const person = { first_name: "Pat", last_name: "Doe", email: "pat@example.com", source: "contact-form" };
const steps = () => saved.followups.map((f) => [f.step, f.status]);

describe("follow-ups queued for a new lead", () => {
  it("queues the two nudges, and no confirmation step for a form that sends none", async () => {
    await intakeLead(person);
    expect(steps()).toEqual([["followup_24h", "pending"], ["followup_72h", "pending"]]);
  });

  it("queues the confirmation step when the form sends one", async () => {
    await intakeLead({ ...person, sends_confirmation: true });
    expect(steps()[0]).toEqual(["confirmation", "pending"]);
  });

  it("holds the nudges when a reason is given, keeps the lead, and says why on it", async () => {
    const result = await intakeLead({ ...person, hold_followups: "looks like a sales pitch" });
    expect(result.leadId).toBe("lead-1");
    expect(steps()).toEqual([["followup_24h", "cancelled"], ["followup_72h", "cancelled"]]);
    expect(saved.followups.every((f) => f.error === "held: looks like a sales pitch")).toBe(true);
    expect(saved.events.some((e) => String(e.body).includes("looks like a sales pitch"))).toBe(true);
  });
});
