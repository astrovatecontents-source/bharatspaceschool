import { Link } from "@tanstack/react-router";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="Bharat Space School home">
      <span className="relative grid size-9 place-items-center rounded-full border border-accent/40 bg-deep">
        <span className="absolute inset-1 rounded-full border border-dashed border-primary/50 animate-orbit" />
        <span className="size-2.5 rounded-full bg-saffron shadow-saffron" />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block font-display text-[15px] font-bold tracking-tight">
            Bharat<span className="text-primary"> Space</span> School
          </span>
          <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            by Astrovate Space
          </span>
        </span>
      )}
    </Link>
  );
}
