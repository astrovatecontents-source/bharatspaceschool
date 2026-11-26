import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Quote, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { StatCounter } from "@/components/site/StatCounter";
import { PartnerMarquee } from "@/components/site/PartnerMarquee";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CONTACT, faqs, placementMetrics, programs, stats, steps, testimonials, REGISTRATION_OPENS, WHATSAPP_LINK } from "@/data/site";
import { ProgramCard } from "@/components/site/ProgramCard";
import { ProgramsComingSoon } from "@/components/site/ProgramsComingSoon";
import { HeroUpdates } from "@/components/site/HeroUpdates";
import { useRegistrationGate } from "@/components/site/RegistrationNotice";
import heroImg from "@/assets/hero-student.jpg";
import heroVideo from "@/assets/media/hero-mission.mp4.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bharat Space School — Launch Your Career in India's Space Economy" },
      {
        name: "description",
        content:
          "Job-ready space-tech training with mission engineers, real projects and internships at Astrovate Space and leading space organisations.",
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
  const gate = useRegistrationGate();
  return (
    <section className="relative overflow-hidden">
      <video
        className="absolute inset-0 size-full object-cover"
        src={heroVideo.url}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-background/72" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:pt-8">
        <HeroUpdates />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pb-28 lg:pt-16">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-accent">
            <Sparkles className="size-3.5" /> BSSTI 2027 · Registration opens 1 Dec
          </span>
          <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.4rem]">
            Launch Your Career in <span className="text-gradient">India's Space Economy</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Train with mission engineers, build satellites, rockets and space-AI projects, and intern
            with <span className="font-semibold text-foreground">Astrovate Space</span>.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="hero" size="xl">
              <Link to="/apply" search={{}} onClick={gate}>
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
              <p className="font-display text-lg font-bold leading-none">{placementMetrics.supportPercent}%</p>
              <p className="text-xs text-muted-foreground">placement support</p>
            </div>
          </div>
          <div className="glass absolute -top-5 right-4 rounded-2xl px-4 py-3 shadow-card">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">Classes start</p>
            <p className="mt-1 text-sm font-semibold">1 Feb 2027</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="grid-floor relative overflow-hidden border-y border-border">
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 divide-border px-4 sm:px-6 lg:grid-cols-5 lg:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="px-4 py-10 text-center lg:py-12">
            <p className="font-display text-3xl font-bold text-primary sm:text-5xl lg:text-4xl">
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
          eyebrow="Programmes"
          title={
            <>
              Pick your orbit. <span className="text-primary">Get mission-ready.</span>
            </>
          }
          subtitle="Our flagship internship, in educational collaboration with IIT Hyderabad and IIST Thiruvananthapuram."
        />
        <Button asChild variant="glass" size="pill">
          <Link to="/programs">
            Programmes page <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="mt-12">
        {programs.length === 0 ? (
          <ProgramsComingSoon />
        ) : (
          <div className="grid justify-center gap-8 md:grid-cols-[repeat(auto-fit,minmax(320px,520px))]">
            {programs.map((p) => (
              <ProgramCard key={p.id} program={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="grid-floor relative overflow-hidden border-y border-border py-24">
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
              <figure className="glass flex h-full flex-col rounded-3xl p-7">
                <figcaption className="flex items-center gap-4">
                  <img
                    src={t.photo}
                    alt={`Portrait of ${t.name}`}
                    loading="lazy"
                    width={88}
                    height={88}
                    className="size-22 shrink-0 rounded-2xl object-cover ring-2 ring-primary/40"
                  />
                  <div>
                    <p className="text-lg font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.from}</p>
                    <p className="mt-1 text-xs text-accent">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </figcaption>
                <Quote className="mt-6 size-7 text-primary" />
                <blockquote className="mt-3 flex-1 text-base leading-relaxed">"{t.quote}"</blockquote>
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
    <section className="border-t border-border py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          align="left"
          eyebrow="FAQ"
          title="Questions before lift-off?"
          subtitle={
            <>
              Can't find your answer? Message us on{" "}
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-foreground underline underline-offset-4">
                WhatsApp
              </a>{" "}
              or write to{" "}
              <a href={`mailto:${CONTACT.email}`} className="text-foreground underline underline-offset-4">
                {CONTACT.email.split("@")[0]}@<wbr />{CONTACT.email.split("@")[1]}
              </a>
              .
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
  const gate = useRegistrationGate();
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="grid-floor relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-primary/30 glass px-6 py-16 text-center sm:px-12">
        <div className="absolute -left-20 -top-20 size-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 size-80 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative">
          <p className="eyebrow">Registration opens · {REGISTRATION_OPENS}</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
            India is going to space. <span className="text-gradient">Are you coming along?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Applications take 10 minutes. Seats for BSSTI 2027 – Batch 01 are limited.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild variant="hero" size="xl">
              <Link to="/apply" search={{}} onClick={gate}>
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
