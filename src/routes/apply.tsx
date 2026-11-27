import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Mail,
  Rocket,
  Sparkles,
  User,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  applicationSchema,
  heardFrom,
  qualifications,
  stepFields,
  type ApplicationValues,
} from "@/lib/application-schema";
import { programs, NEXT_COHORT, REGISTRATION_OPENS, CLASSES_START, REGISTRATION_FEE, WHATSAPP_LINK } from "@/data/site";
import { isRegistrationOpen } from "@/lib/registration";
import { cn } from "@/lib/utils";
import { PaymentScreen } from "@/components/site/PaymentScreen";
import { RegistrationErrorScreen } from "@/components/site/RegistrationErrorScreen";

// Shows the full-page registration notice instead of the form while true.
const SHOW_REGISTRATION_NOTICE = true;

export const Route = createFileRoute("/apply")({
  validateSearch: (search: Record<string, unknown>): { track?: string } =>
    typeof search["track"] === "string" ? { track: search["track"] } : {},
  head: () => ({
    meta: [
      { title: "Apply for BSSTI 2027 – Batch 01 | Bharat Space School" },
      {
        name: "description",
        content:
          "Apply for the Bharat Space Science & Technology Internship (BSSTI) 2027. Registration is open — one-time fee ₹1,499; classes start 1 February 2027.",
      },
      { property: "og:title", content: "Apply to Bharat Space School" },
      {
        property: "og:description",
        content: "3-month online internship by Bharat Space School. One-time registration fee ₹1,499. Limited seats.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ApplyPage,
});

const TBA_TRACK = "to-be-announced";

const STEPS = [
  { title: "Personal details", icon: User },
  { title: "Education", icon: GraduationCap },
  { title: "Programme & batch", icon: Target },
  { title: "Motivation", icon: Sparkles },
] as const;

function ApplyPage() {
  const { track: initialTrack } = Route.useSearch();
  const validTrack = programs.some((p) => p.id === initialTrack) ? initialTrack : undefined;
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState<{ id: string; name: string; email: string; track: string; utr?: string } | null>(
    null,
  );

  const form = useForm({
    resolver: zodResolver(applicationSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      city: "",
      institution: "",
      stream: "",
      motivation: "",
      track: validTrack ?? (programs.length === 0 ? TBA_TRACK : programs.length === 1 ? (programs[0]?.id ?? "") : ""),
    },
  });
  const {
    register,
    control,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = form;

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const next = async () => {
    const ok = await trigger(stepFields[step] as unknown as (keyof ApplicationValues)[], { shouldFocus: true });
    if (ok) {
      setStep((s) => Math.min(s + 1, STEPS.length - 1));
      scrollTop();
    }
  };

  const onSubmit = async (values: ApplicationValues) => {
    await new Promise((r) => setTimeout(r, 900));
    const program = programs.find((p) => p.id === values.track);
    setSubmitted({
      id: `BSS-27-${Math.floor(100000 + Math.random() * 900000)}`,
      name: values.fullName.split(" ")[0] ?? values.fullName,
      email: values.email,
      track: program?.title ?? "Bharat Space School (programme to be announced)",
    });
    scrollTop();
  };

  if (submitted && !submitted.utr) return <PaymentScreen id={submitted.id} name={submitted.name} onPaid={(utr) => { setSubmitted({ ...submitted, utr }); scrollTop(); }} />;
  if (submitted) return <SuccessScreen {...submitted} />;
  if (!isRegistrationOpen()) return <RegistrationClosed />;
  if (SHOW_REGISTRATION_NOTICE) return <RegistrationErrorScreen />;

  const progress = ((step + 1) / STEPS.length) * 100;
  const selectedTrack = watch("track");
  const batch = watch("batch");
  const motivationLength = watch("motivation")?.length ?? 0;

  return (
    <section className="hero-beam overflow-hidden">
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.8fr_1.4fr] lg:py-20">
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Apply · {NEXT_COHORT} cohort</p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
            Your launch sequence <span className="text-gradient">starts here</span>
          </h1>
          <p className="mt-4 text-muted-foreground">
            Takes about 10 minutes. Your details help us place you in the right academic pathway.
          </p>
          <ol className="mt-8 hidden space-y-3 lg:block">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-all",
                  i === step
                    ? "border-primary/50 bg-primary/10 text-foreground"
                    : i < step
                      ? "border-border text-foreground"
                      : "border-border text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "grid size-8 place-items-center rounded-full",
                    i < step ? "bg-success text-success-foreground" : i === step ? "bg-saffron text-primary-foreground" : "bg-secondary",
                  )}
                >
                  {i < step ? <Check className="size-4" /> : <s.icon className="size-4" />}
                </span>
                {s.title}
              </li>
            ))}
          </ol>
          <div className="mt-6 hidden rounded-2xl border border-accent/30 bg-accent/5 p-4 text-sm lg:block">
            <p className="flex items-center gap-2 font-semibold text-accent">
              <CalendarDays className="size-4" /> Key dates
            </p>
            <p className="mt-1 text-muted-foreground">Registration open now</p>
            <p className="text-muted-foreground">Classes start {CLASSES_START} · Online</p>
            <p className="text-muted-foreground">One-time registration fee {REGISTRATION_FEE}</p>
          </div>
        </aside>

        <div className="glass rounded-[2rem] p-5 shadow-card sm:p-8">
          {/* Progress */}
          <div>
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold">
                Step {step + 1} of {STEPS.length} · {STEPS[step]?.title}
              </span>
              <span className="font-mono text-xs text-accent">{Math.round(progress)}%</span>
            </div>
            <div
              className="mt-3 h-2 overflow-hidden rounded-full bg-secondary"
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="h-full rounded-full bg-saffron transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8" noValidate>
            {step === 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" error={errors.fullName?.message} className="sm:col-span-2">
                  <Input placeholder="e.g. Ananya Reddy" autoComplete="name" {...register("fullName")} className="h-12" />
                </Field>
                <Field label="Email" error={errors.email?.message}>
                  <Input type="email" placeholder="you@example.com" autoComplete="email" {...register("email")} className="h-12" />
                </Field>
                <Field label="Mobile number" error={errors.phone?.message}>
                  <div className="flex">
                    <span className="grid h-12 place-items-center rounded-l-md border border-r-0 border-input bg-secondary px-3 text-sm text-muted-foreground">
                      +91
                    </span>
                    <Input
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="98765 43210"
                      autoComplete="tel-national"
                      {...register("phone")}
                      className="h-12 rounded-l-none"
                    />
                  </div>
                </Field>
                <Field label="City" error={errors.city?.message} className="sm:col-span-2">
                  <Input placeholder="e.g. Pune" autoComplete="address-level2" {...register("city")} className="h-12" />
                </Field>
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Highest qualification" error={errors.qualification?.message} className="sm:col-span-2">
                  <select
                    {...register("qualification")}
                    defaultValue=""
                    className="h-12 w-full rounded-md border border-input bg-transparent px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <option value="" disabled className="bg-surface">
                      Select qualification
                    </option>
                    {qualifications.map((q) => (
                      <option key={q} value={q} className="bg-surface">
                        {q}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="College / school" error={errors.institution?.message} className="sm:col-span-2">
                  <Input placeholder="e.g. NIT Warangal" {...register("institution")} className="h-12" />
                </Field>
                <Field label="Branch / stream" error={errors.stream?.message}>
                  <Input placeholder="e.g. Electronics & Communication" {...register("stream")} className="h-12" />
                </Field>
                <Field label="Graduation year" error={errors.graduationYear?.message}>
                  <Input inputMode="numeric" placeholder="e.g. 2027" maxLength={4} {...register("graduationYear")} className="h-12" />
                </Field>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-7">
                <div>
                  <Label className="text-sm font-semibold">Programme</Label>
                  {programs.length === 0 && (
                    <div className="mt-3 flex items-start gap-3 rounded-2xl border border-accent/40 bg-accent/5 p-4">
                      <Rocket className="mt-0.5 size-5 shrink-0 text-accent" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Programmes are being announced soon.</span>{" "}
                        Submit your application now and we'll share the programme list with you.
                      </p>
                    </div>
                  )}
                  <div className="mt-3 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Programme">
                    {programs.map((p) => {
                      const active = selectedTrack === p.id;
                      return (
                        <button
                          type="button"
                          key={p.id}
                          role="radio"
                          aria-checked={active}
                          onClick={() => setValue("track", p.id, { shouldValidate: true })}
                          className={cn(
                            "flex items-start gap-3 rounded-2xl border p-4 text-left transition-all",
                            active ? "border-primary bg-primary/10 shadow-saffron" : "border-border hover:border-accent/40",
                          )}
                        >
                          <span
                            className={cn(
                              "grid size-10 shrink-0 place-items-center rounded-xl",
                              active ? "bg-saffron text-primary-foreground" : "bg-accent/10 text-accent",
                            )}
                          >
                            <Rocket className="size-5" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold leading-snug">{p.title}</span>
                            <span className="mt-1 block font-mono text-[11px] text-muted-foreground">
                              {p.abbreviation} · {p.duration} · {p.mode}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <ErrorText message={errors.track?.message} />
                </div>
                <div>
                  <Label className="text-sm font-semibold">Preferred batch timing</Label>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Batch timing">
                    {(
                      [
                        ["weekday-evening", "Weekday evenings", "Mon–Fri · 7–9:30 PM IST"],
                        ["weekend", "Weekends", "Sat–Sun · 10 AM–4 PM IST"],
                      ] as const
                    ).map(([value, label, sub]) => (
                      <button
                        type="button"
                        key={value}
                        role="radio"
                        aria-checked={batch === value}
                        onClick={() => setValue("batch", value, { shouldValidate: true })}
                        className={cn(
                          "rounded-2xl border p-4 text-left transition-all",
                          batch === value ? "border-accent bg-accent/10" : "border-border hover:border-accent/40",
                        )}
                      >
                        <span className="block text-sm font-semibold">{label}</span>
                        <span className="mt-1 block text-xs text-muted-foreground">{sub}</span>
                      </button>
                    ))}
                  </div>
                  <ErrorText message={errors.batch?.message} />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <Field label="Why do you want a career in space-tech?" error={errors.motivation?.message}>
                  <Textarea
                    rows={6}
                    placeholder="Tell us what sparked your interest, what you'd love to build, and where you see yourself in 3 years."
                    {...register("motivation")}
                  />
                  <p className={cn("mt-1.5 text-right font-mono text-xs", motivationLength >= 80 ? "text-success" : "text-muted-foreground")}>
                    {motivationLength}/80 min
                  </p>
                </Field>
                <Field label="How did you hear about us?" error={errors.heardFrom?.message}>
                  <select
                    {...register("heardFrom")}
                    defaultValue=""
                    className="h-12 w-full rounded-md border border-input bg-transparent px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <option value="" disabled className="bg-surface">
                      Select an option
                    </option>
                    {heardFrom.map((h) => (
                      <option key={h} value={h} className="bg-surface">
                        {h}
                      </option>
                    ))}
                  </select>
                </Field>
                <div>
                  <Controller
                    control={control}
                    name="consent"
                    render={({ field }) => (
                      <label className="flex cursor-pointer items-start gap-3 text-sm text-muted-foreground">
                        <Checkbox
                          checked={field.value === true}
                          onCheckedChange={(c) => field.onChange(c === true)}
                          onBlur={field.onBlur}
                          className="mt-0.5"
                        />
                        I agree to be contacted by Bharat Space School (Astrovate Space) on email, phone and
                        WhatsApp about my application and the BSSTI programme.
                      </label>
                    )}
                  />
                  <ErrorText message={errors.consent?.message} />
                </div>
              </div>
            )}

            <div className="mt-10 flex items-center justify-between gap-3 border-t border-border pt-6">
              <Button
                type="button"
                variant="ghost"
                size="pill"
                onClick={() => {
                  setStep((s) => Math.max(0, s - 1));
                  scrollTop();
                }}
                className={cn(step === 0 && "invisible")}
              >
                <ArrowLeft /> Back
              </Button>
              {step < STEPS.length - 1 ? (
                <Button type="button" variant="hero" size="xl" onClick={next}>
                  Continue <ArrowRight />
                </Button>
              ) : (
                <Button type="submit" variant="hero" size="xl" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting…" : "Submit application"} <Rocket />
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string | undefined;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <Label className="mb-2 block text-sm font-semibold">{label}</Label>
      {children}
      <ErrorText message={error} />
    </div>
  );
}

function ErrorText({ message }: { message?: string | undefined }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-sm text-destructive">
      {message}
    </p>
  );
}

function SuccessScreen({ id, name, email, track, utr }: { id: string; name: string; email: string; track: string; utr?: string }) {
  const nextSteps = [
    { icon: Mail, title: "Check your inbox", text: `We've sent a confirmation to ${email}. Add us to your contacts so you don't miss updates.` },
    { icon: ClipboardCheck, title: "Payment verification", text: `Your ${REGISTRATION_FEE} payment reference is with our team. We match it against our bank statement and confirm your seat by email within 24–48 hours.` },
    { icon: CheckCircle2, title: "Verification", text: "The programme team verifies your details and confirms your seat and academic pathway." },
    { icon: Rocket, title: "Classes begin", text: `${NEXT_COHORT} starts on ${CLASSES_START} · Online · 3 months.` },
  ];
  const calendarUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent("BSSTI 2027 – Classes begin") +
    "&dates=20270201/20270202&details=" +
    encodeURIComponent("Bharat Space Science & Technology Internship, Batch 01. Online. Session timings will be shared by email.");

  return (
    <section className="hero-beam overflow-hidden">
      <div className="relative mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:py-24">
        <div className="reveal mx-auto grid size-20 place-items-center rounded-full bg-success/15 text-success">
          <CheckCircle2 className="size-10" />
        </div>
        <p className="eyebrow mt-8">Registration submitted</p>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">
          You're on the launch pad, <span className="text-gradient">{name}!</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          Your application for <span className="font-semibold text-foreground">{track}</span> is in. Your
          application ID is <span className="font-mono text-accent">{id}</span>.
          {utr && <> Payment reference (UTR) <span className="font-mono text-accent">{utr}</span> — pending verification.</>}
        </p>

        <div className="mt-10 rounded-3xl border border-primary/40 bg-primary/10 p-6 text-left sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Classes begin</p>
            <p className="mt-2 font-display text-2xl font-bold">{CLASSES_START}</p>
            <p className="mt-1 text-sm text-muted-foreground">Online · 3 months</p>
          </div>
          <Button asChild variant="hero" size="pill" className="mt-5 sm:mt-0">
            <a href={calendarUrl} target="_blank" rel="noreferrer">
              <CalendarDays /> Add to calendar
            </a>
          </Button>
        </div>

        <ol className="mt-10 space-y-4 text-left">
          {nextSteps.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-2xl border border-border bg-card-gradient p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                <s.icon className="size-5" />
              </span>
              <div>
                <p className="font-semibold">
                  <span className="mr-2 font-mono text-xs text-primary">0{i + 1}</span>
                  {s.title}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="orbit" size="xl">
            <Link to="/programs">See programmes</Link>
          </Button>
          <Button asChild variant="glass" size="xl">
            <Link to="/">Back to home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function RegistrationClosed() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
        <div className="relative">
          <span className="grid size-24 place-items-center rounded-3xl border border-border bg-secondary/60 text-foreground shadow-card">
            <CalendarClock className="size-12" />
          </span>
          <span className="absolute -bottom-2 -right-3 grid size-10 place-items-center rounded-full bg-primary font-display text-xl font-extrabold text-primary-foreground shadow-saffron">
            !
          </span>
        </div>
        <h1 className="mt-8 text-2xl font-bold sm:text-3xl">Registration Not Open Yet</h1>
        <p className="mt-3 text-base text-muted-foreground sm:text-lg">
          We're sorry! Registration for {NEXT_COHORT} is not open at this time.
        </p>
        <span className="mt-8 inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm">
          <Sparkles className="size-4 text-primary" /> What You Can Do.
        </span>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Registration opens on <span className="font-semibold text-foreground">{REGISTRATION_OPENS}</span>. Classes start{" "}
          {CLASSES_START} · Fee {REGISTRATION_FEE}.
          <br />
          Join our WhatsApp community to get notified the moment it opens.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="hero" size="pill">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              Get notified on WhatsApp <ArrowRight />
            </a>
          </Button>
          <Button asChild variant="glass" size="pill">
            <Link to="/bssti">Learn about BSSTI</Link>
          </Button>
        </div>
        <p className="mt-12 font-display text-sm font-bold tracking-wide text-muted-foreground">Bharat Space School</p>
      </div>
    </section>
  );
}
