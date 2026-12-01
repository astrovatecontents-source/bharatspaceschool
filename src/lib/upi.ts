/** UPI payment details for the BSSTI registration fee. The payer only sees the name below, never the wallet app. */
export const UPI_ID = "bishnuastrovatespace@fam";
export const PAYEE_NAME = "BHARAT SPACE SCHOOL";
export const PAYEE_SUBTITLE = "IIT Hyderabad · IIST Thiruvananthapuram";
/** The only charge: ₹1,500 registration plus 18% GST. */
export const REGISTRATION_BASE_AMOUNT = 1500;
export const REGISTRATION_GST_RATE = 0.18;
export const REGISTRATION_GST_AMOUNT = Math.round(REGISTRATION_BASE_AMOUNT * REGISTRATION_GST_RATE);
export const REGISTRATION_AMOUNT = REGISTRATION_BASE_AMOUNT + REGISTRATION_GST_AMOUNT;

export function upiPayLink(applicationId: string): string {
  const params = new URLSearchParams({
    pa: UPI_ID,
    pn: PAYEE_NAME,
    am: REGISTRATION_AMOUNT.toFixed(2),
    cu: "INR",
    tn: `BSSTI Registration ${applicationId}`,
  });
  return `upi://pay?${params.toString()}`;
}

/** A UPI transaction reference (UTR) is exactly 12 digits. */
export function isValidUtr(utr: string): boolean {
  return /^\d{12}$/.test(utr.trim());
}
