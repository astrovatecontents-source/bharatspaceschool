/** BSSTI 2027 – Batch 01 registration opens at midnight IST on 1 Dec 2026. */
export const REGISTRATION_OPENS_AT = "2026-12-01T00:00:00+05:30";

export function isRegistrationOpen(now: Date = new Date()): boolean {
  return now.getTime() >= new Date(REGISTRATION_OPENS_AT).getTime();
}
