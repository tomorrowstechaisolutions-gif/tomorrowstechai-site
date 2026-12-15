import Image from "next/image";
import s from "./ClientLogos.module.css";

/* Logo carousel: white see-through PNGs (public/clients/*.png, made from the businesses' own logos)
   sliding in a loop. Groups stay honest: client = we built for them, partner = works with us,
   own brand = ours. Get each business's OK before adding its logo. */
type Logo = { name: string; src: string; w: number; h: number; height: number; group: "Client" | "Partner" | "Our own brand" };
const LOGOS: Logo[] = [
  { name: "Mintline Wellness", src: "/clients/mintline-wellness-w.png", w: 1772, h: 886, height: 84, group: "Client" },
  { name: "Temple Outdoor Living", src: "/clients/temple-outdoor-living-w.png", w: 742, h: 210, height: 64, group: "Client" },
  { name: "Romar Press", src: "/clients/romar-press-w.png", w: 966, h: 236, height: 52, group: "Partner" },
  { name: "Dark Tides Supply", src: "/clients/dark-tides-supply-w.png", w: 1536, h: 1024, height: 100, group: "Our own brand" },
];
// Enough copies that one set is wider than any screen; the track holds two sets and slides by one.
const SET = [...LOGOS, ...LOGOS, ...LOGOS];

export function ClientLogos() {
  return (
    <div>
      <div className="text-center text-[11px] font-semibold tracking-[0.24em] uppercase text-[color:var(--color-blue-bright)] mb-8">
        Businesses we build with
      </div>
      <div className={s.viewport}>
        <ul className={s.track} aria-label="Businesses we build with">
          {[...SET, ...SET].map((l, i) => (
            <li key={i} aria-hidden={i >= LOGOS.length ? true : undefined} title={`${l.name} · ${l.group}`}>
              <Image src={l.src} alt={i < LOGOS.length ? `${l.name} (${l.group.toLowerCase()})` : ""} width={Math.round((l.height * l.w) / l.h)} height={l.height} className={s.logo} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
