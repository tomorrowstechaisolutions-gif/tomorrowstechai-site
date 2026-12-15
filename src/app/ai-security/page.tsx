import Link from "next/link";
import { DEFAULT_OG_IMAGE } from "@/lib/default-og-image";
import { businessProfile } from "@/lib/settings/profile-store";
import type { ProfileView } from "@/lib/settings/profile";
import { GridGlow, Hud, NightScene, NoiseVsSignal, RealFrames, SearchDemo, StaysHome, WarnLadder } from "@/components/ai-security/Visuals";

export const metadata = {
  title: { absolute: "AI Security Systems for Homes & Businesses | Temple, Belton, Killeen TX" },
  description:
    "How local AI security systems work for Central Texas homes and businesses: cameras that understand what they see, warnings before the alarm, and footage that never leaves your property. Join the early list.",
  keywords: [
    "AI security system Temple TX",
    "AI camera system Belton",
    "smart home security Killeen",
    "local AI security cameras",
    "business security cameras Central Texas",
    "Home Assistant installer Texas",
    "no cloud security cameras",
  ],
  alternates: { canonical: "/ai-security" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "AI Security Systems — Cameras That Understand What They See",
    description:
      "The AI runs on a computer at your property: no cloud, no per-camera subscription. Coming to Central Texas; join the early list.",
    url: "https://www.tomorrowstechai.com/ai-security",
    type: "website",
  },
};

const home = [
  { title: "Camera wall with AI summaries", body: "Every camera live on your phone, TV or wall tablet, with a one-line summary of each event instead of a pile of motion clips." },
  { title: "Night mode that only wakes you for people", body: "Animals, headlights and swaying trees are ignored at night. A real person trying a door gets a quiet voice alert on the bedroom speaker." },
  { title: "Packages and deliveries", body: "Know when a package arrives, when it is brought inside, and when someone else picks it up." },
  { title: "Cars and visitors", body: "Recognizes your family's vehicles and regular visitors, and tells you when an unknown car pulls in at night." },
  { title: "Garage, doors and locks", body: "“Garage left open after you left.” “Front door still unlocked at 10 PM.” A goodnight check lists anything open before you arm." },
  { title: "Search your footage in words", body: "Type “man in a red shirt by the truck” or “dog in the front yard” and get the clips, from any camera, in seconds." },
  { title: "Wall keypads and the bedroom TV", body: "Tablets by each door replace old alarm keypads and show that door's camera. At night the TV becomes a calm security screen." },
  { title: "It watches itself", body: "If a camera goes dark, the recorder fills up or the internet drops, you hear about it, instead of finding out when you need a clip." },
];

const business = [
  { title: "After-hours warnings", body: "Lights and a spoken warning for anyone on the lot after closing, before anything gets broken. Loitering at the back door is flagged; customers walking past are not." },
  { title: "Open and close checks", body: "Doors left unlocked, lights left on, the bay door still up at 7 PM: one message to the owner, not a dozen." },
  { title: "Deliveries and vehicles", body: "A log of who pulled in, when, and for how long, with the clip one tap away." },
  { title: "Find the moment fast", body: "Search weeks of footage by description when a customer, insurer or officer asks what happened." },
  { title: "Equipment and energy", body: "The same system can watch cooler temperatures, power use per circuit and equipment that runs when it shouldn't." },
  { title: "Privacy built in", body: "Video stays on site, under your control. It is set up around what you need to protect, not to track your staff." },
];

const faqs = [
  { q: "Do I need an internet subscription for the cameras?", a: "No cloud plan is required. The cameras record to a computer at your property and the AI runs there too. Internet is only used to reach your phone when you are away." },
  { q: "What happens if the internet goes down?", a: "Cameras keep recording and the AI keeps watching. Alerts to your phone resume when the connection is back; local speakers and screens keep working." },
  { q: "Will it work with cameras I already have?", a: "Often, yes. Many brands that support standard video streams work, so existing cameras can usually stay." },
  { q: "Is this a monitored alarm with a call center?", a: "No. The system alerts you and your family directly. If you want a professionally monitored alarm too, it can run alongside." },
  { q: "Does it recognize faces and plates?", a: "It can learn your family's faces and vehicles so it stops alerting on them. That data stays on your property, and you decide whether it is used at all." },
  { q: "When can I get one?", a: "We are completing our Texas Department of Public Safety licensing before we take on installs. Join the early list and you will be among the first walkthroughs when we open." },
  { q: "Who's behind it?", a: "Tomorrow’s Tech AI in Belton, TX, run by John Hockinson. Every feature on this page runs in his own home first before it goes into anyone else's." },
];

const serviceJsonLd = (profile: ProfileView) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI Security Systems for Homes and Businesses",
  serviceType: "Local AI camera and security systems (early list)",
  provider: {
    "@type": "ProfessionalService",
    name: "Tomorrow’s Tech AI",
    legalName: profile.legalName,
    telephone: profile.phoneIntl,
    email: profile.email,
    address: { "@type": "PostalAddress", addressLocality: profile.city, addressRegion: profile.region, addressCountry: "US" },
  },
  areaServed: ["Temple TX", "Belton TX", "Killeen TX", "Harker Heights TX", "Salado TX", "Central Texas"],
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const FRAMES = [
  { src: "/ai-security/real-dog.jpg", tag: "Dog · known pet", caption: "Our German Shepherd on the patio, 1:58 PM. Family pets are known and never set off an alert." },
  { src: "/ai-security/real-dog-called-cat.jpg", tag: "Quick detector: “cat”", caption: "The camera's quick detector called the same dog a “cat”. That's why a second AI looks at the picture before anyone gets a message." },
  { src: "/ai-security/real-empty-chair.jpg", tag: "Night vision · 10:55 PM", caption: "At night the quick detector saw a “cat” in an empty chair. Nothing that mattered, so nobody was woken up." },
];

const H2 = "text-3xl md:text-4xl font-medium tracking-tight";
const SUB = "text-[color:var(--color-text-secondary)] mt-3 max-w-2xl text-lg leading-relaxed";

export default async function AiSecurityPage() {
  const profile = await businessProfile();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(profile)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero: the story plays itself */}
      <section className="relative overflow-hidden">
        <GridGlow />
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-16">
          <div className="max-w-3xl">
            <div className="eyebrow mb-6">AI Security · Homes &amp; Businesses · Central Texas</div>
            <h1 className="text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]">
              Security that sees, thinks, and warns before anything happens.
            </h1>
            <p className="text-xl text-[color:var(--color-text-secondary)] leading-relaxed mt-6">
              A security system with its own AI, running on a computer at your property. It ignores the cat, warns the
              stranger, and tells you what happened in one plain sentence. We are getting ready to offer it in Central
              Texas.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="/contact" className="inline-block rounded-lg bg-[color:var(--color-cyan)] px-6 py-3 font-medium text-black transition-opacity hover:opacity-90">
                Join the early list
              </Link>
              <a href="#how" className="inline-block rounded-lg border border-[color:var(--color-border)] px-6 py-3 font-medium transition-colors hover:border-[color:var(--color-cyan)]">
                See how it works
              </a>
            </div>
          </div>
          <div className="mt-12"><NightScene /></div>
        </div>
      </section>

      {/* Noise vs signal */}
      <section id="how" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className={H2}>Thirty alerts, or the one that matters</h2>
        <p className={SUB}>Ordinary cameras ping you for every shadow. Ours looks at the picture, decides whether it matters, and only then speaks up.</p>
        <div className="mt-10"><NoiseVsSignal /></div>
      </section>

      {/* Real frames */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className={H2}>Straight from our own cameras</h2>
        <p className={SUB}>Real frames from the system running at our house in Belton. Two layers of AI: a quick detector that never blinks, and a second look that decides what is real.</p>
        <div className="mt-10"><RealFrames frames={FRAMES} /></div>
      </section>

      {/* Warn before alarm */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className={H2}>It warns first. The alarm is the last step.</h2>
        <p className={SUB}>Most people walk away at the first light and the first word. Only someone who stays hears the siren.</p>
        <div className="mt-12"><WarnLadder /></div>
      </section>

      {/* Stays at home */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="md:grid md:grid-cols-[1fr_1.4fr] md:items-center md:gap-12">
          <div>
            <h2 className={H2}>Your video never leaves the building</h2>
            <p className={SUB}>The AI runs on a computer at your property. Video, faces and plates stay there. No cloud plan, no per-camera fee, nothing for a hacked cloud account to leak.</p>
          </div>
          <div className="mt-10 md:mt-0"><Hud title="Data path · on site only"><StaysHome /></Hud></div>
        </div>
      </section>

      {/* Search */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="md:grid md:grid-cols-[1.4fr_1fr] md:items-center md:gap-12">
          <div className="order-2 md:order-1"><Hud title="Footage search · all cameras"><SearchDemo /></Hud></div>
          <div className="order-1 md:order-2 mb-10 md:mb-0">
            <h2 className={H2}>Find any moment by describing it</h2>
            <p className={SUB}>Type what you remember. The AI has already looked at every clip, so the answer comes back in seconds, from every camera.</p>
          </div>
        </div>
      </section>

      {/* Homes + businesses */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card card-accent p-8">
            <h2 className="text-2xl md:text-3xl font-medium tracking-tight">For your home</h2>
            <ul className="mt-6 space-y-5">{home.map((h) => <li key={h.title}><h3 className="font-medium">{h.title}</h3><p className="mt-1 text-[15px] leading-relaxed text-[color:var(--color-text-secondary)]">{h.body}</p></li>)}</ul>
          </div>
          <div className="card p-8">
            <h2 className="text-2xl md:text-3xl font-medium tracking-tight">For your business</h2>
            <ul className="mt-6 space-y-5">{business.map((b) => <li key={b.title}><h3 className="font-medium">{b.title}</h3><p className="mt-1 text-[15px] leading-relaxed text-[color:var(--color-text-secondary)]">{b.body}</p></li>)}</ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className={`${H2} mb-6`}>Questions</h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="card">
              <summary className="cursor-pointer text-lg font-medium">{f.q}</summary>
              <p className="mt-3 text-[color:var(--color-text-secondary)] leading-relaxed text-[15px]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="relative overflow-hidden">
        <GridGlow />
        <div className="relative max-w-4xl mx-auto px-6 pt-10 pb-28 text-center">
          <h2 className={H2}>Be first in line</h2>
          <p className="text-[color:var(--color-text-secondary)] mt-4 text-lg max-w-2xl mx-auto">
            Temple, Belton, Killeen and nearby. Join the early list and we will reach out as soon as walkthroughs open.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link href="/contact" className="inline-block rounded-lg bg-[color:var(--color-cyan)] px-7 py-3.5 font-medium text-black transition-opacity hover:opacity-90">
              Join the early list
            </Link>
          </div>
          <p className="mt-6 text-sm text-[color:var(--color-text-muted)]">Built and running in our own home first. {profile.city}, {profile.region}.</p>
        </div>
      </section>
    </>
  );
}
