import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { ArrowRight, Copy, Loader2, ShieldCheck, Smartphone } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  PAYEE_NAME,
  PAYEE_SUBTITLE,
  REGISTRATION_AMOUNT,
  REGISTRATION_BASE_AMOUNT,
  REGISTRATION_GST_AMOUNT,
  UPI_ID,
  isValidUtr,
  upiPayLink,
} from "@/lib/upi";
import { NEXT_COHORT } from "@/data/site";
import { submitPaymentReference } from "@/lib/registrations.functions";

export function PaymentScreen({
  id,
  name,
  email,
  onPaid,
}: {
  id: string;
  name: string;
  email: string;
  onPaid: (utr: string) => void;
}) {
  const link = upiPayLink(id);
  const saveReference = useServerFn(submitPaymentReference);
  const [utr, setUtr] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);

  const submit = async () => {
    if (!isValidUtr(utr)) {
      setError("Enter the 12-digit UTR / transaction ID shown in your UPI app after paying.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await saveReference({ data: { applicationId: id, email, utr: utr.trim() } });
      onPaid(utr.trim());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We couldn't save your payment reference. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="eyebrow text-center">Step 2 · Secure your seat</p>
      <div className="mt-5 rounded-[2rem] border border-border bg-card p-6 text-center shadow-card sm:p-8">
        <h1 className="text-2xl font-extrabold tracking-wide">{PAYEE_NAME}</h1>
        <p className="mt-1 text-sm text-primary">( {PAYEE_SUBTITLE} )</p>
        <p className="mt-4 text-sm text-muted-foreground">Hi {name}, pay the one-time fee for {NEXT_COHORT}</p>
        <div className="mx-auto mt-5 w-fit rounded-2xl bg-primary/5 px-6 py-4">
          <p className="text-sm text-muted-foreground">₹{REGISTRATION_BASE_AMOUNT.toLocaleString("en-IN")} + ₹{REGISTRATION_GST_AMOUNT} GST (18%)</p>
          <p className="mt-1 text-5xl font-extrabold text-primary">₹{REGISTRATION_AMOUNT.toLocaleString("en-IN")}</p>
          <p className="mt-1 text-xs font-semibold text-muted-foreground">Total payable · no other charges</p>
        </div>

        <div className="mx-auto mt-6 w-fit rounded-3xl border border-border bg-secondary/50 p-4">
          <div className="rounded-2xl bg-logo-tile p-3">
            <QRCodeSVG value={link} size={208} level="H" bgColor="transparent" fgColor="hsl(0 0% 4%)" />
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Scan with any UPI app — GPay, PhonePe, Paytm, BHIM</p>

        <Button asChild variant="hero" size="pill" className="mt-5 w-full sm:hidden">
          <a href={link}><Smartphone /> Pay ₹{REGISTRATION_AMOUNT.toLocaleString("en-IN")} with UPI app</a>
        </Button>

        <button
          type="button"
          onClick={() => { void navigator.clipboard.writeText(UPI_ID); setCopied(true); }}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 font-mono text-xs text-muted-foreground"
        >
          <Copy className="size-3.5" /> {copied ? "UPI ID copied" : "Copy UPI ID"}
        </button>
      </div>

      <div className="mt-5 rounded-[2rem] border border-border bg-card p-6 shadow-card">
        <p className="font-semibold">After paying, enter your UTR number</p>
        <p className="mt-1 text-sm text-muted-foreground">Find the 12-digit UTR / UPI reference number in your payment app's receipt.</p>
        <Input
          inputMode="numeric"
          maxLength={12}
          value={utr}
          onChange={(e) => { setUtr(e.target.value.replace(/\D/g, "")); setError(""); }}
          placeholder="e.g. 412345678901"
          className="mt-4 h-12 font-mono tracking-widest"
          aria-label="UTR number"
        />
        {error && <p role="alert" className="mt-1.5 text-sm text-destructive">{error}</p>}
        <Button variant="hero" size="pill" className="mt-4 w-full" onClick={submit} disabled={saving}>
          {saving ? <Loader2 className="animate-spin" /> : null}
          {saving ? "Saving reference…" : "I've paid — submit"} {!saving && <ArrowRight />}
        </Button>
        <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" />
          Your seat is confirmed only after our team matches this UTR with the received payment. Application ID: <span className="font-mono text-primary">{id}</span>
        </p>
      </div>
    </div>
  );
}
