/** UPI payment details for the BSSTI registration fee. The payer only sees the name below, never the wallet app. */
export const UPI_ID = "bishnuastrovatespace@fam";
export const PAYEE_NAME = "BHARAT SPACE SCHOOL";
export const PAYEE_SUBTITLE = "IIT Hyderabad · IIST Thiruvananthapuram";
/** The only amount ever charged: the one-time BSSTI registration fee. */
export const REGISTRATION_AMOUNT = 1499;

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
