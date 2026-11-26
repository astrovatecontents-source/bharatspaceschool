import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, Building2, GraduationCap, Rocket, TrendingUp, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRegistrationGate } from "@/components/site/RegistrationNotice";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StatCounter } from "@/components/site/StatCounter";
import { alumni, placementMetrics, placementSummary } from "@/data/site";
import cubesatImg from "@/assets/project-cubesat.jpg";
import missionImg from "@/assets/project-missionops.jpg";
import propulsionImg from "@/assets/project-propulsion.jpg";
import dataImg from "@/assets/project-spacedata.jpg";

export const Route = createFileRoute("/outcomes")({
  head: () => ({
    meta: [
      { title: "Outcomes & Internships — Placements, Alumni, Projects | Bharat Space School" },
      {
        name: "description",
        content:
          "See placement highlights, alumni now working across India's space industry, learner projects, and the internship pathway into Astrovate Space.",
      },
      { property: "og:title", content: "Outcomes & Internships | Bharat Space School" },
      {
        property: "og:description",
        content: placementSummary,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OutcomesPage,
});

const highlights = [
  { icon: TrendingUp, value: placementMetrics.highestPackageLpa, suffix: " LPA", label: "Highest package", decimals: 0 },
  { icon: Briefcase, value: placementMetrics.averagePackageLpa, suffix: " LPA", label: "Average package", decimals: 1 },
  { icon: Users, value: placementMetrics.supportPercent, suffix: "%", label: "Placement support", decimals: 0 },
  { icon: Building2, value: 60, suffix: "+", label: "Hiring partners", decimals: 0 },
];

const roleBars = [
  { role: "Satellite & AIT Engineering", pct: 31 },
  { role: "Space Data & Geo-AI", pct: 27 },
  { role: "Mission & Ground Operations", pct: 18 },
  { role: "Avionics & Flight Software", pct: 14 },
  { role: "Propulsion & Test", pct: 10 },
];

const projects = [
  { img: cubesatImg, title: "Project Nakshatra-1U", track: "Satellites", text: "A learner-built 1U CubeSat power and OBC stack, now in qualification testing." },
  { img: dataImg, title: "Coastal Watch AI", track: "Earth observation", text: "Detecting ship activity and algal blooms along India's coastline from open satellite data." },
  { img: propulsionImg, title: "Agni-H Hybrid Motor", track: "Propulsion", text: "A 500 N hybrid motor designed, built and static-fired by a 6-learner team." },
  { img: missionImg, title: "BSS-01 Ops Simulation", track: "Mission ops", text: "A 72-hour simulated mission with live anomalies, pass planning and command uplinks." },
];

const pathway = [
  { icon: GraduationCap, title: "Learner", text: "Live classes, labs & mentor reviews" },
  { icon: Trophy, title: "Capstone", text: "Real mission-grade project, graded by industry" },
  { icon: Rocket, title: "Astrovate Space Internship", text: "3–6 months on live programmes, paid stipend", highlight: true },
];

const roles = [
  "Satellite Systems Engineer",
  "Geo-AI / Data Scientist",
  "Mission Operations Analyst",
  "Propulsion Test Engineer",
  "Flight Software Engineer",
  "Payload Scientist",
];

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

function OutcomesPage() {
  const gate = useRegistrationGate();
  return (
    <>
      <section className="hero-beam overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:pt-24">
          <SectionHeading
            eyebrow="Outcomes & Internships"
            title={
              <>
                Real missions. Real roles. <span className="text-gradient">Real careers.</span>
              </>
            }
            subtitle="We measure ourselves by one thing — where our learners land. Here's the latest from the 2024–25 cohorts."
          />
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.label} className="glass rounded-3xl p-6">
                <h.icon className="size-6 text-accent" />
                <p className="mt-5 font-display text-3xl font-bold text-primary sm:text-4xl">
                  <StatCounter value={h.value} suffix={h.suffix} decimals={h.decimals} />
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{h.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role distribution */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
        <SectionHeading
          align="left"
          eyebrow="Placement highlights"
          title="Where our graduates work"
          subtitle="Roles secured by learners in the last 18 months, across startups, agencies' vendors and Astrovate Space itself."
        />
        <div className="space-y-5 rounded-3xl border border-border bg-card-gradient p-7">
          {roleBars.map((r) => (
            <div key={r.role}>
              <div className="flex justify-between text-sm">
                <span>{r.role}</span>
                <span className="font-mono text-primary">{r.pct}%</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-secondary">
                <div className="h-full rounded-full bg-saffron" style={{ width: `${r.pct * 3}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Internship pathway */}
      <section className="relative overflow-hidden border-y border-border py-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Internship pathway"
            title={
              <>
                Your trajectory into <span className="text-primary">Astrovate Space</span> and beyond
              </>
            }
          />
          <div className="mt-16 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1.2fr_auto_1.3fr]">
            {pathway.map((p, i) => (
              <PathwayFragment key={p.title} step={p} showArrow={i < pathway.length} />
            ))}
            <div className="rounded-3xl border border-accent/40 bg-accent/5 p-6">
              <p className="eyebrow">Industry roles</p>
              <ul className="mt-4 space-y-2.5">
                {roles.map((r) => (
                  <li key={r} className="flex items-center gap-2.5 text-sm">
                    <span className="size-1.5 rounded-full bg-accent" /> {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Alumni */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionHeading eyebrow="Alumni spotlight" title="Meet the people building India's space future" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {alumni.map((a, i) => (
            <div
              key={a.name}
              className="group rounded-3xl border border-border bg-card-gradient p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-saffron"
            >
              <span
                className={
                  i % 2 === 0
                    ? "grid size-16 place-items-center rounded-2xl bg-saffron font-display text-lg font-bold text-primary-foreground"
                    : "grid size-16 place-items-center rounded-2xl bg-cyan-glow font-display text-lg font-bold text-accent-foreground"
                }
              >
                {initials(a.name)}
              </span>
              <p className="mt-5 text-lg font-semibold">{a.name}</p>
              <p className="text-sm text-muted-foreground">{a.role}</p>
              <p className="mt-1 text-sm font-semibold text-primary">{a.company}</p>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <span>{a.track}</span>
                <span>Batch {a.batch}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Project gallery */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Project showcase"
            title={
              <>
                Built by learners. <span className="text-gradient">Flight-ready ambition.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <figure key={p.title} className="group relative overflow-hidden rounded-3xl border border-border">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/40 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-6">
                  <span className="rounded-full bg-accent/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
                    {p.track}
                  </span>
                  <p className="mt-3 text-xl font-bold">{p.title}</p>
                  <p className="mt-1 max-w-md text-sm text-muted-foreground">{p.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Button asChild variant="hero" size="xl">
              <Link to="/apply" search={{}} onClick={gate}>
                Build your own mission <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function PathwayFragment({
  step,
  showArrow,
}: {
  step: (typeof pathway)[number];
  showArrow: boolean;
}) {
  return (
    <>
      <div
        className={
          step.highlight
            ? "rounded-3xl border border-primary bg-primary/10 p-6 shadow-saffron"
            : "rounded-3xl border border-border bg-card-gradient p-6"
        }
      >
        <step.icon className={step.highlight ? "size-7 text-primary" : "size-7 text-accent"} />
        <p className="mt-4 text-lg font-bold">{step.title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
      </div>
      {showArrow && (
        <div className="flex justify-center" aria-hidden="true">
          <svg width="56" height="24" viewBox="0 0 56 24" className="rotate-90 lg:rotate-0">
            <path d="M2 12 H48" stroke="var(--accent)" strokeWidth="2" className="trajectory-path" />
            <path d="M44 5 L52 12 L44 19" fill="none" stroke="var(--accent)" strokeWidth="2" />
          </svg>
        </div>
      )}
    </>
  );
}
