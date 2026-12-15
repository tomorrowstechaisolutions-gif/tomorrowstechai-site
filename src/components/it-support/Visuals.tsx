"use client";

import { useEffect, useState } from "react";
import s from "./it.module.css";

/* A remote support session that plays itself: scan, fix, done. */
const CHECKS = [
  { what: "Programs starting with Windows", before: "41", after: "9", fix: "Turned off 32 that slowed every start" },
  { what: "Disk space", before: "97% full", after: "61% full", fix: "Cleared 118 GB of temp files and old updates" },
  { what: "Malware scan", before: "2 found", after: "0", fix: "Removed a browser hijacker and a fake “PC cleaner”" },
  { what: "Wi-Fi drops", before: "14 today", after: "0", fix: "Moved the router off a crowded channel" },
  { what: "Backups", before: "Never", after: "Nightly", fix: "Photos and documents now copy every night" },
];
const STEP = 2.4, LOOP = 4 + CHECKS.length * STEP + 5;

export function SupportSession() {
  const [t, setT] = useState(LOOP - 3);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0; const start = performance.now();
    const tick = (n: number) => { setT(((n - start) / 1000) % LOOP); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, []);
  const started = t > 1.2, done = t > 4 + CHECKS.length * STEP;
  const mins = Math.min(38, Math.floor(Math.max(0, t - 1.2) / (LOOP - 6) * 38));
  return (
    <div className={s.session}>
      <div className={s.bar}>
        <span className={s.lights}><i /><i /><i /></span>
        <span>Remote support · {started ? <b className={s.live}>connected, with your OK</b> : "waiting for you to click Allow"}</span>
        <span className={s.timer}>{String(mins).padStart(2, "0")}:{String(Math.floor((t * 7) % 60)).padStart(2, "0")}</span>
      </div>
      <div className={s.body}>
        <p className={s.line}><span className={s.prompt}>›</span> {started ? "Session started. You can see everything we do, and end it any time." : "Customer says: “My computer is crazy slow and the Wi-Fi keeps dropping.”"}</p>
        <ul className={s.checks}>
          {CHECKS.map((c, i) => {
            const a = 4 + i * STEP, p = Math.max(0, Math.min(1, (t - a) / (STEP * 0.7))), fixed = t > a + STEP * 0.75, on = t > a;
            return (
              <li key={c.what} className={on ? s.on : ""}>
                <div className={s.row}><span>{c.what}</span><span className={fixed ? s.good : s.bad}>{fixed ? c.after : c.before}</span></div>
                <div className={s.track}><i style={{ width: `${p * 100}%` }} className={fixed ? s.trackGood : ""} /></div>
                {fixed && <p className={s.fix}>✓ {c.fix}</p>}
              </li>
            );
          })}
        </ul>
        <div className={`${s.done} ${done ? s.doneOn : ""}`}><b>Fixed in 38 minutes.</b> No drive, no drop-off, no “we&apos;ll call you in a week.”</div>
      </div>
    </div>
  );
}

/* Real session vs scam: side by side */
const REAL = ["You reach out to us first", "You click Allow, and you can see the whole session", "You can end it any time", "We never ask for your passwords or bank details", "You get a flat price before anything starts"];
const SCAM = ["A pop-up or a call says your PC is “infected”", "They rush you and won't let you hang up", "They ask you to open your bank to “check for hackers”", "They want gift cards or a wire", "They lock the screen until you pay"];
export function RealVsScam() {
  return (
    <div className={s.vs}>
      <div className={`${s.vsCol} ${s.vsReal}`}><h3>A real support session</h3><ul>{REAL.map((r) => <li key={r}><span aria-hidden>✓</span>{r}</li>)}</ul></div>
      <div className={`${s.vsCol} ${s.vsScam}`}><h3>A tech-support scam</h3><ul>{SCAM.map((r) => <li key={r}><span aria-hidden>✕</span>{r}</li>)}</ul></div>
    </div>
  );
}

/* What we fix: icon tiles */
type Fix = { icon: string; title: string; body: string; where: "remote" | "local" | "both" };
export function FixGrid({ items }: { items: Fix[] }) {
  return (
    <ul className={s.grid}>{items.map((f) => (
      <li key={f.title} className={s.tile}>
        <span className={s.icon}><svg viewBox="0 0 24 24" aria-hidden><path d={f.icon} /></svg></span>
        <h3>{f.title}</h3><p>{f.body}</p>
        <span className={`${s.where} ${s[f.where]}`}>{f.where === "both" ? "Remote or on-site" : f.where === "remote" ? "Usually remote" : "On-site"}</span>
      </li>
    ))}</ul>
  );
}

/* Remote vs local split with a map of the service area */
export function TwoWays() {
  return (
    <div className={s.ways}>
      <div className={s.way}>
        <svg viewBox="0 0 240 120" aria-hidden className={s.wayArt}>
          <rect x="20" y="20" width="90" height="60" rx="6" className={s.scr} /><rect x="56" y="80" width="18" height="12" className={s.scr} />
          <rect x="130" y="20" width="90" height="60" rx="6" className={s.scr} /><rect x="166" y="80" width="18" height="12" className={s.scr} />
          <path d="M110 50 H130" className={s.link} /><circle r="4" className={s.pulse}><animateMotion dur="1.4s" repeatCount="indefinite" path="M110 50 H130" /></circle>
          <text x="65" y="55" textAnchor="middle" className={s.artTxt}>You</text><text x="175" y="55" textAnchor="middle" className={s.artTxt}>Us</text>
        </svg>
        <h3>Remote, anywhere</h3>
        <p>Most problems are fixed over the internet the same day: slow computers, pop-ups and viruses, email, printers, updates, new software. You watch the whole thing.</p>
      </div>
      <div className={s.way}>
        <svg viewBox="0 0 240 120" aria-hidden className={s.wayArt}>
          <circle cx="120" cy="60" r="46" className={s.zone} /><circle cx="120" cy="60" r="4" className={s.pin} />
          <circle cx="92" cy="44" r="3" className={s.town} /><circle cx="150" cy="70" r="3" className={s.town} /><circle cx="104" cy="86" r="3" className={s.town} />
          <text x="120" y="52" textAnchor="middle" className={s.artTxt}>Belton</text><text x="92" y="36" textAnchor="middle" className={s.artSm}>Temple</text><text x="160" y="84" textAnchor="middle" className={s.artSm}>Killeen</text>
        </svg>
        <h3>At your door, Central Texas</h3>
        <p>Temple, Belton, Killeen, Harker Heights, Salado and nearby: Wi-Fi that reaches every room, office networks, new computer setup, hardware that has to be touched.</p>
      </div>
    </div>
  );
}
