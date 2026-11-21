import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { bsstiDetails as d } from "@/data/site";

export const Route = createFileRoute("/bssti")({
  head: () => ({
    meta: [
      { title: "BSSTI 2027 – Batch 01 | Bharat Space School" },
      { name: "description", content: "Full details of the Bharat Space Science & Technology Internship: curriculum, eligibility, schedule, fee, assessment and career pathways." },
      { property: "og:title", content: "BSSTI 2027 – Bharat Space Science & Technology Internship" },
      { property: "og:description", content: "3-month online internship by Bharat Space School. Registration opens 8 December 2026." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BsstiPage,
});

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl border border-border bg-card-gradient p-6 shadow-card sm:p-8">
      <p className="eyebrow">{String(n).padStart(2, "0")}</p>
      <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4 text-muted-foreground">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i} className="flex gap-2">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

function ApplyBtn() {
  return (
    <Button asChild variant="hero" size="pill">
      <Link to="/apply" search={{ track: "bssti" }}>
        Apply for BSSTI <ArrowRight />
      </Link>
    </Button>
  );
}

function BsstiPage() {
  return (
    <>
      <section className="hero-beam overflow-hidden">
        <div className="relative mx-auto max-w-5xl px-4 pb-12 pt-16 text-center sm:px-6 lg:pt-24">
          <p className="eyebrow">Organised by Bharat Space School</p>
          <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">
            Bharat Space Science & Technology Internship <span className="text-gradient">(BSSTI) 2027</span>
          </h1>
          <p className="mt-4 text-lg font-semibold text-primary">{d.motto}</p>
          <p className="mt-2 text-muted-foreground">{d.edition}</p>
          <div className="mt-8 flex justify-center"><ApplyBtn /></div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-6 px-4 pb-24 sm:px-6">
        <Section n={1} title="About the Programme">{d.about.map((p) => <p key={p}>{p}</p>)}</Section>
        <Section n={2} title="Programme Objectives"><Bullets items={d.objectives} /></Section>
        <Section n={3} title="Programme Highlights"><Bullets items={d.highlights} /></Section>
        <Section n={4} title="Programme Schedule">
          <div className="overflow-hidden rounded-2xl border border-border">
            {d.schedule.map(([k, v]) => (
              <div key={k} className="grid grid-cols-2 border-b border-border px-4 py-3 last:border-0">
                <span>{k}</span><span className="font-semibold text-foreground">{v}</span>
              </div>
            ))}
          </div>
          <h3 className="pt-2 font-semibold text-foreground">Weekly Learning Schedule</h3>
          {d.weekly.map(([day, t]) => <p key={day}><span className="font-semibold text-foreground">{day}:</span> {t}</p>)}
          <p className="text-sm">The detailed timetable and session timings will be communicated to registered participants.</p>
        </Section>
        <Section n={5} title="Academic Eligibility">
          <div className="grid gap-4 sm:grid-cols-2">
            {d.eligibility.map((e) => (
              <div key={e.cat} className="rounded-2xl border border-border p-4">
                <h3 className="font-semibold text-foreground">{e.cat}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{e.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="text-sm"><strong className="text-foreground">Note:</strong> {d.eligibilityNote}</p>
        </Section>
        <Section n={6} title="Curriculum Structure">
          <p>The programme follows a common-foundation-plus-specialisation model.</p>
          <h3 className="font-semibold text-foreground">Part I – Common Foundation Modules</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {d.foundation.map((m) => (
              <div key={m.code} className="rounded-2xl border border-border p-4">
                <p className="font-mono text-xs text-primary">{m.code}</p>
                <h4 className="font-semibold text-foreground">{m.title}</h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{m.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
          <h3 className="pt-2 font-semibold text-foreground">Part II – Specialised Academic Pathways</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {d.tracks.map((t) => (
              <div key={t.name} className="rounded-2xl border border-border p-4">
                <h4 className="font-semibold text-foreground">{t.name}</h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{t.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>
        <Section n={7} title="Practical Learning & Capstone Project">
          <p>Participants will work on a project aligned with their academic pathway. Examples include:</p>
          <Bullets items={d.projects} />
          <p className="text-sm">{d.projectsNote}</p>
        </Section>
        <Section n={8} title="Assessment & Evaluation">
          <div className="overflow-hidden rounded-2xl border border-border">
            {d.assessment.map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-border px-4 py-3"><span>{k}</span><span className="font-semibold text-foreground">{v}</span></div>
            ))}
            <div className="flex justify-between px-4 py-3 font-bold text-foreground"><span>Total</span><span>100</span></div>
          </div>
          <p className="text-sm">{d.assessmentNote}</p>
        </Section>
        <Section n={9} title="Completion & Certificate Eligibility">
          <Bullets items={d.completion} />
          <p className="text-sm">{d.completionNote}</p>
        </Section>
        <Section n={10} title="Merit-Based Career Development Pathways">
          <div className="grid gap-4 sm:grid-cols-2">
            {d.pathways.map((p) => (
              <div key={p.name} className="rounded-2xl border border-border p-4">
                <h3 className="font-semibold text-foreground">{p.name}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{p.criteria.map((c) => <li key={c}>{c}</li>)}</ul>
                <p className="mt-3 text-sm">{p.body}</p>
                <p className="mt-3 text-sm font-semibold text-primary">{p.note}</p>
              </div>
            ))}
          </div>
        </Section>
        <Section n={11} title="Institutional Collaboration">{d.collaboration.map((p) => <p key={p}>{p}</p>)}</Section>
        <Section n={12} title="Programme Fee & Registration">
          <p className="text-2xl font-bold text-foreground">One-time registration fee: ₹1,499</p>
          <p>The fee covers participation in the Bharat Space School programme as specified in its published terms.</p>
          <Bullets items={d.fee} />
        </Section>
        <Section n={13} title="Why Choose BSSTI?"><Bullets items={d.why} /></Section>
        <Section n={14} title="Important Programme Information"><Bullets items={d.important} /></Section>
        <Section n={15} title="Registration & Contact">
          <p><strong className="text-foreground">Registration Opens:</strong> 8 December 2026</p>
          <p><strong className="text-foreground">Programme Commencement:</strong> 1 February 2027</p>
          <p className="text-lg font-semibold text-foreground">Apply Now and Begin Your Journey into Space Science & Technology.</p>
          <p className="italic">Building India's Next Generation of Space Innovators.</p>
          <div className="pt-2"><ApplyBtn /></div>
        </Section>
      </div>
    </>
  );
}
