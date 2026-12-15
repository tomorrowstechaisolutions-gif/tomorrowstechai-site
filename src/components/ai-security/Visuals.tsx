"use client";

import { useEffect, useRef, useState } from "react";
import s from "./visuals.module.css";

/* ---------- shared clock ---------- */
function useLoop(seconds: number, still: number) {
  const [t, setT] = useState(still);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const tick = (n: number) => { setT(((n - start) / 1000) % seconds); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seconds]);
  return t;
}
const k = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const ease = (x: number) => x * x * (3 - 2 * x);
const between = (t: number, a: number, b: number) => t >= a && t < b;

const STARS = Array.from({ length: 46 }, (_, i) => ({ x: (i * 173) % 800, y: (i * 97) % 190, r: i % 5 === 0 ? 1.4 : 0.8, o: 0.25 + ((i * 37) % 60) / 100 }));

/* ---------- 1. the night scene ---------- */
const STEPS = [
  { at: 0.4, label: "Cat on the deck: ignored" },
  { at: 4.2, label: "Person at the gate" },
  { at: 5.0, label: "Floodlight + spoken warning" },
  { at: 5.8, label: "Your phone gets one clear alert" },
  { at: 11.4, label: "They left. No alarm needed." },
];

export function NightScene() {
  const t = useLoop(16, 6.4);
  // person: walks in 2→5 s, waits, turns and leaves 8.6→11.4 s
  const px = t < 8.6 ? -40 + 270 * ease(k(t, 2, 5)) : 230 - 290 * ease(k(t, 8.6, 11.4));
  const personOn = between(t, 2, 11.4), facingAway = t >= 8.6;
  const catX = 560 - 330 * k(t, 0.3, 3.8), catOn = between(t, 0.3, 3.8);
  const seen = between(t, 4.2, 11.2), flood = t >= 5 && t < 12.5 ? Math.min(1, (t - 5) * 3, (12.5 - t) * 2) : 0;
  const bubble = between(t, 5.3, 8.6), step = STEPS.reduce((n, st, i) => (t >= st.at ? i : n), -1);
  const phone = t >= 11.4 && t < 15.6 ? "left" : t >= 5.8 && t < 11.4 ? "alert" : "quiet";
  const walk = personOn && !between(t, 5, 8.6) ? Math.sin(t * 12) * 4 : 0;
  return (
    <div className={`${s.scene} ${s.hud}`}>
      <div className={s.hudBar}><span><i className={s.dot} />AI watching · 11 cameras</span><span className={s.rec}>REC</span><span>Back yard · night vision</span><span>Processed on site</span></div>
      <div className={s.sceneFrame}>
      <svg viewBox="0 0 800 460" role="img" aria-label="Animation: at night a cat crosses the yard and is ignored; a person comes to the back gate, the floodlight turns on, the camera speaks a warning, the owner's phone gets an alert, and the person leaves.">
        <defs>
          <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#050a16" /><stop offset="1" stopColor="#0d1a33" /></linearGradient>
          <radialGradient id="flood" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff6dc" stopOpacity=".55" /><stop offset="1" stopColor="#fff6dc" stopOpacity="0" /></radialGradient>
          <linearGradient id="cone" x1="1" x2="0" y1="0" y2="1"><stop offset="0" stopColor={seen ? "#F5A623" : "#3B82F6"} stopOpacity=".45" /><stop offset="1" stopColor={seen ? "#F5A623" : "#3B82F6"} stopOpacity="0" /></linearGradient>
        </defs>
        <rect width="800" height="460" fill="url(#sky)" />
        {STARS.map((st, i) => <circle key={i} cx={st.x} cy={st.y} r={st.r} fill="#fff" opacity={st.o} />)}
        <circle cx="96" cy="74" r="22" fill="#e9eef8" opacity=".9" /><circle cx="106" cy="68" r="20" fill="#0a1328" />
        {/* yard */}
        <rect y="380" width="800" height="80" fill="#07101e" />
        <ellipse cx="300" cy="372" rx="300" ry="120" fill="url(#flood)" opacity={flood} />
        {/* camera view */}
        <polygon points="466,232 120,384 400,384" fill="url(#cone)" opacity={seen ? 1 : 0.7} className={s.cone} />
        {/* fence + gate */}
        {Array.from({ length: 19 }, (_, i) => i * 25).filter((x) => x < 240 || x > 300).map((x) => <rect key={x} x={x} y="326" width="10" height="56" rx="2" fill="#1a2740" />)}
        <rect x="0" y="338" width="240" height="6" fill="#1a2740" /><rect x="305" y="338" width="165" height="6" fill="#1a2740" />
        <rect x="245" y="330" width="56" height="50" rx="3" fill="none" stroke="#2c3e5e" strokeWidth="4" /><line x1="245" y1="330" x2="301" y2="380" stroke="#2c3e5e" strokeWidth="3" />
        {/* house */}
        <polygon points="446,212 615,118 784,212" fill="#0f1a2e" /><rect x="470" y="210" width="290" height="172" fill="#111e35" />
        <rect x="520" y="250" width="46" height="40" rx="3" fill="#f5c26b" opacity=".75" /><rect x="660" y="250" width="46" height="40" rx="3" fill="#f5c26b" opacity=".35" />
        <rect x="598" y="300" width="40" height="82" rx="3" fill="#0a1426" />
        {/* camera + floodlight */}
        <rect x="462" y="222" width="18" height="12" rx="3" fill="#cfd8e6" /><circle cx="466" cy="228" r="3" fill={seen ? "#F5A623" : "#3B82F6"} className={s.led} />
        <rect x="474" y="206" width="16" height="8" rx="2" fill={flood > 0.2 ? "#fff6dc" : "#5d6b80"} />
        {/* cat */}
        {catOn && <g transform={`translate(${catX} 368)`}>
          <path d="M-14 12 q2 -12 14 -12 h8 l4 -6 2 6 q6 2 6 12 z" fill="#0b0f18" /><path d="M-14 8 q-10 -4 -10 -14" stroke="#0b0f18" strokeWidth="3" fill="none" />
          <rect x="-30" y="-22" width="62" height="38" rx="4" fill="none" stroke="#94A3B8" strokeDasharray="4 3" />
          <text x="-30" y="-27" className={s.tagMuted}>Cat · ignored</text>
        </g>}
        {/* person */}
        {personOn && <g transform={`translate(${px} 0)`}>
          <g transform={`translate(0 ${Math.abs(walk) * 0.3}) ${facingAway ? "scale(-1 1)" : ""}`}>
            <circle cx="0" cy="306" r="10" fill="#05070c" />
            <path d="M-12 318 q12 -6 24 0 l3 36 h-8 l-2 26 h-6 l-1 -22 -1 22 h-6 l-2 -26 h-8 z" fill="#05070c" />
            <line x1="-4" y1="352" x2={-6 + walk} y2="380" stroke="#05070c" strokeWidth="7" strokeLinecap="round" />
            <line x1="4" y1="352" x2={6 - walk} y2="380" stroke="#05070c" strokeWidth="7" strokeLinecap="round" />
          </g>
          {seen && <g className={s.pop}>
            <rect x="-26" y="288" width="52" height="98" rx="4" fill="none" stroke="#F5A623" strokeWidth="2.5" />
            <rect x="-26" y="268" width="96" height="18" rx="3" fill="#F5A623" /><text x="-20" y="281" className={s.tag}>Person · 94%</text>
          </g>}
        </g>}
        {/* spoken warning */}
        {bubble && <g className={s.pop}>
          <rect x="196" y="150" width="252" height="58" rx="12" fill="#0A111C" stroke="#F5A623" />
          <path d="M440 196 l26 30 -40 -18 z" fill="#0A111C" stroke="#F5A623" />
          <text x="214" y="174" className={s.say}>“Hello. You&apos;re on camera</text><text x="214" y="196" className={s.say}>at the back gate.”</text>
        </g>}
        <text x="20" y="440" className={s.clock}>2:14 AM · Back yard camera</text>
      </svg>
      <div className={s.scan} aria-hidden />
      <div className={s.phone} data-state={phone} aria-live="off">
        <div className={s.phoneBar}><span>Home</span><span className={s.armed}>Armed · Night</span></div>
        {phone === "quiet" && <p className={s.quiet}>All quiet. 1 cat ignored.</p>}
        {phone === "alert" && <div className={`${s.note} ${s.noteDanger}`}><b>Person at the back gate</b><span>Not anyone the system knows. Floodlight on, warning played from the camera.</span></div>}
        {phone === "left" && <div className={`${s.note} ${s.noteOk}`}><b>They left</b><span>Gone 40 seconds after the warning. No alarm needed.</span></div>}
      </div>
      </div>

      <ol className={s.steps}>{STEPS.map((st, i) => <li key={st.label} className={i === step ? s.stepOn : i < step ? s.stepDone : ""}>{st.label}</li>)}</ol>
    </div>
  );
}

export function Hud({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className={s.hud}><div className={s.hudBar}><span><i className={s.dot} />{title}</span></div>{children}</div>;
}
export function GridGlow() { return <div className={s.grid} aria-hidden />; }

/* ---------- 2. noise vs signal ---------- */
const MOTION = ["Driveway", "Front yard", "Back yard", "Driveway", "Patio", "Front yard", "Side yard", "Driveway", "Back yard", "Front yard", "Patio", "Driveway"];
export function NoiseVsSignal() {
  return (
    <div className={s.versus}>
      <figure className={s.vsCol}>
        <div className={`${s.mini} ${s.miniNoisy}`}>
          <div className={s.feed}>{[...MOTION, ...MOTION].map((c, i) => <div key={i} className={s.ping}><b>Motion detected</b><span>{c} · {12 - (i % 12)}:{String((i * 7) % 60).padStart(2, "0")} AM</span></div>)}</div>
        </div>
        <figcaption><b className={s.bigBad}>31</b> alerts last night from an ordinary camera app: cats, headlights, a tree in the wind.</figcaption>
      </figure>
      <figure className={s.vsCol}>
        <div className={s.mini}>
          <div className={s.single}><div className={`${s.note} ${s.noteDanger}`}><b>Person at the back gate, 2:14 AM</b><span>Floodlight on, warning played. They left 40 seconds later.</span></div></div>
        </div>
        <figcaption><b className={s.bigGood}>1</b> alert from ours, the one that mattered, written in plain words.</figcaption>
      </figure>
    </div>
  );
}

/* ---------- 3. warn before alarm ---------- */
const LADDER = [
  { when: "0 s", what: "Floodlight on", icon: "M12 2v3M4.9 4.9l2.1 2.1M2 12h3M19.1 4.9 17 7M22 12h-3M8 14a4 4 0 1 1 8 0v4H8z" },
  { when: "0 s", what: "A calm voice from the camera: “You're on camera.”", icon: "M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" },
  { when: "1 min", what: "Still there? A firmer warning, and your phones buzz", icon: "M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2" },
  { when: "2½ min", what: "Still there? Now the alarm sounds", icon: "M12 3a6 6 0 0 1 6 6v5l2 3H4l2-3V9a6 6 0 0 1 6-6zM10 20a2 2 0 0 0 4 0" },
];
export function WarnLadder() {
  const ref = useRef<HTMLOListElement>(null), [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <ol ref={ref} className={`${s.ladder} ${on ? s.ladderOn : ""}`}>
      {LADDER.map((l, i) => (
        <li key={l.what} style={{ transitionDelay: `${i * 0.45}s` }} className={i === 3 ? s.rungLast : ""}>
          <span className={s.rungIcon}><svg viewBox="0 0 24 24" aria-hidden><path d={l.icon} /></svg></span>
          <span className={s.rungWhen}>{l.when}</span>
          <span className={s.rungWhat}>{l.what}</span>
        </li>
      ))}
    </ol>
  );
}

/* ---------- 4. stays at home ---------- */
export function StaysHome() {
  const paths = ["M120 90 C 200 90, 220 170, 300 170", "M120 170 H 300", "M120 250 C 200 250, 220 170, 300 170", "M420 170 C 480 170, 490 100, 560 100", "M420 170 H 560", "M420 170 C 480 170, 490 240, 560 240"];
  return (
    <div className={s.home}>
      <svg viewBox="0 0 820 340" role="img" aria-label="Diagram: cameras send video to an AI computer inside your property, which sends alerts to your phone, TV and wall screens. Nothing goes to a cloud.">
        <rect x="20" y="20" width="620" height="300" rx="26" fill="none" stroke="#3B82F6" strokeDasharray="8 8" opacity=".6" />
        <text x="44" y="50" className={s.dLabel}>Your property</text>
        {paths.map((d, i) => <g key={d}><path d={d} fill="none" stroke="#1B2739" strokeWidth="3" />
          <circle r="5" fill={i < 3 ? "#60A5FA" : "#22C55E"}><animateMotion dur={`${1.6 + (i % 3) * 0.3}s`} repeatCount="indefinite" path={d} begin={`${i * 0.25}s`} /></circle></g>)}
        {[90, 170, 250].map((y, i) => <g key={y}><rect x="56" y={y - 18} width="64" height="36" rx="8" fill="#101A29" stroke="#1B2739" /><circle cx="76" cy={y} r="7" fill="none" stroke="#60A5FA" strokeWidth="2" /><text x="90" y={y + 5} className={s.dSmall}>{["Cam", "Cam", "Cam"][i]}</text></g>)}
        <rect x="300" y="122" width="120" height="96" rx="16" fill="#101A29" stroke="#3B82F6" strokeWidth="2" />
        <text x="360" y="164" textAnchor="middle" className={s.dTitle}>AI computer</text><text x="360" y="186" textAnchor="middle" className={s.dSmall}>sees, decides, records</text>
        {[["Phone", 100], ["TV", 170], ["Wall screen", 240]].map(([n, y]) => <g key={n as string}><rect x="560" y={(y as number) - 18} width="64" height="36" rx="8" fill="#101A29" stroke="#22C55E" strokeOpacity=".6" /><text x="592" y={(y as number) + 5} textAnchor="middle" className={s.dSmall}>{n}</text></g>)}
        <g transform="translate(700 150)" opacity=".85">
          <path d="M10 40 a22 22 0 0 1 8 -40 a28 28 0 0 1 52 8 a18 18 0 0 1 2 32 z" fill="none" stroke="#64748B" strokeWidth="3" />
          <line x1="0" y1="-8" x2="84" y2="52" stroke="#E55353" strokeWidth="5" strokeLinecap="round" />
          <text x="40" y="80" textAnchor="middle" className={s.dSmall}>No cloud upload</text>
        </g>
      </svg>
    </div>
  );
}

/* ---------- 5. search in words ---------- */
type Hit = { cam: string; time: string; kind: "red" | "dog" | "truck"; day: boolean };
const QUERIES: { q: string; hits: Hit[] }[] = [
  { q: "person in a red shirt", hits: [{ cam: "Driveway", time: "Tue 4:12 PM", kind: "red", day: true }, { cam: "Front yard", time: "Tue 4:13 PM", kind: "red", day: true }, { cam: "Patio", time: "Sat 11:02 AM", kind: "red", day: true }] },
  { q: "dog in the front yard", hits: [{ cam: "Front yard", time: "Today 7:41 AM", kind: "dog", day: true }, { cam: "Front yard", time: "Mon 6:58 PM", kind: "dog", day: false }, { cam: "Side yard", time: "Sun 9:15 AM", kind: "dog", day: true }] },
  { q: "white truck at night", hits: [{ cam: "Driveway", time: "Fri 11:48 PM", kind: "truck", day: false }, { cam: "Street side", time: "Thu 2:03 AM", kind: "truck", day: false }, { cam: "Driveway", time: "Wed 10:31 PM", kind: "truck", day: false }] },
];
function Tile({ h, i }: { h: Hit; i: number }) {
  const sky = h.day ? "#27486f" : "#0b1426", ground = h.day ? "#2d4a2f" : "#0d1a14";
  return (
    <figure className={s.tile} style={{ animationDelay: `${i * 0.12}s` }}>
      <svg viewBox="0 0 160 100" aria-hidden>
        <rect width="160" height="100" fill={sky} /><rect y="62" width="160" height="38" fill={ground} />
        {h.kind === "red" && <g transform={`translate(${60 + i * 18} 0)`}><circle cx="0" cy="38" r="6" fill="#e8c6a8" /><rect x="-8" y="45" width="16" height="22" rx="4" fill="#E55353" /><rect x="-7" y="66" width="5" height="16" fill="#1e2a44" /><rect x="2" y="66" width="5" height="16" fill="#1e2a44" /></g>}
        {h.kind === "dog" && <g transform={`translate(${70 + i * 10} 72)`} fill={h.day ? "#8a5a2b" : "#3a2a1a"}><rect x="-16" y="-8" width="30" height="12" rx="6" /><circle cx="18" cy="-10" r="6" /><rect x="-14" y="2" width="4" height="10" /><rect x="8" y="2" width="4" height="10" /></g>}
        {h.kind === "truck" && <g transform={`translate(${40 + i * 6} 52)`}><rect width="70" height="22" rx="3" fill="#e6ebf2" /><rect x="44" y="-12" width="26" height="14" rx="3" fill="#e6ebf2" /><circle cx="14" cy="24" r="6" fill="#111" /><circle cx="56" cy="24" r="6" fill="#111" /><circle cx="70" cy="10" r="3" fill="#fff6c0" /></g>}
        <rect x="0" y="0" width="160" height="16" fill="#000" opacity=".45" /><text x="6" y="11" className={s.tileTxt}>{h.cam}</text>
      </svg>
      <figcaption>{h.time}</figcaption>
    </figure>
  );
}
export function SearchDemo() {
  const [qi, setQi] = useState(0), [typed, setTyped] = useState(QUERIES[0].q.length), [show, setShow] = useState(true);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const q = QUERIES[qi].q;
    if (typed < q.length) { const id = setTimeout(() => setTyped(typed + 1), 55); return () => clearTimeout(id); }
    const id1 = setTimeout(() => setShow(true), 250);
    const id2 = setTimeout(() => { setShow(false); setTyped(0); setQi((qi + 1) % QUERIES.length); }, 4200);
    return () => { clearTimeout(id1); clearTimeout(id2); };
  }, [typed, qi]);
  const cur = QUERIES[qi];
  return (
    <div className={s.search}>
      <div className={s.searchBox}><svg viewBox="0 0 24 24" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg><span>{cur.q.slice(0, typed)}<i className={s.caret} /></span></div>
      <div className={s.tiles} aria-live="polite">{show && typed >= cur.q.length && cur.hits.map((h, i) => <Tile key={cur.q + i} h={h} i={i} />)}</div>
    </div>
  );
}

/* ---------- 6. real frames from our own house ---------- */
export function RealFrames({ frames }: { frames: { src: string; caption: string; tag: string }[] }) {
  return (
    <div className={s.real}>
      {frames.map((f) => (
        <figure key={f.src}>
          <div className={s.realPic}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.src} alt={f.caption} loading="lazy" />
            <span className={s.realTag}>{f.tag}</span>
          </div>
          <figcaption>{f.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
