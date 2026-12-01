"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import { SPAM_TRAP_FIELD } from "@/lib/spam-trap";

type Status = "idle" | "submitting" | "success" | "error";

type Props = {
  /**
   * Which lead magnet to deliver. Must match an id in the API route's MAGNETS whitelist.
   * Defaults to "operations-audit" for backward compatibility.
   */
  magnet?: string;
  /** Button label override (default: "Send me the checklist →"). */
  buttonLabel?: string;
  /** Success-state body text override. */
  successMessage?: string;
};

export function LeadMagnetForm({
  magnet = "operations-audit",
  buttonLabel = "Send me the checklist →",
  successMessage,
}: Props = {}) {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const trapRef = useRef<HTMLInputElement>(null);
  // Set on mount, not during render: the clock is not a pure value.
  const startedAt = useRef<number>(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setError(null);

    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          firstName: firstName.trim(),
          magnet,
          // Spam traps: a field no human sees, and a form sent faster than a person can.
          [SPAM_TRAP_FIELD]: trapRef.current?.value ?? "",
          ...(startedAt.current ? { elapsed_ms: Date.now() - startedAt.current } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setError("Couldn't reach the server. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="card card-accent p-6" role="status">
        <div className="font-mono text-xs tracking-widest text-[color:var(--color-cyan)] uppercase mb-3">
          ●  Check your inbox
        </div>
        <h3 className="text-xl font-medium mb-3">
          One click left.
        </h3>
        <p className="text-sm text-[color:var(--color-text-secondary)] leading-relaxed mb-4">
          {successMessage ?? "Your download is on its way to your inbox. Open the email and click the link to get it."}
        </p>
        <p className="text-sm text-[color:var(--color-text-secondary)] leading-relaxed mb-5">
          Sent to <span className="text-[color:var(--color-text)] break-all">{email.trim()}</span>. Nothing after a
          couple of minutes? Check your spam folder.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-secondary text-sm">
          Wrong address? Fix it
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
      <div>
        {/* Honeypot: hidden from people, irresistible to bots. */}
        <div className="bl-hp" aria-hidden="true">
          <label>
            Leave this empty
            <input ref={trapRef} name={SPAM_TRAP_FIELD} type="text" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="true" defaultValue="" />
          </label>
        </div>
        <label className="block text-xs font-mono uppercase tracking-widest text-[color:var(--color-text-muted)] mb-1.5">
          First name (optional)
        </label>
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="John"
          maxLength={100}
          disabled={status === "submitting"}
          className="w-full bg-[color:var(--color-bg)] border border-[color:var(--color-border)] rounded px-3 py-2 text-sm text-[color:var(--color-text)] focus:outline-none focus:border-[color:var(--color-cyan)] disabled:opacity-50"
        />
      </div>
      <div>
        <label className="block text-xs font-mono uppercase tracking-widest text-[color:var(--color-text-muted)] mb-1.5">
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@yourcompany.com"
          required
          maxLength={200}
          disabled={status === "submitting"}
          className="w-full bg-[color:var(--color-bg)] border border-[color:var(--color-border)] rounded px-3 py-2 text-sm text-[color:var(--color-text)] focus:outline-none focus:border-[color:var(--color-cyan)] disabled:opacity-50"
        />
      </div>
      <button
        type="submit"
        disabled={status === "submitting" || !email.trim()}
        className="btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "Sending..." : buttonLabel}
      </button>
      {error && (
        <div className="text-sm text-red-400 font-mono">{error}</div>
      )}
      <p className="text-xs text-[color:var(--color-text-muted)] leading-relaxed">
        We&apos;ll email you a link to the PDF. Clicking it also adds you to our
        field-notes list. No spam. Unsubscribe any time.
      </p>
    </form>
  );
}
