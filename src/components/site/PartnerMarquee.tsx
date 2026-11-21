import { partners } from "@/data/site";
import { Orbit } from "lucide-react";

export function PartnerMarquee() {
  const row = [...partners, ...partners];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
        {row.map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-surface px-6 py-3 text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
          >
            <Orbit className="size-4 text-accent" />
            <span className="whitespace-nowrap font-display text-sm font-semibold tracking-tight">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
