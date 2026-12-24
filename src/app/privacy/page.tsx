import Link from "next/link";
import { DEFAULT_OG_IMAGE } from "@/lib/default-og-image";
import { businessProfile } from "@/lib/settings/profile-store";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Tomorrow’s Tech AI collects, uses, and protects your information. Plain-English privacy practices.",
  alternates: { canonical: "/privacy" },
  openGraph: { images: [DEFAULT_OG_IMAGE],
    title: "Privacy Policy · Tomorrow’s Tech AI",
    description:
      "How Tomorrow’s Tech AI collects, uses, and protects your information.",
    url: "https://www.tomorrowstechai.com/privacy",
    type: "website",
  },
};

export default async function PrivacyPage() {
  const profile = await businessProfile();
  return (
    <>
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-10">
        <div className="eyebrow mb-6">● Privacy Policy</div>
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] mb-6">
          Plain-English privacy.
        </h1>
        <p className="text-xl text-[color:var(--color-text-secondary)] leading-relaxed">
          Last updated: December 24, 2026. We keep this short, specific, and honest.
        </p>
      </section>

      <section className="max-w-3xl mx-auto px-6 pb-16">
        <div className="prose-blog">
          <h2>Who we are</h2>
          <p>
            Tomorrow’s Tech AI is a brand of Tomorrowstek LLC, a Texas-registered
            limited liability company. This Privacy Policy applies to{" "}
            <strong>tomorrowstechai.com</strong> and all related pages.
          </p>

          <h2>What information we collect</h2>
          <p>
            We only collect information you actively give us, plus standard
            information your browser sends automatically.
          </p>
          <ul>
            <li>
              <strong>Contact form data</strong> — your name, email address,
              and the message you send. We use this only to respond to your
              inquiry.
            </li>
            <li>
              <strong>Chat conversations</strong> — when you use our chat
              widget, your messages are sent to Anthropic (the company behind
              Claude) to generate replies. We do not store full conversations
              long-term on our own servers. Anthropic&apos;s data handling is
              governed by their{" "}
              <a
                href="https://www.anthropic.com/legal/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                privacy policy
              </a>
              .
            </li>
            <li>
              <strong>Newsletter sign-ups</strong> — if you subscribe, we store
              your email address so we can send you periodic field notes. You
              can unsubscribe at any time.
            </li>
            <li>
              <strong>Facebook and Instagram lead forms</strong> — if you fill
              in one of our lead forms on Facebook or Instagram, Meta passes us
              the answers you submitted (typically your name, email, phone and
              what you need help with). We store them with our other enquiries
              and use them only to follow up with you.
            </li>
            <li>
              <strong>Connected social accounts</strong> — when a client asks
              us to manage their social media, they may connect a Facebook Page,
              Instagram business account or LinkedIn profile through that
              platform&apos;s own sign-in. We store the account name and an
              encrypted access token, and use them only to publish posts the
              client has approved.
            </li>
            <li>
              <strong>Standard server logs</strong> — IP address, browser type,
              and pages visited. Used for security, rate limiting, and
              understanding how the site is used in aggregate.
            </li>
          </ul>

          <h2>What we don&apos;t do</h2>
          <ul>
            <li>We don&apos;t sell or rent your personal information to anyone, ever.</li>
            <li>
              We don&apos;t use your data to train AI models on your behalf.
            </li>
            <li>
              We don&apos;t set any advertising or analytics cookies until you
              accept them in the privacy banner. Decline and neither Google
              Analytics nor the Meta Pixel runs at all.
            </li>
            <li>
              We don&apos;t build advertising profiles about you beyond
              measuring whether our own ads worked.
            </li>
            <li>
              We don&apos;t send marketing emails to people who haven&apos;t
              opted in.
            </li>
          </ul>

          <h2>Third-party services we use</h2>
          <p>
            Running a modern site requires some help from specialized providers.
            Here&apos;s exactly who, and what they touch:
          </p>
          <ul>
            <li>
              <strong>Vercel</strong> — hosts the website and handles
              encrypted-in-transit (HTTPS) delivery. Vercel Web Analytics and
              Speed Insights count page views and measure page speed without
              cookies: they don&apos;t store anything on your device, don&apos;t
              build a profile of you, and don&apos;t follow you to other sites.
            </li>
            <li>
              <strong>Resend</strong> — delivers email from our contact form
              and newsletter to you and to us.
            </li>
            <li>
              <strong>Anthropic (Claude)</strong> — powers our chat widget.
              Messages you send to the chat are processed by their API to
              generate replies.
            </li>
            <li>
              <strong>YouTube</strong> — videos embedded on our homepage are
              served by YouTube via the privacy-friendly{" "}
              <code>youtube-nocookie.com</code> domain. No tracking cookies are
              set unless you press play.
            </li>
            <li>
              <strong>Meta (Facebook &amp; Instagram)</strong> — we run paid ads
              on Meta, and the Meta Pixel measures which of them lead to an
              enquiry. It only loads after you accept in the privacy banner. If
              you contact us from one of those ads, we also send Meta a
              hashed (irreversible) copy of your email and phone number so it can
              match the enquiry to the ad. Handled by Meta under{" "}
              <a
                href="https://www.facebook.com/privacy/policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                their privacy policy
              </a>
              .
            </li>
            <li>
              <strong>Supabase</strong> — stores the enquiries you send us so we
              can follow up. Hosted in the United States, access restricted to
              us.
            </li>
            <li>
              <strong>Google Analytics 4</strong> — measures aggregate site
              traffic so we know which pages are useful and where visitors
              come from. We do not enable Google&apos;s advertising or
              cross-site tracking features. Analytics data is processed by
              Google under{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                their privacy policy
              </a>
              .
            </li>
          </ul>

          <h2 id="youtube">YouTube data in Video Intelligence</h2>
          <p>
            Video Intelligence is operated by{" "}
            <strong>Tomorrows Tech AI LLC</strong>, a Texas limited liability
            company and a separate company from TomorrowsTek LLC. In this
            section, &quot;we&quot;, &quot;us&quot; and &quot;our&quot; mean
            Tomorrows Tech AI LLC. Video Intelligence is an internal tool we
            built to study the YouTube channels we own and run ourselves. It
            is still in development. It is not part of this public website and
            is not offered to clients or the public. It uses YouTube API
            Services.
            Anyone who connects a YouTube channel to it agrees to be bound by
            the{" "}
            <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">
              YouTube Terms of Service
            </a>
            , and Google&apos;s handling of that data is described in the{" "}
            <a href="http://www.google.com/policies/privacy" target="_blank" rel="noopener noreferrer">
              Google Privacy Policy
            </a>
            .
          </p>
          <ul>
            <li>
              <strong>What we access.</strong> Read-only access to the channel
              its owner chooses, through two view-only Google permissions: one
              to view the YouTube account and one to view its YouTube Analytics
              reports. We read the channel&apos;s name and ID, its list of
              videos (title, publish date, length, thumbnail, public view
              count, privacy status) and each video&apos;s analytics figures:
              views, engaged views, watch time, average view duration and
              percentage viewed, likes, comment counts, shares, subscribers
              gained and lost, traffic sources and audience retention. We
              cannot upload, edit or delete anything on YouTube. We do not read
              comment text, viewer identities or revenue, and we never see a
              Google password.
            </li>
            <li>
              <strong>How we use it.</strong> To show the channel&apos;s owner
              how their own videos performed. Figures are shown as YouTube
              reports them, with their source named. We do not sell this data,
              share it with other companies, use it for advertising, or send it
              to any AI model provider. We do not combine one owner&apos;s
              data with another&apos;s.
            </li>
            <li>
              <strong>How we store it.</strong> In our own database, readable
              only by our server. The access token Google gives us is encrypted
              before it is stored. While a channel stays connected, stored
              figures are refreshed from YouTube at least every 30 days.
            </li>
            <li>
              <strong>Disconnecting.</strong> The channel&apos;s owner can
              disconnect it in Video Intelligence at any time. We revoke our
              access with Google straight away and delete the stored YouTube
              data for that channel within 7 days.
            </li>
            <li>
              <strong>Revoking at Google.</strong> Access can also be removed
              on Google&apos;s{" "}
              <a href="https://security.google.com/settings/security/permissions" target="_blank" rel="noopener noreferrer">
                security settings page
              </a>
              . When we find access has been removed, we stop collecting and
              delete the stored YouTube data for that channel within 30 days.
            </li>
            <li>
              <strong>Removed videos.</strong> If a video is deleted or made
              private on YouTube, we delete what we stored about it within 30
              days of noticing.
            </li>
            <li>
              <strong>Asking us to delete it.</strong> Email{" "}
              <strong>{profile.email}</strong> and we delete the stored YouTube
              data within 7 days. Deleting what we store does not change or
              delete anything on YouTube itself. To delete something on
              YouTube, use YouTube.
            </li>
          </ul>
          <p>
            <strong>What we do not do today, and have asked YouTube about.</strong>{" "}
            We do not currently calculate our own scores, ratios, baselines or
            forecasts from YouTube data, and we store none. We are applying to
            YouTube for permission to do so for a channel&apos;s own owner, and
            to keep a channel&apos;s statistics for longer while it stays
            connected. None of that is switched on. If YouTube grants it, we
            will update this section before using it, and anything we calculate
            will be labelled as our own figure, not YouTube&apos;s.
          </p>
          <p>
            Checking a video file before it is posted is a separate feature.
            The original video file is processed on the owner&apos;s own
            computer and is not uploaded. Selected still frames, the transcript
            and measurements of the file may be sent to Anthropic, our AI
            provider, for a creative assessment. No YouTube API data is
            included in what is sent.
          </p>

          <h2 id="meta">Facebook and Instagram data in Video Intelligence</h2>
          <p>
            Video Intelligence is operated by{" "}
            <strong>Tomorrows Tech AI LLC</strong>, a Texas limited liability
            company and a separate company from TomorrowsTek LLC. In this
            section, &quot;we&quot;, &quot;us&quot; and &quot;our&quot; mean
            Tomorrows Tech AI LLC. Video Intelligence is an internal tool we
            built to study the Facebook Pages and Instagram professional
            accounts we own and run ourselves. It is not part of this public
            website and is not offered to clients or the public. It uses the
            Meta Graph API.
          </p>
          <ul>
            <li>
              <strong>What we access.</strong> Read-only access to the Pages
              and Instagram professional accounts their owner chooses. We read
              each account&apos;s name and ID, its list of Reels and videos
              (caption, publish date, length, thumbnail and link) and each
              one&apos;s performance figures as Meta reports them: views and
              plays, unique viewers and reach, watch time, 3-second and
              15-second views, audience retention, skip rate, reactions and
              likes, comment counts, shares, saves and reposts. For the account
              as a whole we read follower counts and changes, daily viewing and
              engagement totals, and Page-level earnings where Meta provides
              them. We do not read comment text, messages or the identities of
              viewers, and we never see a Facebook or Instagram password. Video
              Intelligence does not post, edit or delete anything on Facebook
              or Instagram.
            </li>
            <li>
              <strong>How we use it.</strong> To show the accounts&apos; owner
              how their own videos performed over time. Figures are shown as
              Meta reports them, under Meta&apos;s own names, with their source
              named. We do not sell this data, share it with other companies,
              use it for advertising, or send it to any AI model provider.
              Facebook and Instagram figures are kept separate from each other
              and from YouTube data.
            </li>
            <li>
              <strong>How we store it.</strong> In our own database, on a
              computer we control, readable only by our own software. The
              access credential Meta gives us is encrypted before it is stored.
              Figures are collected once a day while an account stays
              connected.
            </li>
            <li>
              <strong>How long we keep it.</strong> For as long as the account
              stays connected and the history is useful for understanding its
              performance. We delete it when it is no longer needed, when the
              account is removed, or when Meta or the account&apos;s owner
              asks.
            </li>
            <li>
              <strong>Removing an account.</strong> The accounts&apos; owner
              can remove an account from Video Intelligence at any time.
              Removing it deletes the stored credential and every figure
              collected for that account straight away.
            </li>
            <li>
              <strong>Revoking at Meta.</strong> Access can also be removed in
              Facebook&apos;s settings, under Business Integrations. Once our
              software sees that access has ended, collection for those
              accounts stops, and the stored credential and every figure
              collected for them are deleted automatically 7 days later, unless
              access is restored first.
            </li>
            <li>
              <strong>Asking us to delete.</strong> Email the address in the
              Contact section below and we will delete the stored Facebook and
              Instagram data for the accounts named, and confirm when it is
              done.
            </li>
          </ul>

          <h2>How long we keep your data</h2>
          <p>
            Contact form submissions and newsletter subscriptions are kept as
            long as we&apos;re in active correspondence or you&apos;re
            subscribed. Email us to request deletion at any time.
          </p>

          <h2>Your rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Ask what information we hold about you</li>
            <li>Request correction or deletion of that information</li>
            <li>Unsubscribe from any communications we send you</li>
            <li>Opt out of having your information shared (we already don&apos;t share it, but the option exists)</li>
          </ul>
          <p>
            To exercise any of these rights, email us at{" "}
            <strong>{profile.email}</strong> or use the{" "}
            <Link href="/contact">contact form</Link>.
          </p>

          <h2 id="data-deletion">Deleting your data</h2>
          <p>You can have everything we hold about you deleted at any time:</p>
          <ol>
            <li>
              Email <strong>{profile.email}</strong> with the
              subject &quot;Delete my data&quot;, from the email address you used
              with us (or tell us the name, email or phone on your enquiry).
            </li>
            <li>
              We delete your enquiry, lead form answers, newsletter subscription
              and any connected social account details within 30 days, and reply
              to confirm when it&apos;s done.
            </li>
          </ol>
          <p>
            If you connected a Facebook, Instagram or LinkedIn account, you can
            also remove our access yourself at any time: on Facebook go to
            Settings &amp; privacy → Settings → Business integrations; on
            LinkedIn go to Settings → Data privacy → Permitted services. Removing
            access stops all publishing immediately.
          </p>

          <h2>Children</h2>
          <p>
            This site is intended for businesses and adults. We do not
            knowingly collect data from anyone under 16.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this policy as the site evolves. Material changes
            will be reflected here with an updated &quot;Last updated&quot;
            date.
          </p>

          <h2>Contact us</h2>
          <p>
            Questions about this policy? Email{" "}
            <strong>{profile.email}</strong> or reach out
            via our <Link href="/contact">contact page</Link>.
          </p>

          <hr />

          <p>
            <em>
              This policy is provided in plain English to help you understand
              how we handle data. It is not legal advice. If you have specific
              legal questions about your situation, consult an attorney.
            </em>
          </p>
        </div>
      </section>
    </>
  );
}
