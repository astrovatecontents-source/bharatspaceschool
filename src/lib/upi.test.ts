import { describe, expect, it } from "vitest";
import { isValidUtr, REGISTRATION_AMOUNT, REGISTRATION_BASE_AMOUNT, REGISTRATION_GST_AMOUNT, upiPayLink } from "./upi";

describe("BSSTI UPI payment", () => {
  it("charges ₹1,500 plus exactly 18% GST", () => {
    expect(REGISTRATION_BASE_AMOUNT).toBe(1500);
    expect(REGISTRATION_GST_AMOUNT).toBe(270);
    expect(REGISTRATION_AMOUNT).toBe(1770);
  });
  it("always charges exactly ₹1,770 in INR", () => {
    const p = new URL(upiPayLink("BSS-27-123456").replace("upi://", "https://x/")).searchParams;
    expect(p.get("am")).toBe("1770.00");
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
