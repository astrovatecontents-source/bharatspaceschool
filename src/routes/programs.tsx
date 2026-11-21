import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ProgramCard } from "@/components/site/ProgramCard";
import { ProgramsComingSoon } from "@/components/site/ProgramsComingSoon";
import { programs, type Domain, type Level } from "@/data/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Programmes | Bharat Space School by Astrovate Space" },
      {
        name: "description",
        content:
          "Bharat Space School's space-tech programmes, with capstone projects and internship pathways at Astrovate Space. Programme details announced soon.",
      },
      { property: "og:title", content: "Programs | Bharat Space School" },
      {
        property: "og:description",
        content: "Industry-designed space-tech programmes with real projects and Astrovate Space mentors.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgramsPage,
});

const domains: ("All" | Domain)[] = ["All", "Engineering", "Data & AI", "Operations"];
const levels: ("Any level" | Level)[] = ["Any level", "Beginner", "Intermediate"];

function ProgramsPage() {
  const [domain, setDomain] = useState<(typeof domains)[number]>("All");
  const [level, setLevel] = useState<(typeof levels)[number]>("Any level");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      programs.filter(
        (p) => (domain === "All" || p.domain === domain) && (level === "Any level" || p.level === level),
      ),
    [domain, level],
  );

  return (
    <>
      <section className="hero-beam overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 lg:pt-24">
          <SectionHeading
            eyebrow="Programs"
            title={
              <>
                Programmes built for <span className="text-gradient">India's space missions</span>
              </>
            }
            subtitle="Every programme ends in a capstone and an internship pathway with Astrovate Space and partner organisations."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        {programs.length === 0 ? (
          <ProgramsComingSoon />
        ) : (
        <>
        <div className="sticky top-[92px] z-30 -mx-4 mb-10 flex flex-col gap-3 bg-background/85 px-4 py-4 backdrop-blur sm:mx-0 sm:flex-row sm:items-center sm:justify-between sm:rounded-2xl sm:border sm:border-border sm:px-5">
          <FilterGroup options={domains} value={domain} onChange={setDomain} />
          <FilterGroup options={levels} value={level} onChange={setLevel} />
        </div>

        <p className="mb-6 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "track" : "tracks"} found
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border p-12 text-center text-muted-foreground">
            No tracks match these filters yet. Try another combination.
          </div>
        ) : (
          <div className="grid items-start gap-6 md:grid-cols-2">
            {filtered.map((p) => (
              <ProgramCard
                key={p.id}
                program={p}
                expanded={expanded === p.id}
                onToggle={() => setExpanded((e) => (e === p.id ? null : p.id))}
              />
            ))}
          </div>
        )}
        </>
        )}
      </section>
    </>
  );
}

function FilterGroup<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          aria-pressed={value === o}
          className={cn(
            "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all",
            value === o
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border text-muted-foreground hover:border-accent/40 hover:text-foreground",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
