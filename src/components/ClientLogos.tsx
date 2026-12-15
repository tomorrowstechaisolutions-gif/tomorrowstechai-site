import Image from "next/image";

/* Logos of businesses we work with. Keep the groups honest: a client is someone we built for,
   a partner works with us, our own brands are ours. Get each business's OK before adding its logo.
   Once there are 8+ logos this can become a slow scrolling strip. */
type Logo = { name: string; src: string; w: number; h: number; href?: string; group: "Client" | "Partner" | "Our own brand" };
const LOGOS: Logo[] = [
  { name: "Mintline Wellness", src: "/clients/mintline-wellness.webp", w: 1772, h: 886, group: "Client" },
  { name: "Temple Outdoor Living", src: "/clients/temple-outdoor-living.png", w: 742, h: 210, group: "Client" },
  { name: "Romar Press", src: "/clients/romar-press.jpg", w: 966, h: 236, group: "Partner" },
  { name: "Dark Tides Supply", src: "/clients/dark-tides-supply.webp", w: 1536, h: 1024, href: "https://darktidessupply.com", group: "Our own brand" },
];

export function ClientLogos() {
  return (
    <div>
      <div className="text-center text-[11px] font-semibold tracking-[0.24em] uppercase text-[color:var(--color-blue-bright)] mb-8">
        Businesses we build with
      </div>
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {LOGOS.map((l) => {
          const tile = (
            <>
              <div className="relative h-24 md:h-28">
                <Image src={l.src} alt={`${l.name} logo`} fill sizes="(max-width: 1024px) 45vw, 260px" className="object-contain" />
              </div>
              <div className="mt-3 text-center text-xs font-medium text-slate-500">{l.group}</div>
            </>
          );
          return (
            <li key={l.name} className="rounded-2xl bg-[#f3f5f8] p-5 shadow-[0_10px_30px_-18px_rgba(59,130,246,.5)] transition-transform hover:-translate-y-0.5">
              {l.href ? <a href={l.href} target="_blank" rel="noreferrer">{tile}</a> : tile}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
