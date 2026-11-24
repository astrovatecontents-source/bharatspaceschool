import certificateImg from "@/assets/bssti/bssti-demo-certificate.png.asset.json";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Rocket, Sparkles, Video } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useRegistrationGate } from "@/components/site/RegistrationNotice";
import { bsstiDetails as d, programs } from "@/data/site";

const collaborators = programs.find((p) => p.id === "bssti")?.collaborators ?? [];

export const Route = createFileRoute("/bssti")({
  head: () => ({
    meta: [
      { title: "BSSTI 2027 – Batch 01 | Bharat Space School" },
      { name: "description", content: "Full details of the Bharat Space Science & Technology Internship: curriculum, eligibility, schedule, fee, assessment and career pathways." },
      { property: "og:title", content: "BSSTI 2027 – Bharat Space Science & Technology Internship" },
      { property: "og:description", content: "3-month online internship by Bharat Space School. Registration opens 1 December 2026." },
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
  const gate = useRegistrationGate();
  return (
    <Button asChild variant="hero" size="pill">
      <Link to="/apply" search={{ track: "bssti" }} onClick={gate}>
        Apply for BSSTI <ArrowRight />
      </Link>
    </Button>
  );
}

function BsstiPage() {
  return (
    <>
      <section className="hero-beam overflow-hidden">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
          <div className="reveal">
            <span className="inline-flex rounded-full bg-saffron px-5 py-2 text-sm font-semibold text-primary-foreground">
              Batch 01 – Registration opens 1 Dec 2026
            </span>
            <h1 className="mt-6 text-3xl font-extrabold leading-[1.1] sm:text-5xl">
              Bharat Space Science &amp; Technology <span className="text-gradient">Internship</span>
            </h1>
            <p className="mt-3 font-mono text-sm uppercase tracking-[0.16em] text-accent">{d.motto}</p>
            <ul className="mt-8 space-y-4 text-base sm:text-lg">
              {[
                { icon: Video, text: "Learn through expert-led online sessions, quizzes and guided assignments" },
                { icon: Sparkles, text: "Python, space science, satellites and AI — then build a capstone project" },
                { icon: Rocket, text: "Earn a Bharat Space School completion certificate and career-readiness support" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon className="mt-1 size-5 shrink-0 text-primary" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9"><ApplyBtn /></div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted-foreground">
              <span><strong className="text-foreground">3 Months</strong> · Online</span>
              <span>Classes start <strong className="text-foreground">1 Feb 2027</strong></span>
              <span>Fee <strong className="text-foreground">₹1,499</strong> one-time</span>
            </div>
          </div>

          <div className="relative reveal [animation-delay:200ms]">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-border shadow-card">
              <div className="grid aspect-[4/3.6] grid-cols-2">
                {collaborators.map((c) => (
                  <img key={c.name} src={c.campus} alt={`${c.shortName} campus`} className="h-full w-full object-cover" />
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
              <div className="absolute bottom-5 right-5 flex items-center gap-4 rounded-2xl bg-logo-tile px-5 py-3 shadow-card">
                {collaborators.map((c) => (
                  <img key={c.name} src={c.logo} alt={`${c.shortName} logo`} className="h-12 w-auto object-contain sm:h-16" />
                ))}
              </div>
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              In educational collaboration with {collaborators.map((c) => c.shortName).join(" & ")}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-6 px-4 pb-24 sm:px-6">
        <Section n={1} title="About the Programme">
          {d.about.map((p) => <p key={p}>{p}</p>)}
          <figure className="mt-6">
            <img
              src={certificateImg.url}
              alt="Demo BSSTI certificate of completion"
              loading="lazy"
              className="w-full rounded-2xl border border-border shadow-card"
            />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">
              Demo certificate — for illustration only.
            </figcaption>
          </figure>
        </Section>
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
          <p><strong className="text-foreground">Registration Opens:</strong> 1 December 2026</p>
          <p><strong className="text-foreground">Programme Commencement:</strong> 1 February 2027</p>
          <p className="text-lg font-semibold text-foreground">Apply Now and Begin Your Journey into Space Science & Technology.</p>
          <p className="italic">Building India's Next Generation of Space Innovators.</p>
          <div className="pt-2"><ApplyBtn /></div>
        </Section>
      </div>
    </>
  );
}
