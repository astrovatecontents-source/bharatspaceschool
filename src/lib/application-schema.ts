import { z } from "zod";

export const qualifications = [
  "Class 12 / Diploma",
  "B.Tech / B.E. (pursuing)",
  "B.Tech / B.E. (completed)",
  "B.Sc / BCA (pursuing or completed)",
  "M.Tech / M.Sc / MCA",
  "Other",
] as const;

export const heardFrom = ["Instagram", "LinkedIn", "YouTube", "Friend or senior", "College TPO", "Other"] as const;

const currentYear = 2026;

export const personalSchema = z.object({
  fullName: z.string().trim().min(3, "Please enter your full name").max(80, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  city: z.string().trim().min(2, "Enter your city").max(60),
});

export const educationSchema = z.object({
  qualification: z.enum(qualifications, { errorMap: () => ({ message: "Select your qualification" }) }),
  institution: z.string().trim().min(3, "Enter your college or school").max(120),
  stream: z.string().trim().min(2, "Enter your branch or stream").max(60),
  graduationYear: z.coerce
    .number({ invalid_type_error: "Enter a year" })
    .int()
    .min(currentYear - 15, "Enter a year from 2011 onwards")
    .max(currentYear + 5, "Enter a year up to 2031"),
});

export const trackSchema = z.object({
  track: z.string().min(1, "Choose a programme to continue"),
  batch: z.enum(["weekday-evening", "weekend"], {
    errorMap: () => ({ message: "Choose a batch timing" }),
  }),
});

export const motivationSchema = z.object({
  motivation: z
    .string()
    .trim()
    .min(80, "Tell us a little more — at least 80 characters")
    .max(1200, "Please keep it under 1200 characters"),
  heardFrom: z.enum(heardFrom, { errorMap: () => ({ message: "Let us know how you found us" }) }),
  consent: z.literal(true, { errorMap: () => ({ message: "Please accept to continue" }) }),
});

export const applicationSchema = personalSchema
  .merge(educationSchema)
  .merge(trackSchema)
  .merge(motivationSchema);

export const MAX_MARKSHEET_BYTES = 10 * 1024 * 1024;

export const marksheetSchema = z
  .custom<File>((value) => typeof File !== "undefined" && value instanceof File, "Choose a PDF file")
  .refine((file) => file.type === "application/pdf", "Only PDF files are accepted")
  .refine((file) => file.size > 0, "The selected PDF is empty")
  .refine((file) => file.size <= MAX_MARKSHEET_BYTES, "PDF must be 10 MB or smaller");

export const documentsSchema = z.object({
  class10Marksheet: marksheetSchema,
  class12Marksheet: marksheetSchema,
});

export type ApplicationValues = z.infer<typeof applicationSchema>;
export type ApplicationInput = z.input<typeof applicationSchema>;

export const stepFields = [
  ["fullName", "email", "phone", "city"],
  ["qualification", "institution", "stream", "graduationYear"],
  ["track", "batch"],
  ["motivation", "heardFrom", "consent"],
] as const satisfies readonly (readonly (keyof ApplicationValues)[])[];
