import { describe, expect, it } from "vitest";
import { SITE_RELOCATION } from "./site";

describe("website relocation", () => {
  it("disables the old website", () => {
    expect(SITE_RELOCATION.active).toBe(true);
  });

  it("directs visitors to the owner's replacement website", () => {
    expect(SITE_RELOCATION.url).toBe("https://sites.google.com/view/bharatspaceschool/home");
  });
});