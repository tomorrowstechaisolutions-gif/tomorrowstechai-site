/* Google reviews, copied word for word from the Google Business Profile (2026-12-15).
   Update by hand when new reviews come in; keep the text exact. Marilyn's card notes the partnership (FTC: material connection).
   No review JSON-LD on purpose: Google ignores self-hosted reviews of your own business for stars. */
const PROFILE = "https://www.google.com/maps/place/Tomorrows+Tech+AI/data=!4m2!3m1!1s0x8645415b4c2b63bf:0x357db97c1f752982";

const REVIEWS = [
  {
    name: "Justin Grimm",
    role: "Temple Outdoor Living · website client",
    text: "I'm absolutely blown away with the experience I've had building this website with Tomorrows Tech AI. They communicate so well and explained everything to me about how to run the website. I'm not a tech person at all and John has done great job through the whole process. The website is so well done and easy to navigate. The amount of features and tools I can use, on the website to help my business run smoother is so helpful. I would recommend you use them to build a great website!",
  },
  {
    name: "Marilyn Robitaille",
    role: "Owner, Romar Press · client, now a partner of ours",
    text: "The best in every way as far as creativity, professionalism, and know-how. I’m very happy with everything AI Tech has done to streamline the complexities of my publishing business. You will not be disappointed with their services and responsiveness to what you envision for your company. Take the leap!",
  },
  {
    name: "M Griggs",
    role: "Mintline Wellness · website client",
    text: "Super professional, really knows his stuff. You won’t find somebody better to help your business. Highly recommend!",
  },
];

function Stars({ size = 18 }: { size?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden fill="#FBBC04"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.2 1.3-6.6L2.5 9.4l6.6-.8z" /></svg>
      ))}
    </span>
  );
}

export function GoogleReviews({ title = "What clients say" }: { title?: string }) {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight">{title}</h2>
        <a href={PROFILE} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-4 py-3 transition-colors hover:border-[color:var(--color-cyan)]">
          <svg width="26" height="26" viewBox="0 0 48 48" aria-hidden><path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8a10 10 0 0 1-4.4 6.6v5.5h7.1c4.1-3.8 6.6-9.4 6.6-16.1z" /><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.4l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.8-12.2-9H4.5v5.7A22 22 0 0 0 24 46z" /><path fill="#FBBC04" d="M11.8 28.2a13 13 0 0 1 0-8.4v-5.7H4.5a22 22 0 0 0 0 19.8z" /><path fill="#EA4335" d="M24 10.8c3.2 0 6.1 1.1 8.3 3.3l6.3-6.3A22 22 0 0 0 4.5 14.1l7.3 5.7c1.7-5.2 6.5-9 12.2-9z" /></svg>
          <span><span className="flex items-center gap-2 font-semibold">5.0 <Stars size={15} /></span><span className="text-sm text-[color:var(--color-text-secondary)]">{REVIEWS.length} reviews on Google · read them</span></span>
        </a>
      </div>
      <div className="grid md:grid-cols-3 gap-5 mt-8">
        {REVIEWS.map((r) => (
          <figure key={r.name} className="card flex flex-col">
            <Stars />
            <blockquote className="mt-4 flex-1 text-[15.5px] leading-relaxed text-[color:var(--color-text)]">“{r.text}”</blockquote>
            <figcaption className="mt-5 border-t border-[color:var(--color-border)] pt-4">
              <div className="font-medium">{r.name}</div>
              <div className="text-sm text-[color:var(--color-text-secondary)]">{r.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
