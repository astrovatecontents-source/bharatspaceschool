import { describe, expect, it } from "vitest";
import { isRegistrationOpen } from "./registration";

describe("BSSTI registration window", () => {
  it("was closed before 1 December 2026 (IST)", () => {
    expect(isRegistrationOpen(new Date("2026-11-30T23:59:00+05:30"))).toBe(false);
  });
  it("is open from 1 December 2026 IST", () => {
    expect(isRegistrationOpen(new Date("2026-12-01T00:00:00+05:30"))).toBe(true);
    expect(isRegistrationOpen(new Date("2026-12-08T10:00:00+05:30"))).toBe(true);
  });
});
