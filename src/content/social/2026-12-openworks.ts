import type { SocialBatch } from "@/lib/social/batch";

/**
 * Three posts after John applied to OpenWorks, the small-business AI program
 * Jake Ottiger runs at OpenAI. His reply asked applicants to share what owners
 * wanted and what they tried together, and to tag him.
 *
 * John is an applicant, not a partner: nothing here may say or suggest he is
 * in the program or that OpenAI backs Tomorrow's Tech AI.
 *
 * These go out in the afternoon so they never land on top of the daily post.
 * Sources: o2 from docs/partners/romar-press.md (John approved naming ROMAR
 * Press on 2026-12-07); o3 from src/lib/campaign/vendor-pitch.ts.
 */

const p = (...paragraphs: string[]) => paragraphs.join("\n\n");

export const openworks2026: SocialBatch = {
  slug: "2026-12-openworks",
  name: "OpenWorks, December 2026",
  time: "16:30",
  posts: [
    {
      id: "o1",
      date: "2026-12-08",
      cardLine: "Owners don't ask for AI. They ask why their leads sit in three inboxes.",
      text: p(
        "I applied to OpenWorks, the program Jake Ottiger (@openworksjake) started at OpenAI to get hands-on AI help into small businesses. The reply came back this week: under review, more than 60,000 applications.",
        "I'm not waiting on a cohort to keep doing the work.",
        "From a small shop in central Texas, here is what that work actually looks like. Owners almost never come to me asking for AI. They come in because leads are sitting in three inboxes, invoices go out late, and nobody can say what happened last week without digging. AI earns its spot after the mess is in one place, not before.",
        "Jake asked applicants to share what owners wanted and what we tried together. I'll do that here over the next couple of weeks, including the parts that didn't work."
      ),
    },
    {
      id: "o2",
      date: "2026-12-11",
      cardLine: "Nobody should copy an order from one system into another by hand.",
      text: p(
        "For Jake Ottiger (@openworksjake), who asked what owners actually want:",
        "ROMAR Press, a small publisher I work with, wanted to sell marketing packages to her authors without turning into a software company.",
        "What we built together: her site takes the order and the payment. The work shows up on our project board on its own within 15 minutes. The money splits at the moment of sale, so nobody chases anybody for a revenue share at the end of the month.",
        "What I'd tell any owner: the hard part wasn't the clever part. It was making sure nobody ever copies an order from one system into another by hand. That is where small businesses lose hours and money, and it is usually the first thing worth fixing."
      ),
    },
    {
      id: "o3",
      date: "2026-12-15",
      cardLine: "Not every problem needs a model. Some need four plain rules.",
      text: p(
        "A lesson I'd bring to any OpenWorks town hall: not every problem needs a model.",
        "My contact form was sending friendly automatic follow-ups to people trying to sell me backlinks and lead lists. Annoying, and it made us look careless.",
        "The fix wasn't AI. It was four plain rules that recognize a pitch, like \"we can help your business\" or \"only pay for booked meetings\". When one matches, the automatic follow-ups hold. The message still reaches me, so a real customer is never lost to a bad guess.",
        "Cheap, predictable, easy to check. Save AI for the work that actually needs judgment.",
        "@openworksjake"
      ),
    },
  ],
};
