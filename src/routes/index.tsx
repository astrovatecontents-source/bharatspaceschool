import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, Quote, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { RocketTrajectory } from "@/components/site/RocketTrajectory";
import { StatCounter } from "@/components/site/StatCounter";
import { PartnerMarquee } from "@/components/site/PartnerMarquee";
import { SectionHeading } from "@/components/site/SectionHeading";
import { faqs, programs, stats, steps, testimonials, SCHOLARSHIP_TEST_DATE } from "@/data/site";
import heroImg from "@/assets/hero-student.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bharat Space School — Launch Your Career in India's Space Economy" },
      {
        name: "description",
        content:
          "Job-ready space-tech programs in satellites, space data & AI, propulsion and mission ops — with internships at Astrovate Space.",
      },
      { property: "og:title", content: "Launch Your Career in India's Space Economy | Bharat Space School" },
      {
        property: "og:description",
        content: "Learn from mission engineers, build real projects and intern with Astrovate Space.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Partners />
      <ProgramsPreview />
      <HowItWorks />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-space">
      <div className="starfield" />
      <RocketTrajectory />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pb-28 lg:pt-20">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-accent">
            <Sparkles className="size-3.5" /> Admissions open · Jan 2027 cohort
          </span>
          <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.4rem]">
            Launch Your Career in <span className="text-gradient">India's Space Economy</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Train with mission engineers, build satellites, rockets and space-AI projects, and intern
            with <span className="font-semibold text-foreground">Astrovate Space</span>. Pay based on
            your scholarship score — up to 100% fee waiver.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="hero" size="xl">
              <Link to="/apply" search={{}}>
                Apply Now <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="orbit" size="xl">
              <Link to="/programs">Explore Programs</Link>
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            {["No prior space experience needed", "Live mentor-led classes", "Guaranteed internship track"].map(
              (t) => (
                <span key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-primary" /> {t}
                </span>
              ),
            )}
          </div>
        </div>

        <div className="relative reveal [animation-delay:200ms]">
          <div className="absolute -inset-6 rounded-[2.5rem] border border-dashed border-accent/20" />
          <div className="relative overflow-hidden rounded-[2rem] border border-border shadow-card">
            <img
              src={heroImg}
              alt="A young engineering student watching a rocket launch at dusk"
              width={1536}
              height={1024}
              className="aspect-[5/4] w-full object-cover object-[70%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>
          <div className="glass absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-card animate-float sm:-left-8">
            <span className="grid size-10 place-items-center rounded-full bg-saffron text-primary-foreground">
              <Star className="size-5" />
            </span>
            <div>
              <p className="font-display text-lg font-bold leading-none">82%</p>
              <p className="text-xs text-muted-foreground">interns converted to full-time</p>
            </div>
          </div>
          <div className="glass absolute -top-5 right-4 rounded-2xl px-4 py-3 shadow-card">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">Scholarship test</p>
            <p className="mt-1 text-sm font-semibold">13 Dec 2026</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="relative border-y border-border bg-deep">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-border px-4 sm:px-6 lg:grid-cols-4 lg:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="px-4 py-10 text-center lg:py-12">
            <p className="font-display text-3xl font-bold text-primary sm:text-5xl">
              <StatCounter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="py-16">
      <p className="mb-8 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Our learners intern & work at 60+ space organisations
      </p>
      <PartnerMarquee />
    </section>
  );
}

function ProgramsPreview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          align="left"
          eyebrow="Career tracks"
          title={
            <>
              Pick your orbit. <span className="text-primary">Get mission-ready.</span>
            </>
          }
          subtitle="Industry-designed tracks built around the roles India's space startups and agencies are hiring for right now."
        />
        <Button asChild variant="glass" size="pill">
          <Link to="/programs">
            View all programs <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {programs.slice(0, 4).map((p) => (
          <Link
            key={p.id}
            to="/programs"
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card-gradient p-6 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-cyan"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-accent/10 text-accent">
              <p.icon className="size-6" />
            </span>
            <h3 className="mt-6 text-lg font-semibold leading-snug">{p.title}</h3>
            <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.tagline}</p>
            <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm">
              <span className="font-mono text-xs text-muted-foreground">{p.duration}</span>
              <ArrowUpRight className="size-5 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-surface py-24">
      <div className="grid-lines absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              Five stages from <span className="text-gradient">launch pad to orbit</span>
            </>
          }
          subtitle="A clear, outcome-driven path. You focus on learning — we handle the rest, right up to your first job."
        />
        <ol className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
          <div className="absolute left-6 top-6 h-[calc(100%-3rem)] w-px bg-gradient-to-b from-primary via-accent to-transparent lg:left-0 lg:top-6 lg:h-px lg:w-full lg:bg-gradient-to-r" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 lg:flex-col lg:gap-0">
              <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full border-2 border-primary bg-background font-display text-sm font-bold text-primary shadow-saffron">
                0{i + 1}
              </span>
              <div className="lg:mt-6">
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Learner stories"
        title={
          <>
            From classrooms in small towns <span className="text-primary">to mission control</span>
          </>
        }
      />
      <Carousel opts={{ align: "start", loop: true }} className="mt-14">
        <CarouselContent className="-ml-5">
          {testimonials.map((t) => (
            <CarouselItem key={t.name} className="pl-5 md:basis-1/2 lg:basis-1/3">
              <figure className="flex h-full flex-col rounded-3xl border border-border bg-card-gradient p-7">
                <Quote className="size-8 text-primary" />
                <blockquote className="mt-5 flex-1 text-base leading-relaxed">"{t.quote}"</blockquote>
                <figcaption className="mt-7 flex items-center gap-4 border-t border-border pt-5">
                  <span className="grid size-12 place-items-center rounded-full bg-cyan-glow font-display text-sm font-bold text-accent-foreground">
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.from}</p>
                    <p className="mt-1 text-xs text-accent">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-8 flex justify-center gap-3">
          <CarouselPrevious className="static translate-y-0 border-border bg-surface" />
          <CarouselNext className="static translate-y-0 border-border bg-surface" />
        </div>
      </Carousel>
    </section>
  );
}

function Faq() {
  return (
    <section className="border-t border-border bg-deep py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          align="left"
          eyebrow="FAQ"
          title="Questions before lift-off?"
          subtitle={
            <>
              Can't find your answer? Message us on WhatsApp or write to{" "}
              <span className="text-foreground">admissions@bharatspaceschool.in</span>.
            </>
          }
        />
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-primary/30 bg-surface px-6 py-16 text-center sm:px-12">
        <div className="starfield" />
        <div className="absolute -left-20 -top-20 size-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 size-80 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative">
          <p className="eyebrow">Next scholarship test · {SCHOLARSHIP_TEST_DATE}</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
            India is going to space. <span className="text-gradient">Are you coming along?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Applications take 10 minutes. Seats for the January 2027 cohort are limited.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild variant="hero" size="xl">
              <Link to="/apply" search={{}}>
                Start your application <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link to="/outcomes">See learner outcomes</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
