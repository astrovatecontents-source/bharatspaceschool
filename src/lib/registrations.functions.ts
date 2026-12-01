import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { applicationSchema } from "@/lib/application-schema";

const MARKSHEET_BUCKET = "registration-documents";
const MAX_PDF_BYTES = 10 * 1024 * 1024;

function requiredText(data: FormData, key: string): string {
  const value = data.get(key);
  return typeof value === "string" ? value : "";
}

async function validatePdf(value: FormDataEntryValue | null, label: string): Promise<File> {
  if (!(value instanceof File) || value.size === 0) {
    throw new Error(`Upload your ${label} marksheet as a PDF.`);
  }
  if (value.size > MAX_PDF_BYTES || value.type !== "application/pdf") {
    throw new Error(`${label} marksheet must be a PDF no larger than 10 MB.`);
  }
  const signature = new Uint8Array(await value.slice(0, 5).arrayBuffer());
  if (String.fromCharCode(...signature) !== "%PDF-") {
    throw new Error(`${label} marksheet is not a valid PDF file.`);
  }
  return value;
}

export const submitRegistration = createServerFn({ method: "POST" })
  .inputValidator((data: FormData) => {
    if (!(data instanceof FormData)) throw new Error("Invalid registration submission.");
    return data;
  })
  .handler(async ({ data }) => {
    const parsed = applicationSchema.safeParse({
      fullName: requiredText(data, "fullName"),
      email: requiredText(data, "email"),
      phone: requiredText(data, "phone"),
      city: requiredText(data, "city"),
      qualification: requiredText(data, "qualification"),
      institution: requiredText(data, "institution"),
      stream: requiredText(data, "stream"),
      graduationYear: requiredText(data, "graduationYear"),
      track: requiredText(data, "track"),
      batch: requiredText(data, "batch"),
      motivation: requiredText(data, "motivation"),
      heardFrom: requiredText(data, "heardFrom"),
      consent: requiredText(data, "consent") === "true",
    });
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0]?.message ?? "Please check your application details.");
    }

    const [class10, class12] = await Promise.all([
      validatePdf(data.get("class10Marksheet"), "Class 10"),
      validatePdf(data.get("class12Marksheet"), "Class 12"),
    ]);
    const values = parsed.data;
    const registrationId = crypto.randomUUID();
    const applicationId = `BSS-27-${Math.floor(100000 + Math.random() * 900000)}`;
    const class10Path = `${registrationId}/class-10.pdf`;
    const class12Path = `${registrationId}/class-12.pdf`;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const class10Upload = await supabaseAdmin.storage
      .from(MARKSHEET_BUCKET)
      .upload(class10Path, class10, { contentType: "application/pdf", upsert: false });
    if (class10Upload.error) {
      console.error("Class 10 marksheet upload failed:", class10Upload.error.message);
      throw new Error("We couldn't upload your Class 10 marksheet. Please try again.");
    }

    const class12Upload = await supabaseAdmin.storage
      .from(MARKSHEET_BUCKET)
      .upload(class12Path, class12, { contentType: "application/pdf", upsert: false });
    if (class12Upload.error) {
      await supabaseAdmin.storage.from(MARKSHEET_BUCKET).remove([class10Path]);
      console.error("Class 12 marksheet upload failed:", class12Upload.error.message);
      throw new Error("We couldn't upload your Class 12 marksheet. Please try again.");
    }

    const { error } = await supabaseAdmin.from("registrations").insert({
      id: registrationId,
      application_id: applicationId,
      full_name: values.fullName,
      email: values.email.toLowerCase(),
      phone: values.phone,
      city: values.city,
      qualification: values.qualification,
      institution: values.institution,
      stream: values.stream,
      graduation_year: values.graduationYear,
      track: values.track,
      batch: values.batch,
      motivation: values.motivation,
      heard_from: values.heardFrom,
      consent: values.consent,
      class_10_marksheet_path: class10Path,
      class_12_marksheet_path: class12Path,
      base_amount: 1500,
      gst_amount: 270,
      total_amount: 1770,
      payment_status: "awaiting_payment",
    });

    if (error) {
      await supabaseAdmin.storage.from(MARKSHEET_BUCKET).remove([class10Path, class12Path]);
      console.error("Registration insert failed:", error.message);
      throw new Error("We couldn't save your registration. Please try again.");
    }

    return {
      id: applicationId,
      name: values.fullName.split(" ")[0] ?? values.fullName,
      email: values.email.toLowerCase(),
      track: values.track === "bssti" ? "Bharat Space Science & Technology Internship" : values.track,
    };
  });

const paymentReferenceSchema = z.object({
  applicationId: z.string().regex(/^BSS-27-\d{6}$/, "Invalid application ID."),
  email: z.string().trim().email().max(120),
  utr: z.string().trim().regex(/^\d{12}$/, "Enter the 12-digit UTR number."),
});

export const submitPaymentReference = createServerFn({ method: "POST" })
  .inputValidator((input: { applicationId: string; email: string; utr: string }) =>
    paymentReferenceSchema.parse(input),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const email = data.email.toLowerCase();
    const { data: registration, error: readError } = await supabaseAdmin
      .from("registrations")
      .select("id, payment_status, utr")
      .eq("application_id", data.applicationId)
      .eq("email", email)
      .maybeSingle();

    if (readError || !registration) {
      throw new Error("We couldn't find this registration. Contact the admissions team for help.");
    }
    if (registration.payment_status !== "awaiting_payment") {
      if (registration.utr === data.utr) return { ok: true };
      throw new Error("A payment reference was already submitted for this registration.");
    }

    const { error } = await supabaseAdmin
      .from("registrations")
      .update({
        utr: data.utr,
        payment_status: "pending_verification",
        updated_at: new Date().toISOString(),
      })
      .eq("id", registration.id)
      .eq("payment_status", "awaiting_payment");
    if (error) {
      console.error("Payment reference update failed:", error.message);
      throw new Error("We couldn't save your payment reference. Please try again.");
    }
    return { ok: true };
  });
