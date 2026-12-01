import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  GraduationCap,
  Loader2,
  Mail,
  Rocket,
  ShieldCheck,
  Sparkles,
  Upload,
  User,
} from "lucide-react";
import logoAsset from "@/assets/brand/bharat-space-school-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  applicationSchema,
  documentsSchema,
  heardFrom,
  qualifications,
  type ApplicationValues,
} from "@/lib/application-schema";
import {
  admissionHighlights,
  admissionProcess,
  bsstiDetails,
  programs,
  NEXT_COHORT,
  REGISTRATION_OPENS,
  CLASSES_START,
  REGISTRATION_FEE,
  WHATSAPP_LINK,
  CONTACT,
} from "@/data/site";
import { isRegistrationOpen } from "@/lib/registration";
import { cn } from "@/lib/utils";
import { PaymentScreen } from "@/components/site/PaymentScreen";
import { submitRegistration } from "@/lib/registrations.functions";

export const Route = createFileRoute("/apply")({
  validateSearch: (search: Record<string, unknown>): { track?: string } =>
    typeof search["track"] === "string" ? { track: search["track"] } : {},
  head: () => ({
    meta: [
      { title: "Apply for BSSTI 2027 – Batch 01 | Bharat Space School" },
      {
        name: "description",
        content:
          "Apply for BSSTI 2027 with your Class 10 and Class 12 marksheets. Total fee ₹1,770 including GST; classes start 1 February 2027.",
      },
      { property: "og:title", content: "BSSTI 2027 Admissions Portal | Bharat Space School" },
      {
        property: "og:description",
        content: "Submit your BSSTI application, upload both marksheets and secure your seat for ₹1,770 including GST.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ApplyPage,
});

const programme = programs.find((item) => item.id === "bssti");
const processIcons = [FileText, Upload, ShieldCheck] as const;
const highlightIcons = [CalendarDays, GraduationCap, Rocket, BookOpen] as const;
const portalStages = ["Submit Application", "Secure Seat", "Complete Admission", "Join Program"] as const;

type SubmittedRegistration = {
  id: string;
  name: string;
  email: string;
  track: string;
  utr: string | null;
};

type DocumentErrors = {
  class10: string | undefined;
  class12: string | undefined;
};

function ApplyPage() {
  const { track: initialTrack } = Route.useSearch();
  const validTrack = programs.some((p) => p.id === initialTrack) ? initialTrack : undefined;
  const [submitted, setSubmitted] = useState<SubmittedRegistration | null>(null);
  const [class10File, setClass10File] = useState<File>();
  const [class12File, setClass12File] = useState<File>();
  const [documentErrors, setDocumentErrors] = useState<DocumentErrors>({ class10: undefined, class12: undefined });
  const [submitError, setSubmitError] = useState("");
  const runRegistration = useServerFn(submitRegistration);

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
      track: validTrack ?? "bssti",
    },
  });
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = form;

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const batch = watch("batch");
  const motivationLength = watch("motivation")?.length ?? 0;

  const onSubmit = async (values: ApplicationValues) => {
    setSubmitError("");
    const documents = documentsSchema.safeParse({
      class10Marksheet: class10File,
      class12Marksheet: class12File,
    });
    if (!documents.success) {
      const nextErrors: DocumentErrors = { class10: undefined, class12: undefined };
      for (const issue of documents.error.issues) {
        if (issue.path[0] === "class10Marksheet") nextErrors.class10 = issue.message;
        if (issue.path[0] === "class12Marksheet") nextErrors.class12 = issue.message;
      }
      setDocumentErrors(nextErrors);
      document.getElementById("marksheet-documents")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setDocumentErrors({ class10: undefined, class12: undefined });

    const payload = new FormData();
    Object.entries(values).forEach(([key, value]) => payload.append(key, String(value)));
    payload.append("class10Marksheet", class10File as File);
    payload.append("class12Marksheet", class12File as File);

    try {
      const result = await runRegistration({ data: payload });
      setSubmitted({ ...result, utr: null });
      scrollTop();
    } catch (cause) {
      setSubmitError(cause instanceof Error ? cause.message : "We couldn't submit your application. Please try again.");
    }
  };

  if (!isRegistrationOpen()) {
    return <AdmissionsShell stage={1}><RegistrationClosed /></AdmissionsShell>;
  }

  return (
    <AdmissionsShell stage={submitted ? 2 : 1}>
      {submitted?.utr ? (
        <SuccessScreen {...submitted} utr={submitted.utr} />
      ) : submitted ? (
        <PaymentScreen
          id={submitted.id}
          name={submitted.name}
          email={submitted.email}
          onPaid={(utr) => {
            setSubmitted({ ...submitted, utr });
            scrollTop();
          }}
        />
      ) : (
        <main className="mx-auto grid max-w-[1500px] gap-7 px-4 py-8 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:px-10 lg:py-10">
          <div className="space-y-6">
            <section className="rounded-[2rem] border border-border bg-card p-5 shadow-card sm:p-7">
              <p className="admissions-label">Programme highlights</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {admissionHighlights.map((item, index) => {
                  const Icon = highlightIcons[index] ?? Sparkles;
                  return (
                    <article key={item.title} className="rounded-2xl bg-secondary/65 p-3">
                      <div className="flex items-center gap-3">
                        <div className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                          <img src={item.image} alt="" className="size-full object-cover" />
                          <span className="absolute inset-0 grid place-items-center bg-background/25 text-primary-foreground">
                            <Icon className="size-6 drop-shadow" />
                          </span>
                        </div>
                        <div>
                          <h2 className="text-base font-bold leading-snug">{item.title}</h2>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.text}</p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="rounded-[2rem] border border-border bg-card p-5 shadow-card sm:p-7">
              <p className="admissions-label">Educational collaborators</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {programme?.collaborators.map((collaborator) => (
                  <div key={collaborator.name} className="flex min-h-28 items-center gap-4 rounded-2xl border border-border p-4">
                    <img src={collaborator.logo} alt={`${collaborator.shortName} logo`} className="h-16 w-20 object-contain" />
                    <div>
                      <p className="font-bold leading-snug">{collaborator.shortName}</p>
                      <p className="mt-1 text-xs text-muted-foreground">Educational collaboration</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Collaboration activities remain subject to the relevant written agreements. BSSTI is a Bharat Space School programme.
              </p>
            </section>

            <section className="rounded-[2rem] border border-border bg-card p-5 shadow-card sm:p-7">
              <p className="admissions-label">Common foundation curriculum</p>
              <div className="mt-5 space-y-3">
                {bsstiDetails.foundation.map((module, index) => (
                  <div key={module.code} className="flex items-center gap-4 rounded-2xl bg-secondary/55 p-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 font-mono text-sm font-bold text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-sm font-bold">{module.title}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">{module.code}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-card">
              <div className="bg-primary/5 px-6 py-8 text-center">
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Application Process</h1>
                <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
                  Complete your application and upload your documents to begin your BSSTI journey
                </p>
              </div>
              <div className="space-y-4 p-5 sm:p-6">
                {admissionProcess.map((item, index) => {
                  const Icon = processIcons[index] ?? FileText;
                  return (
                    <article key={item.title} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-card">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                        <Icon className="size-6" />
                      </span>
                      <div>
                        <h2 className="text-lg font-bold leading-snug">{item.title}</h2>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="rounded-[2rem] border border-border bg-card p-5 shadow-card sm:p-7" id="application-form">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="admissions-label">BSSTI 2027 · Batch 01</p>
                  <h2 className="mt-2 text-2xl font-extrabold">Submit Your Application</h2>
                  <p className="mt-2 text-sm text-muted-foreground">All fields are required unless marked otherwise.</p>
                </div>
                <span className="hidden rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success sm:block">Open now</span>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-8" noValidate>
                <FormSection icon={User} title="Personal details">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" error={errors.fullName?.message} className="sm:col-span-2">
                      <Input placeholder="Enter your full name" autoComplete="name" {...register("fullName")} className="h-12" />
                    </Field>
                    <Field label="Email address" error={errors.email?.message}>
                      <Input type="email" placeholder="you@example.com" autoComplete="email" {...register("email")} className="h-12" />
                    </Field>
                    <Field label="Mobile number" error={errors.phone?.message}>
                      <div className="flex">
                        <span className="grid h-12 place-items-center rounded-l-md border border-r-0 border-input bg-secondary px-3 text-sm text-muted-foreground">+91</span>
                        <Input inputMode="numeric" maxLength={10} placeholder="98765 43210" autoComplete="tel-national" {...register("phone")} className="h-12 rounded-l-none" />
                      </div>
                    </Field>
                    <Field label="City" error={errors.city?.message} className="sm:col-span-2">
                      <Input placeholder="Enter your city" autoComplete="address-level2" {...register("city")} className="h-12" />
                    </Field>
                  </div>
                </FormSection>

                <FormSection icon={GraduationCap} title="Education details">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Highest qualification" error={errors.qualification?.message} className="sm:col-span-2">
                      <select {...register("qualification")} defaultValue="" className="h-12 w-full rounded-md border border-input bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                        <option value="" disabled>Select qualification</option>
                        {qualifications.map((qualification) => <option key={qualification} value={qualification}>{qualification}</option>)}
                      </select>
                    </Field>
                    <Field label="College / school" error={errors.institution?.message} className="sm:col-span-2">
                      <Input placeholder="Enter your institution" {...register("institution")} className="h-12" />
                    </Field>
                    <Field label="Branch / stream" error={errors.stream?.message}>
                      <Input placeholder="e.g. Science / ECE" {...register("stream")} className="h-12" />
                    </Field>
                    <Field label="Graduation year" error={errors.graduationYear?.message}>
                      <Input inputMode="numeric" placeholder="e.g. 2027" maxLength={4} {...register("graduationYear")} className="h-12" />
                    </Field>
                  </div>
                </FormSection>

                <FormSection icon={Rocket} title="Programme & preferred timing">
                  <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4">
                    <div className="flex items-start gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"><Rocket className="size-5" /></span>
                      <div>
                        <p className="font-bold leading-snug">Bharat Space Science & Technology Internship</p>
                        <p className="mt-1 text-xs text-muted-foreground">BSSTI · 3 months · Online · Batch 01</p>
                      </div>
                    </div>
                    <input type="hidden" {...register("track")} />
                  </div>
                  <ErrorText message={errors.track?.message} />
                  <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Preferred batch timing">
                    {([
                      ["weekday-evening", "Weekday evenings", "Mon–Fri · 7–9:30 PM IST"],
                      ["weekend", "Weekends", "Sat–Sun · 10 AM–4 PM IST"],
                    ] as const).map(([value, label, sub]) => (
                      <button type="button" key={value} role="radio" aria-checked={batch === value} onClick={() => setValue("batch", value, { shouldValidate: true })} className={cn("rounded-2xl border p-4 text-left transition-all", batch === value ? "border-primary bg-primary/5" : "border-border hover:border-primary/40")}>
                        <span className="block text-sm font-bold">{label}</span>
                        <span className="mt-1 block text-xs text-muted-foreground">{sub}</span>
                      </button>
                    ))}
                  </div>
                  <ErrorText message={errors.batch?.message} />
                </FormSection>

                <FormSection icon={Sparkles} title="Your motivation">
                  <Field label="Why do you want a career in space-tech?" error={errors.motivation?.message}>
                    <Textarea rows={5} placeholder="Tell us what sparked your interest and what you would love to build." {...register("motivation")} />
                    <p className={cn("mt-1.5 text-right font-mono text-xs", motivationLength >= 80 ? "text-success" : "text-muted-foreground")}>{motivationLength}/80 min</p>
                  </Field>
                  <div className="mt-5">
                    <Field label="How did you hear about us?" error={errors.heardFrom?.message}>
                      <select {...register("heardFrom")} defaultValue="" className="h-12 w-full rounded-md border border-input bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                        <option value="" disabled>Select an option</option>
                        {heardFrom.map((source) => <option key={source} value={source}>{source}</option>)}
                      </select>
                    </Field>
                  </div>
                </FormSection>

                <FormSection icon={Upload} title="Marksheet documents">
                  <div id="marksheet-documents" className="scroll-mt-8 space-y-4">
                    <p className="rounded-xl bg-primary/5 p-3 text-sm leading-relaxed text-muted-foreground">
                      Upload your <strong className="text-foreground">Class 10 and Class 12 marksheets</strong>. PDF only, maximum 10 MB each. Files are stored privately.
                    </p>
                    <PdfUpload
                      id="class-10-marksheet"
                      label="Class 10 marksheet (PDF)"
                      file={class10File}
                      error={documentErrors.class10}
                      onChange={(file) => { setClass10File(file); setDocumentErrors((current) => ({ ...current, class10: undefined })); }}
                    />
                    <PdfUpload
                      id="class-12-marksheet"
                      label="Class 12 marksheet (PDF)"
                      file={class12File}
                      error={documentErrors.class12}
                      onChange={(file) => { setClass12File(file); setDocumentErrors((current) => ({ ...current, class12: undefined })); }}
                    />
                  </div>
                </FormSection>

                <div>
                  <Controller
                    control={control}
                    name="consent"
                    render={({ field }) => (
                      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                        <Checkbox checked={field.value === true} onCheckedChange={(checked) => field.onChange(checked === true)} onBlur={field.onBlur} className="mt-0.5" />
                        I agree to be contacted by Bharat Space School (Astrovate Space) on email, phone and WhatsApp about my application and the BSSTI programme. I confirm that my details and documents are accurate.
                      </label>
                    )}
                  />
                  <ErrorText message={errors.consent?.message} />
                </div>

                {submitError && <p role="alert" className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">{submitError}</p>}

                <div className="rounded-2xl bg-secondary/65 p-4 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Registration fee</span><span className="font-semibold">₹1,500</span></div>
                  <div className="mt-2 flex justify-between"><span className="text-muted-foreground">GST (18%)</span><span className="font-semibold">₹270</span></div>
                  <div className="mt-3 flex justify-between border-t border-border pt-3 text-base"><span className="font-bold">Total payable</span><span className="font-extrabold text-primary">₹1,770</span></div>
                </div>

                <Button type="submit" variant="hero" size="lg" className="h-13 w-full rounded-xl text-base" disabled={isSubmitting}>
                  {isSubmitting ? <Loader2 className="animate-spin" /> : <FileCheck2 />}
                  {isSubmitting ? "Uploading & submitting…" : "Submit application & continue to payment"}
                  {!isSubmitting && <ArrowRight />}
                </Button>
              </form>
            </section>
          </div>
        </main>
      )}
    </AdmissionsShell>
  );
}

function AdmissionsShell({ stage, children }: { stage: number; children: ReactNode }) {
  return (
    <div className="admissions-portal min-h-screen bg-background font-sans text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-5 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/" className="admissions-logo-tile flex h-16 items-center rounded-xl px-4" aria-label="Bharat Space School home">
              <img src={logoAsset.url} alt="Bharat Space School" className="h-10 w-auto" />
            </Link>
            <div className="flex items-center gap-3 border-l border-border pl-4">
              {programme?.collaborators.map((collaborator) => (
                <img key={collaborator.name} src={collaborator.logo} alt={`${collaborator.shortName} logo`} className="h-12 w-16 object-contain" />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-5">
            <div>
              <p className="text-lg font-extrabold leading-tight sm:text-xl">Bharat Space Science & Technology Internship</p>
              <p className="mt-1 text-sm text-muted-foreground">Bharat Space School · Admissions Portal</p>
            </div>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary/15 font-bold text-primary">BS</span>
          </div>
        </div>
      </header>

      <nav aria-label="Admission progress" className="border-b border-border bg-card">
        <ol className="mx-auto grid max-w-6xl grid-cols-2 gap-y-5 px-4 py-6 sm:px-6 md:flex md:items-center md:justify-between">
          {portalStages.map((label, index) => {
            const number = index + 1;
            const active = number === stage;
            const complete = number < stage;
            return (
              <li key={label} className="relative flex items-center gap-3 md:flex-1">
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold", active && "bg-primary text-primary-foreground", complete && "bg-success text-success-foreground", !active && !complete && "bg-secondary text-muted-foreground")}>
                  {complete ? <Check className="size-4" /> : number}
                </span>
                <span className={cn("text-sm font-semibold sm:text-base", active ? "text-primary" : "text-muted-foreground")}>{label}</span>
                {number < portalStages.length && <span className="mx-4 hidden h-0.5 min-w-6 flex-1 bg-border md:block" />}
              </li>
            );
          })}
        </ol>
      </nav>

      {children}

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3 px-4 py-7 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
          <p>© 2026 Bharat Space School · Internship & Talent Development Dept., Astrovate Space</p>
          <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 font-medium text-primary"><Mail className="size-4" /> {CONTACT.email}</a>
        </div>
      </footer>
    </div>
  );
}

function FormSection({ icon: Icon, title, children }: { icon: typeof User; title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-border pt-6 first:border-t-0 first:pt-0">
      <legend className="flex items-center gap-2 pr-3 text-base font-extrabold">
        <Icon className="size-5 text-primary" /> {title}
      </legend>
      <div className="mt-5">{children}</div>
    </fieldset>
  );
}

function PdfUpload({ id, label, file, error, onChange }: { id: string; label: string; file: File | undefined; error: string | undefined; onChange: (file?: File) => void }) {
  return (
    <div>
      <Label htmlFor={id} className="mb-2 block text-sm font-semibold">{label} <span className="text-destructive">*</span></Label>
      <label htmlFor={id} className={cn("flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed bg-secondary/35 p-4 transition-colors hover:border-primary hover:bg-primary/5", error ? "border-destructive" : file ? "border-success" : "border-input")}>
        <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", file ? "bg-success/10 text-success" : "bg-primary/10 text-primary")}>
          {file ? <FileCheck2 className="size-5" /> : <Upload className="size-5" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold">{file ? file.name : "Choose PDF or drag it here"}</span>
          <span className="mt-0.5 block text-xs text-muted-foreground">{file ? `${(file.size / 1024 / 1024).toFixed(2)} MB · ready to upload` : "PDF · maximum 10 MB"}</span>
        </span>
        <span className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold">Browse</span>
      </label>
      <input id={id} type="file" accept="application/pdf,.pdf" className="sr-only" onChange={(event) => onChange(event.target.files?.[0])} />
      <ErrorText message={error} />
    </div>
  );
}

function Field({ label, error, className, children }: { label: string; error?: string | undefined; className?: string; children: ReactNode }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 block text-sm font-semibold">{label} <span className="text-destructive">*</span></span>
      {children}
      <ErrorText message={error} />
    </label>
  );
}

function ErrorText({ message }: { message?: string | undefined }) {
  if (!message) return null;
  return <p role="alert" className="mt-1.5 text-sm text-destructive">{message}</p>;
}

function SuccessScreen({ id, name, email, track, utr }: { id: string; name: string; email: string; track: string; utr: string }) {
  const nextSteps = [
    { icon: Mail, title: "Your registered email", text: `${email} is saved with your application. Keep your application ID for future communication.` },
    { icon: ClipboardCheck, title: "Payment verification", text: "Our team will match your UTR with the received payment before confirming your seat." },
    { icon: FileCheck2, title: "Document verification", text: "Your Class 10 and Class 12 marksheets are stored privately for the programme team to review." },
    { icon: Rocket, title: "Classes begin", text: `${NEXT_COHORT} starts on ${CLASSES_START} · Online · 3 months.` },
  ];
  const calendarUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent("BSSTI 2027 – Classes begin") + "&dates=20270201/20270202&details=" + encodeURIComponent("Bharat Space Science & Technology Internship, Batch 01. Online. Session timings will be shared by email.");

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 sm:py-16">
      <div className="mx-auto grid size-20 place-items-center rounded-full bg-success/15 text-success"><CheckCircle2 className="size-10" /></div>
      <p className="eyebrow mt-7">Application & payment reference submitted</p>
      <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">Thank you, {name}!</h1>
      <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">
        Your application for <span className="font-semibold text-foreground">{track}</span> is saved. Application ID: <span className="font-mono font-semibold text-primary">{id}</span>. Payment UTR: <span className="font-mono font-semibold text-primary">{utr}</span>.
      </p>
      <div className="mt-8 rounded-2xl border border-primary/30 bg-primary/5 p-5 text-left sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Classes begin</p>
          <p className="mt-2 text-2xl font-extrabold">{CLASSES_START}</p>
          <p className="mt-1 text-sm text-muted-foreground">Online · 3 months · Payment reference pending verification</p>
        </div>
        <Button asChild variant="hero" size="pill" className="mt-5 sm:mt-0"><a href={calendarUrl} target="_blank" rel="noreferrer"><CalendarDays /> Add to calendar</a></Button>
      </div>
      <ol className="mt-8 space-y-4 text-left">
        {nextSteps.map((item, index) => (
          <li key={item.title} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-card">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><item.icon className="size-5" /></span>
            <div>
              <p className="font-bold"><span className="mr-2 font-mono text-xs text-primary">0{index + 1}</span>{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button asChild variant="outline" size="lg"><Link to="/bssti">View programme details</Link></Button>
        <Button asChild variant="hero" size="lg"><Link to="/">Back to home</Link></Button>
      </div>
    </div>
  );
}

function RegistrationClosed() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <span className="grid size-24 place-items-center rounded-3xl border border-border bg-secondary/60 text-foreground shadow-card"><CalendarClock className="size-12" /></span>
      <h1 className="mt-8 text-2xl font-extrabold sm:text-3xl">Registration Not Open Yet</h1>
      <p className="mt-3 text-muted-foreground">Registration for {NEXT_COHORT} is not open at this time.</p>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Registration opens on <span className="font-semibold text-foreground">{REGISTRATION_OPENS}</span>. Classes start {CLASSES_START} · Fee {REGISTRATION_FEE}.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button asChild variant="hero" size="pill"><a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">Get notified on WhatsApp <ArrowRight /></a></Button>
        <Button asChild variant="outline" size="pill"><Link to="/bssti">Learn about BSSTI</Link></Button>
      </div>
    </div>
  );
}
