import { describe, expect, it } from "vitest";
import { premiumDisplayTier, type EngineTier } from "../components/ai-predictions/utils/premiumDisplayTier";

describe("combined Premium predictions", () => {
  it("combines 15 Pro and 15 Premium predictions into 30 Premium predictions", () => {
    const allocated: EngineTier[] = [...Array<EngineTier>(15).fill("pro"), ...Array<EngineTier>(15).fill("premium")];
    expect(allocated.map(premiumDisplayTier).filter(tier => tier === "premium")).toHaveLength(30);
    expect(allocated.filter(tier => tier === "pro")).toHaveLength(15);
  });
  it("keeps all three Free predictions Free", () => {
    expect(Array<EngineTier>(3).fill("free").map(premiumDisplayTier)).toEqual(["free", "free", "free"]);
  });
  it("does not publish unallocated predictions", () => {
    expect(premiumDisplayTier(null)).toBeNull();
    expect(premiumDisplayTier(undefined)).toBeNull();
  });
});