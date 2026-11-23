import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Monitor, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Program } from "@/data/site";
import { useRegistrationGate } from "@/components/site/RegistrationNotice";

/** Masai-style programme card: campus photos with collaborator logos, then title, duration, mode and batch. */
export function ProgramCard({ program: p }: { program: Program }) {
  const gate = useRegistrationGate();
  const collabNames = p.collaborators.map((c) => c.shortName).join(" & ");
  return (
    <article className="group flex flex-col rounded-[2rem] border border-border bg-card-gradient p-4 shadow-card transition-all hover:border-accent/40 sm:p-5">
      <div className="relative overflow-hidden rounded-3xl">
        <div className="grid aspect-[16/8] grid-cols-2">
          {p.collaborators.map((c) => (
            <img
              key={c.name}
              src={c.campus}
              alt={`${c.shortName} campus`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-saffron px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary-foreground">
          {p.abbreviation}
        </span>
        <div className="absolute bottom-3 right-3 flex gap-2">
          {p.collaborators.map((c) => (
            <span
              key={c.name}
              className="grid size-16 place-items-center rounded-2xl bg-logo-tile p-2 shadow-card sm:size-20"
            >
              <img src={c.logo} alt={`${c.shortName} logo`} className="max-h-full max-w-full object-contain" />
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-6 text-center">
        <p className="text-sm font-semibold text-primary">In educational collaboration with {collabNames}</p>
        <h3 className="mt-2 text-xl font-bold leading-snug sm:text-2xl">{p.title}</h3>
        <p className="mt-3 text-muted-foreground">{p.tagline}</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm">
          <span className="flex items-center gap-2">
            <Timer className="size-5 text-accent" /> {p.duration}
          </span>
          <span className="flex items-center gap-2">
            <Monitor className="size-5 text-accent" /> {p.mode}
          </span>
        </div>
        <p className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="size-4" /> Batch: <span className="font-semibold text-foreground">{p.batch}</span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">Organised by {p.organiser}</p>

        <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
          <Button asChild variant="glass" size="pill" className="w-full sm:flex-1">
            <Link to="/bssti">Learn More</Link>
          </Button>
          <Button asChild variant="hero" size="pill" className="w-full sm:flex-1">
            <Link to="/apply" search={{ track: p.id }} onClick={gate}>
              Apply for {p.abbreviation} <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
