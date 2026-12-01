import { describe, expect, it } from "vitest";
import { looksLikeVendorPitch } from "../vendor-pitch";

describe("looksLikeVendorPitch", () => {
  it.each([
    "We can help you identify businesses currently using Smartsheet and connect you with relevant companies. Happy to share a few sample records for your review.",
    "Hi, we find businesses that are looking for what Tomorrows Tech AI Solutions does and introduce them to you. There's no retainer, and you only pay for the leads you receive.",
    "We help teams like Tomorrow's Tech AI turn cold outreach into booked sales calls. Worth me sending over how we did it?",
    "I can help you\nrank higher on Google.",
    "We offer guest posts and high quality backlinks for your website.",
    "We’ll help you get more customers.",
  ])("catches a sales pitch: %s", (message) => {
    expect(looksLikeVendorPitch(message)).toBe(true);
  });

  it.each([
    "Can you help us get our crew schedules out of spreadsheets?",
    "We need help tracking leads and booking calls. What does a command center cost?",
    "We help families find home care and need a better intake system.",
    "I run a roofing company. Our website needs SEO and we want to show up on Google.",
    "We buy leads from Angi and lose track of them. Can you build something?",
    "We are a marketing agency and want a Smartsheet dashboard for our clients.",
    "Can you get us backlinks or guest posts as part of the website package?",
    "",
  ])("lets a customer through: %s", (message) => {
    expect(looksLikeVendorPitch(message)).toBe(false);
  });
});
