import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, ChevronDown, Clock, FolderKanban, GraduationCap, Layers, Users, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Program } from "@/data/site";
import { cn } from "@/lib/utils";

export function ProgramCard({
  program: p,
  expanded,
  onToggle,
}: {
  program: Program;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <article
      className={cn(
        "group flex flex-col rounded-3xl border bg-card-gradient p-6 transition-all sm:p-7",
        expanded ? "border-accent/50 shadow-cyan" : "border-border hover:border-accent/30",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent">
          <p.icon className="size-7" />
        </span>
        <div className="flex flex-wrap justify-end gap-2">
          <span className="rounded-full border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {p.domain}
          </span>
          <span
            className={cn(
              "rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider",
              p.level === "Beginner" ? "bg-success/15 text-success" : "bg-primary/15 text-primary",
            )}
          >
            {p.level}
          </span>
        </div>
      </div>

      <h3 className="mt-6 text-xl font-bold leading-snug sm:text-2xl">{p.title}</h3>
      <p className="mt-3 text-muted-foreground">{p.tagline}</p>

      <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2 rounded-xl bg-background/50 px-3 py-2.5">
          <Clock className="size-4 text-primary" /> {p.duration}
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-background/50 px-3 py-2.5">
          <Layers className="size-4 text-primary" /> {p.modules.length} modules
        </div>
      </div>

      <div
        className={cn(
          "grid transition-all duration-500 ease-out",
          expanded ? "mt-6 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="space-y-6 border-t border-border pt-6">
            <div className="flex items-start gap-3 rounded-2xl border border-success/30 bg-success/10 p-4">
              <BadgeCheck className="mt-0.5 size-5 shrink-0 text-success" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-success">Eligibility</p>
                <p className="mt-1 text-sm">{p.eligibility}</p>
              </div>
            </div>

            <div>
              <p className="flex items-center gap-2 font-semibold">
                <GraduationCap className="size-4 text-accent" /> Curriculum modules
              </p>
              <ol className="mt-3 space-y-2">
                {p.modules.map((m, i) => (
                  <li key={m} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                    {m}
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <p className="flex items-center gap-2 font-semibold">
                <FolderKanban className="size-4 text-accent" /> Projects you'll build
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.projects.map((pr) => (
                  <span key={pr} className="rounded-full bg-secondary px-3 py-1.5 text-xs">
                    {pr}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="flex items-center gap-2 font-semibold">
                <Users className="size-4 text-accent" /> Mentors
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {p.mentors.map((m) => (
                  <div key={m.name} className="rounded-xl bg-background/50 p-3">
                    <p className="text-sm font-semibold">{m.name}</p>
                    <p className="text-xs text-muted-foreground">{m.role}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span>{p.format}</span>
              <span className="flex items-center gap-1.5 text-primary">
                <Wallet className="size-4" /> {p.stipend}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
        <Button variant="glass" size="pill" onClick={onToggle} aria-expanded={expanded} className="flex-1">
          {expanded ? "Show less" : "View curriculum & details"}
          <ChevronDown className={cn("transition-transform", expanded && "rotate-180")} />
        </Button>
        <Button asChild variant="hero" size="pill">
          <Link to="/apply" search={{ track: p.id }}>
            Apply <ArrowRight />
          </Link>
        </Button>
      </div>
    </article>
  );
}
