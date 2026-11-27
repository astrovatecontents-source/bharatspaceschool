import { describe, expect, it } from "vitest";
import { isValidUtr, upiPayLink } from "./upi";

describe("BSSTI UPI payment", () => {
  it("always charges exactly ₹1,499 in INR", () => {
    const p = new URL(upiPayLink("BSS-27-123456").replace("upi://", "https://x/")).searchParams;
    expect(p.get("am")).toBe("1499.00");
    expect(p.get("cu")).toBe("INR");
  });
  it("shows Bharat Space School as the payee", () => {
    const p = new URL(upiPayLink("X").replace("upi://", "https://x/")).searchParams;
    expect(p.get("pn")).toBe("BHARAT SPACE SCHOOL");
    expect(p.get("pa")).toBe("bishnuastrovatespace@fam");
  });
  it("accepts only 12-digit UTR numbers", () => {
    expect(isValidUtr("412345678901")).toBe(true);
    expect(isValidUtr("41234567890")).toBe(false);
    expect(isValidUtr("41234567890a")).toBe(false);
  });
});
