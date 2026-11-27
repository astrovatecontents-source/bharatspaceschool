/** BSSTI 2027 – Batch 01 registration is open from this moment (opened 27 Nov 2026). */
export const REGISTRATION_OPENS_AT = "2026-11-27T00:00:00+05:30";

export function isRegistrationOpen(now: Date = new Date()): boolean {
  return now.getTime() >= new Date(REGISTRATION_OPENS_AT).getTime();
}
