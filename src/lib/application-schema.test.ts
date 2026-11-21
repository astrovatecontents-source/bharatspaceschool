import { describe, expect, it } from "vitest";
import { personalSchema, motivationSchema } from "./application-schema";

const validPersonal = { fullName: "Ananya Reddy", email: "ananya@example.com", phone: "9876543210", city: "Warangal" };

describe("application form rules", () => {
  it("accepts a valid 10-digit Indian mobile number", () => {
    expect(personalSchema.safeParse(validPersonal).success).toBe(true);
  });

  it("rejects a mobile number that is not 10 digits starting 6-9", () => {
    expect(personalSchema.safeParse({ ...validPersonal, phone: "12345" }).success).toBe(false);
    expect(personalSchema.safeParse({ ...validPersonal, phone: "5876543210" }).success).toBe(false);
  });

  it("requires a motivation of at least 80 characters", () => {
    const base = { heardFrom: "Instagram", consent: true } as const;
    expect(motivationSchema.safeParse({ ...base, motivation: "I love space." }).success).toBe(false);
    expect(motivationSchema.safeParse({ ...base, motivation: "x".repeat(80) }).success).toBe(true);
  });

  it("requires consent to submit", () => {
    expect(
      motivationSchema.safeParse({ motivation: "x".repeat(100), heardFrom: "Instagram", consent: false }).success,
    ).toBe(false);
  });
});
