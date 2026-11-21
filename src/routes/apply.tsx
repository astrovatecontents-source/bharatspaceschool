import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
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
import { programs, SCHOLARSHIP_TEST_DATE, NEXT_COHORT } from "@/data/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/apply")({
  validateSearch: (search: Record<string, unknown>): { track?: string } =>
    typeof search["track"] === "string" ? { track: search["track"] } : {},
  head: () => ({
    meta: [
      { title: "Apply — January 2027 Cohort | Bharat Space School" },
      {
        name: "description",
        content:
          "Apply to Bharat Space School in 10 minutes. Free scholarship test on 13 December 2026 with up to 100% fee waiver.",
      },
      { property: "og:title", content: "Apply to Bharat Space School" },
      {
        property: "og:description",
        content: "Start your space-tech career. Free to apply, free scholarship test, limited seats.",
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
  const [submitted, setSubmitted] = useState<{ id: string; name: string; email: string; track: string } | null>(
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

  if (submitted) return <SuccessScreen {...submitted} />;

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
            Takes about 10 minutes. Free to apply. Your details help us match you to the right track and
            scholarship slot.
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
              <CalendarDays className="size-4" /> Scholarship test
            </p>
            <p className="mt-1 text-muted-foreground">{SCHOLARSHIP_TEST_DATE} · Online · 90 minutes</p>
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
                        Submit your application now and we'll share the programme list with you to choose from
                        before the scholarship test.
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
                        WhatsApp about my application and the scholarship test.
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

function SuccessScreen({ id, name, email, track }: { id: string; name: string; email: string; track: string }) {
  const nextSteps = [
    { icon: Mail, title: "Check your inbox", text: `We've sent a confirmation to ${email}. Add us to your contacts so you don't miss updates.` },
    { icon: ClipboardCheck, title: "Book your test slot", text: "Within 24 hours you'll get a link to choose your scholarship test slot and a free practice paper." },
    { icon: CalendarDays, title: "Take the scholarship test", text: `${SCHOLARSHIP_TEST_DATE} · Online · 90 minutes · Aptitude, maths & logical reasoning.` },
    { icon: Rocket, title: "Get your offer", text: `Results within 5 days, with your scholarship and a counselling call before the ${NEXT_COHORT} cohort starts.` },
  ];
  const calendarUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent("Bharat Space School — Scholarship Test") +
    "&dates=20261213T043000Z/20261213T060000Z&details=" +
    encodeURIComponent("Online scholarship test. Your slot link will arrive by email.");

  return (
    <section className="hero-beam overflow-hidden">
      <div className="relative mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:py-24">
        <div className="reveal mx-auto grid size-20 place-items-center rounded-full bg-success/15 text-success">
          <CheckCircle2 className="size-10" />
        </div>
        <p className="eyebrow mt-8">Application received</p>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">
          You're on the launch pad, <span className="text-gradient">{name}!</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          Your application for <span className="font-semibold text-foreground">{track}</span> is in. Your
          application ID is <span className="font-mono text-accent">{id}</span>.
        </p>

        <div className="mt-10 rounded-3xl border border-primary/40 bg-primary/10 p-6 text-left sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Scholarship test date</p>
            <p className="mt-2 font-display text-2xl font-bold">{SCHOLARSHIP_TEST_DATE}</p>
            <p className="mt-1 text-sm text-muted-foreground">Online · 10:00 AM – 11:30 AM IST</p>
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
