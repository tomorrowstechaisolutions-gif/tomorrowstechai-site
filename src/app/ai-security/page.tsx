import Link from "next/link";
import { DEFAULT_OG_IMAGE } from "@/lib/default-og-image";
import { businessProfile } from "@/lib/settings/profile-store";
import type { ProfileView } from "@/lib/settings/profile";

export const metadata = {
  title: { absolute: "AI Security Systems for Homes & Businesses | Temple, Belton, Killeen TX" },
  description:
    "Local AI security systems for Central Texas homes and businesses: cameras that understand what they see, warnings before the alarm, and footage that never leaves your property.",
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
      "Designed and installed in Central Texas. The AI runs on a computer at your property: no cloud, no per-camera subscription.",
    url: "https://www.tomorrowstechai.com/ai-security",
    type: "website",
  },
};

/* The alert feed in the hero: what the owner actually reads on their phone. */
const feed = [
  { t: "2:14 AM", tone: "danger", text: "Person at the back gate. Not anyone the system knows. Floodlight on, warning played from the camera." },
  { t: "2:15 AM", tone: "ok", text: "They left. No alarm needed." },
  { t: "10:42 AM", tone: "info", text: "Package left at the front door by the FedEx driver." },
  { t: "6:51 PM", tone: "amber", text: "Garage still open 5 minutes after the last car left." },
];

const different = [
  {
    title: "It understands, not just detects",
    body: "Ordinary cameras ping you for every shadow, cat and passing car. Ours looks at the picture and tells you what is actually happening, in a plain sentence: who, where, and whether it matters.",
  },
  {
    title: "Your footage stays at your property",
    body: "The AI runs on a computer at your home or business, not in someone else's cloud. Video, faces and plates never leave the building. No per-camera cloud plan.",
  },
  {
    title: "It warns before it alarms",
    body: "Someone in the yard at 2 AM gets the floodlight and a calm spoken warning from the camera itself. Still there a minute later? Then the alarm. Most people leave at the first warning.",
  },
  {
    title: "It suggests, you decide",
    body: "Disarming, unlocking, opening a garage: the system asks and you confirm with a tap. It never makes a high-stakes move on its own.",
  },
];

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
  { title: "Privacy built in", body: "Video stays on site, under your control. We set it up around what you need to protect, not to track your staff." },
];

const steps = [
  { tag: "01", title: "Walkthrough", body: "We walk the property with you, find the weak spots and the doors people really use, and design the camera, sensor and lighting plan." },
  { tag: "02", title: "Install", body: "A crew runs the cable and mounts the hardware. We set up the AI computer, the cameras, the alerts and the screens." },
  { tag: "03", title: "Tune", body: "For the first two weeks we tune it to your property: your pets, your cars, your schedule. Fewer false alerts every day." },
  { tag: "04", title: "Support", body: "You own the hardware. Optional monthly support keeps it updated, backed up and watched for problems." },
];

const faqs = [
  { q: "Do I need an internet subscription for the cameras?", a: "No cloud plan is required. The cameras record to a computer at your property and the AI runs there too. Internet is only used to reach your phone when you are away." },
  { q: "What happens if the internet goes down?", a: "Cameras keep recording and the AI keeps watching. Alerts to your phone resume when the connection is back; local speakers and screens keep working." },
  { q: "Can you use the cameras I already have?", a: "Often, yes. Many brands that support standard video streams work. We check your current setup on the walkthrough and tell you what to keep." },
  { q: "Is this a monitored alarm with a call center?", a: "No. The system alerts you and your family directly. If you want a professionally monitored alarm too, it can run alongside." },
  { q: "Does it recognize faces and plates?", a: "It can learn your family's faces and vehicles so it stops alerting on them. That data stays on your property, and you decide whether it is used at all." },
  { q: "Who's behind it?", a: "Tomorrow’s Tech AI in Belton, TX, run by John Hockinson. Every feature on this page runs in his own home first before it goes into anyone else's." },
];

const toneColor: Record<string, string> = {
  danger: "var(--color-danger)",
  ok: "var(--color-success)",
  info: "var(--color-cyan-soft)",
  amber: "var(--color-amber)",
};

const serviceJsonLd = (profile: ProfileView) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI Security Systems for Homes and Businesses",
  serviceType: "Design and setup of local AI camera and security systems",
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

export default async function AiSecurityPage() {
  const profile = await businessProfile();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(profile)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-14">
        <div className="md:grid md:grid-cols-[1fr_400px] md:items-center md:gap-12">
          <div>
            <div className="eyebrow mb-6">AI Security · Homes &amp; Businesses · Temple – Belton – Killeen</div>
            <h1 className="text-4xl md:text-5xl font-medium tracking-tight leading-[1.1]">
              Cameras that understand what they see, and keep it at home.
            </h1>
            <p className="text-xl text-[color:var(--color-text-secondary)] leading-relaxed mt-6">
              We design and set up security systems with their own AI, running on a computer at your
              property. It tells you what is happening in plain words, warns intruders before the alarm
              goes off, and ignores the cat.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="/contact" className="inline-block rounded-lg bg-[color:var(--color-cyan)] px-6 py-3 font-medium text-black transition-opacity hover:opacity-90">
                Book a free walkthrough
              </Link>
              <a href={profile.phoneHref} className="inline-block rounded-lg border border-[color:var(--color-border)] px-6 py-3 font-medium transition-colors hover:border-[color:var(--color-cyan)]">
                Call {profile.phone}
              </a>
            </div>
          </div>

          {/* What the owner reads on their phone */}
          <div className="relative mx-auto mt-12 w-full max-w-[400px] md:mt-0">
            <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-[color:var(--color-cyan)]/10 blur-2xl" />
            <div className="relative rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-5 shadow-2xl">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Tonight</span>
                <span className="rounded-full border border-[color:var(--color-success)]/40 px-2.5 py-0.5 text-xs text-[color:var(--color-success)]">Armed · Night</span>
              </div>
              <ol className="mt-4 space-y-3">
                {feed.map((f) => (
                  <li key={f.t} className="rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-bg)]/70 p-3" style={{ borderLeft: `3px solid ${toneColor[f.tone]}` }}>
                    <div className="text-xs text-[color:var(--color-text-muted)]">{f.t}</div>
                    <p className="mt-1 text-[15px] leading-snug">{f.text}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-xs text-[color:var(--color-text-muted)]">Example alerts, written by the system itself.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it's different */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-8">Not another app full of motion alerts</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {different.map((d) => (
            <div key={d.title} className="card">
              <h3 className="text-lg font-medium mb-2">{d.title}</h3>
              <p className="text-[color:var(--color-text-secondary)] leading-relaxed text-[15px]">{d.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Homes */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="card card-accent p-8">
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight">For your home</h2>
          <p className="text-[color:var(--color-text-secondary)] mt-3 max-w-2xl">
            Built around how your family actually lives: which door everyone uses, when the kids get home, where packages land.
          </p>
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6 mt-8">
            {home.map((h) => (
              <div key={h.title}>
                <h3 className="font-medium">{h.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[color:var(--color-text-secondary)]">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Businesses */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-2xl md:text-3xl font-medium tracking-tight">For your business</h2>
        <p className="text-[color:var(--color-text-secondary)] mt-3 max-w-2xl">
          Shops, offices, yards and job sites. Fewer break-ins, fewer “what happened last night?” mornings.
        </p>
        <div className="grid md:grid-cols-3 gap-5 mt-8">
          {business.map((b) => (
            <div key={b.title} className="card">
              <h3 className="text-lg font-medium mb-2">{b.title}</h3>
              <p className="text-[color:var(--color-text-secondary)] leading-relaxed text-[15px]">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process: a real sequence, so numbered */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-8">How we set it up</h2>
        <ol className="grid md:grid-cols-4 gap-5">
          {steps.map((s) => (
            <li key={s.tag} className="rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-5">
              <div className="text-sm font-medium text-[color:var(--color-cyan-soft)]">{s.tag}</div>
              <h3 className="mt-2 text-lg font-medium">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[color:var(--color-text-secondary)]">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Proof */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="card card-accent p-8 md:flex md:items-start md:gap-10">
          <h2 className="md:w-1/3 text-2xl font-medium tracking-tight mb-4 md:mb-0">Running in our own house first</h2>
          <div className="md:w-2/3 text-[color:var(--color-text-secondary)] leading-relaxed text-[15px] space-y-3">
            <p>
              Everything on this page runs every day in John Hockinson&apos;s home in Belton: 11 cameras, door and window
              sensors, wall tablets, the bedroom TV night screen, and a local AI that writes every alert.
            </p>
            <p>
              New features go into our own house before they go into yours, so you get what has already been lived with,
              not a demo.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-6">Questions</h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="card">
              <summary className="cursor-pointer text-lg font-medium">{f.q}</summary>
              <p className="mt-3 text-[color:var(--color-text-secondary)] leading-relaxed text-[15px]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing call */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="card card-accent p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight">See what your property needs</h2>
          <p className="text-[color:var(--color-text-secondary)] mt-3 max-w-2xl mx-auto">
            A free walkthrough in Temple, Belton, Killeen and nearby. You get a plan and a price, with no obligation.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <Link href="/contact" className="inline-block rounded-lg bg-[color:var(--color-cyan)] px-6 py-3 font-medium text-black transition-opacity hover:opacity-90">
              Book a free walkthrough
            </Link>
            <a href={profile.phoneHref} className="inline-block rounded-lg border border-[color:var(--color-border)] px-6 py-3 font-medium transition-colors hover:border-[color:var(--color-cyan)]">
              Call {profile.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
