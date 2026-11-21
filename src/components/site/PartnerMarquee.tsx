import { partners } from "@/data/site";

function AstrovateMark() {
  return (
    <span className="relative grid size-full place-items-center rounded-full bg-background">
      <span className="absolute inset-1 rounded-full border border-dashed border-primary/70" />
      <span className="size-2.5 rounded-full bg-saffron" />
    </span>
  );
}

export function PartnerMarquee() {
  const row = [...partners, ...partners];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
        {row.map((p, i) => (
          <div
            key={`${p.name}-${i}`}
            className="glass flex shrink-0 items-center gap-3 rounded-2xl py-3 pl-3 pr-6 transition-colors hover:border-accent/50"
          >
            <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-logo-tile p-1">
              {p.logo ? (
                <img src={p.logo} alt={`${p.name} logo`} className="size-full object-contain" />
              ) : (
                <AstrovateMark />
              )}
            </span>
            <span className="whitespace-nowrap font-display text-sm font-semibold tracking-tight">{p.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
