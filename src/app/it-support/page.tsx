import Link from "next/link";
import { DEFAULT_OG_IMAGE } from "@/lib/default-og-image";
import { businessProfile } from "@/lib/settings/profile-store";
import type { ProfileView } from "@/lib/settings/profile";
import { GridGlow } from "@/components/ai-security/Visuals";
import { GoogleReviews } from "@/components/GoogleReviews";
import { FixGrid, RealVsScam, SupportSession, TwoWays } from "@/components/it-support/Visuals";

export const metadata = {
  title: { absolute: "Computer Repair & IT Support | Remote and On-Site | Temple, Belton, Killeen TX" },
  description:
    "Fast computer repair and IT support from Belton, TX: remote help the same day anywhere, and on-site service in Temple, Belton, Killeen and Harker Heights. Slow PCs, viruses, Wi-Fi, printers, email, new computer setup.",
  keywords: [
    "computer repair Temple TX",
    "computer repair Belton TX",
    "PC repair Killeen",
    "IT support Harker Heights",
    "remote computer help",
    "remote IT support",
    "virus removal Temple TX",
    "Wi-Fi setup Belton",
    "small business IT support Central Texas",
    "new computer setup",
  ],
  alternates: { canonical: "/it-support" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Computer Repair & IT Support — Remote Today, On-Site in Central Texas",
    description: "Most problems fixed remotely the same day. On-site help in Temple, Belton and Killeen.",
    url: "https://www.tomorrowstechai.com/it-support",
    type: "website",
  },
};

// Icon paths are 24x24 line drawings.
const FIXES = [
  { where: "remote" as const, title: "Slow computer", body: "Startup clutter, full disks, old updates and junk programs cleaned out. It feels new again.", icon: "M12 13 16 9M3 13a9 9 0 0 1 18 0M6 19h12" },
  { where: "remote" as const, title: "Viruses and pop-ups", body: "Malware, browser hijackers and fake “PC cleaners” removed, then protection set up properly.", icon: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4" },
  { where: "remote" as const, title: "Scam cleanup", body: "Someone called claiming to be Microsoft or your bank? We check what they touched, remove their access and lock things down.", icon: "M12 9v4M12 17h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" },
  { where: "both" as const, title: "Wi-Fi that actually works", body: "Dead spots, drops and slow speeds fixed: router settings, mesh systems, access points and cabling.", icon: "M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01" },
  { where: "remote" as const, title: "Email, Microsoft 365 and Google", body: "Outlook and Gmail problems, new accounts, shared calendars, passwords reset the safe way.", icon: "M4 5h16v14H4zM4 6l8 7 8-7" },
  { where: "both" as const, title: "Printers and scanners", body: "The printer that won't print, scan-to-email, and getting every computer in the house to see it.", icon: "M7 9V3h10v6M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v7H7z" },
  { where: "both" as const, title: "New computer setup", body: "Your files, photos, passwords and programs moved over from the old one. Ready to use the same day.", icon: "M3 5h18v11H3zM8 21h8M12 16v5" },
  { where: "both" as const, title: "Backups and lost files", body: "Automatic backups set up before you need them, and help getting files back when something already went wrong.", icon: "M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" },
  { where: "local" as const, title: "Small office networks", body: "Network, Wi-Fi, shared drives and printers for small offices and shops, set up so they keep working.", icon: "M12 3v6M5 21v-4h14v4M12 9v8M8 3h8v6H8z" },
  { where: "local" as const, title: "Custom PCs and upgrades", body: "Gaming and workstation builds, memory and drive upgrades, and honest advice on repair vs replace.", icon: "M6 2h12v20H6zM10 6h4M12 17h.01" },
  { where: "both" as const, title: "Smart home help", body: "Smart lights, speakers, thermostats and TVs that won't connect, set up to work together.", icon: "M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6" },
  { where: "remote" as const, title: "Software and updates", body: "Windows updates that fail, programs that crash, and setting up the software you need for work or school.", icon: "M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" },
];

const PRICES = [
  { name: "Remote help", price: "$79", unit: "per hour", note: "Billed per 30 minutes, $40 minimum. Most fixes take under an hour.", tag: "Most common" },
  { name: "Slow computer tune-up", price: "$99", unit: "flat", note: "Remote. Startup clutter, junk, updates and disk cleanup.", tag: "Flat price" },
  { name: "Virus, pop-up & scam cleanup", price: "$119", unit: "flat", note: "Remote. Remove it, check what was touched, lock it down.", tag: "Flat price" },
  { name: "On-site visit", price: "$99", unit: "first hour", note: "Then $79 per hour. Temple, Belton, Killeen, Harker Heights, Salado.", tag: "" },
  { name: "New computer setup", price: "$149", unit: "flat", note: "Set up and everything moved over from your old one.", tag: "Flat price" },
  { name: "Wi-Fi & home network fix-up", price: "from $149", unit: "", note: "Plus any equipment at cost. You hear the total before we start.", tag: "" },
  { name: "Small business support", price: "$99", unit: "per hour", note: "Networks, email, backups, new staff computers.", tag: "" },
];

const WHO = [
  { title: "Homes and families", body: "The computer, the Wi-Fi, the printer, the kids' laptops and the smart TV. One person to call for all of it." },
  { title: "Home offices", body: "When the computer is how you earn a living, it gets fixed today, remotely, without losing a day of work." },
  { title: "Small businesses", body: "Shops and offices without an IT department: networks, email, backups, new staff computers and a number to call." },
  { title: "Parents and grandparents", body: "Patient help, plain words, and someone who checks that no scammer ever got in." },
];

const faqs = [
  { q: "How does remote support work?", a: "You call or send a message. We send you a link, you click Allow, and we see your screen while you watch. You can end the session at any time. Most problems are fixed in under an hour." },
  { q: "Is remote access safe?", a: "Yes, when you start it. We never call you out of the blue, never ask for your passwords or bank details, and you see everything we do. If anyone else calls offering “support”, hang up and call us." },
  { q: "What if it can't be fixed remotely?", a: "Then we come to you in Temple, Belton, Killeen and nearby, or you can drop it off. You hear the price before anything is done." },
  { q: "What does it cost?", a: "Remote help is $79 per hour, billed per 30 minutes. Common jobs have flat prices: tune-up $99, virus and scam cleanup $119, new computer setup $149. On-site visits are $99 for the first hour, then $79 per hour. You hear the price before we start, so there are no surprise bills." },
  { q: "Do you work on Macs?", a: "Windows PCs are our main work. Ask about Macs, phones and tablets: many common problems can be handled too." },
  { q: "Who will help me?", a: "John Hockinson, here in Belton: 18 years in telecom and construction operations, including years keeping cellular sites and their alarms running, and the person who built a full AI security system for his own home." },
];

const serviceJsonLd = (profile: ProfileView) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Computer Repair and IT Support",
  serviceType: "Remote and on-site computer repair, IT support, Wi-Fi and network setup",
  provider: {
    "@type": "ProfessionalService",
    name: "Tomorrow’s Tech AI",
    legalName: profile.legalName,
    telephone: profile.phoneIntl,
    email: profile.email,
    address: { "@type": "PostalAddress", addressLocality: profile.city, addressRegion: profile.region, addressCountry: "US" },
  },
  areaServed: ["Temple TX", "Belton TX", "Killeen TX", "Harker Heights TX", "Salado TX", "Copperas Cove TX", "United States (remote)"],
});
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const H2 = "text-3xl md:text-4xl font-medium tracking-tight";
const SUB = "text-[color:var(--color-text-secondary)] mt-3 max-w-2xl text-lg leading-relaxed";
const BTN = "inline-block rounded-lg bg-[color:var(--color-cyan)] px-6 py-3 font-medium text-black transition-opacity hover:opacity-90";
const BTN2 = "inline-block rounded-lg border border-[color:var(--color-border)] px-6 py-3 font-medium transition-colors hover:border-[color:var(--color-cyan)]";

export default async function ItSupportPage() {
  const profile = await businessProfile();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(profile)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="relative overflow-hidden">
        <GridGlow />
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-16 lg:grid lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-12">
          <div>
            <div className="eyebrow mb-6">Computer Repair &amp; IT Support · Remote Anywhere · On-Site in Central Texas</div>
            <h1 className="text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]">Your computer, fixed today.</h1>
            <p className="text-xl text-[color:var(--color-text-secondary)] leading-relaxed mt-6">
              Slow PC, pop-ups, Wi-Fi that drops, a printer that won&apos;t print. Most problems can be fixed remotely, often the same
              day while you watch. When it needs hands, we come to you in Temple, Belton and Killeen.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a href={profile.phoneHref} className={BTN}>Call {profile.phone}</a>
              <Link href="/contact" className={BTN2}>Send us the problem</Link>
            </div>
            <p className="mt-4 text-sm text-[color:var(--color-text-muted)]">You hear the price before we start.</p>
          </div>
          <div className="mt-12 lg:mt-0"><SupportSession /></div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className={H2}>Two ways to get help</h2>
        <p className={SUB}>Start remote. If it needs a screwdriver, a cable or a new router, we come out.</p>
        <div className="mt-10"><TwoWays /></div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className={H2}>What we fix</h2>
        <p className={SUB}>The everyday problems that eat your evening, handled by someone who does this all day.</p>
        <div className="mt-10"><FixGrid items={FIXES} /></div>
      </section>

      <section id="prices" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className={H2}>Simple prices</h2>
        <p className={SUB}>No mystery invoices. You hear the price before anything starts.</p>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          {PRICES.map((p) => (
            <li key={p.name} className={`relative rounded-2xl border p-6 ${p.tag === "Most common" ? "border-[color:var(--color-cyan)] bg-[color:var(--color-cyan)]/[0.07]" : "border-[color:var(--color-border)] bg-[color:var(--color-surface)]"}`}>
              {p.tag && <span className={`absolute right-4 top-4 rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.tag === "Flat price" ? "bg-[color:var(--color-success)]/15 text-[color:var(--color-success)]" : "bg-[color:var(--color-cyan)]/20 text-[color:var(--color-cyan-soft)]"}`}>{p.tag}</span>}
              <h3 className="pr-28 text-[17px] font-medium">{p.name}</h3>
              <div className="mt-4 flex items-baseline gap-2"><span className="text-4xl font-semibold tracking-tight">{p.price}</span>{p.unit && <span className="text-[color:var(--color-text-secondary)]">{p.unit}</span>}</div>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[color:var(--color-text-secondary)]">{p.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className={H2}>Know the difference</h2>
        <p className={SUB}>Tech-support scams are everywhere. Here is how a real session looks next to a fake one, so nobody in your family gets fooled.</p>
        <div className="mt-10"><RealVsScam /></div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className={H2}>Who we help</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {WHO.map((w) => (
            <div key={w.title} className="card">
              <h3 className="text-lg font-medium mb-2">{w.title}</h3>
              <p className="text-[color:var(--color-text-secondary)] leading-relaxed text-[15px]">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <GoogleReviews title="What people say about working with John" />
      </section>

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

      <section className="relative overflow-hidden">
        <GridGlow />
        <div className="relative max-w-4xl mx-auto px-6 pt-10 pb-28 text-center">
          <h2 className={H2}>Stuck right now?</h2>
          <p className="text-[color:var(--color-text-secondary)] mt-4 text-lg max-w-2xl mx-auto">Call or send the problem in a sentence. Remote help usually starts the same day.</p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <a href={profile.phoneHref} className={BTN}>Call {profile.phone}</a>
            <Link href="/contact" className={BTN2}>Send us the problem</Link>
          </div>
          <p className="mt-6 text-sm text-[color:var(--color-text-muted)]">Tomorrow&apos;s Tech AI · {profile.city}, {profile.region}</p>
        </div>
      </section>
    </>
  );
}
