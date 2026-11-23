/** BSSTI 2027 – Batch 01 registration opens at midnight IST on this date. */
export const REGISTRATION_OPENS_AT = "2026-12-01T00:00:00+05:30";

export function isRegistrationOpen(now: Date = new Date()): boolean {
  return now.getTime() >= new Date(REGISTRATION_OPENS_AT).getTime();
}
