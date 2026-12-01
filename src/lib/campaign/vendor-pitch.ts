/**
 * True when a contact message is somebody selling to us rather than a customer.
 *
 * Deliberately narrow: each pattern is an offer aimed at the reader ("we can
 * help you", "introduce them to you"), never a topic, because customers also
 * write about leads, SEO and booked calls. A miss costs one unwanted nudge; a
 * false catch only holds the automated nudges, the lead and owner email stay.
 */
const PITCH_PATTERNS = [
  /\b(?:we|i)(?:(?:'ll| can| could| will| would love to| would like to|'d love to|'d like to))? (?:help|connect) (?:you|your|(?:teams|companies|businesses|brands|agencies) like)\b/,
  /\bintroduce them to you\b/,
  /\b(?:you )?only pay for (?:the )?(?:leads|results|booked|meetings|appointments)\b/,
  /\bwe (?:offer|provide|sell)\b[^.?!]{0,60}\b(?:backlinks?|guest posts?|link building)\b/,
];

export function looksLikeVendorPitch(message: string): boolean {
  const text = message.toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, " ");
  return PITCH_PATTERNS.some((pattern) => pattern.test(text));
}
