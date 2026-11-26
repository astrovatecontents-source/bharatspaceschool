import { describe, expect, it } from "vitest";
import { placementMetrics } from "./site";

describe("User-supplied placement figures", () => {
  it("provides 100 percent placement support", () => {
    expect(placementMetrics.supportPercent).toBe(100);
  });

  it("has an average package of 8.5 LPA", () => {
    expect(placementMetrics.averagePackageLpa).toBe(8.5);
  });

  it("has a highest package of 82 LPA", () => {
    expect(placementMetrics.highestPackageLpa).toBe(82);
  });
});