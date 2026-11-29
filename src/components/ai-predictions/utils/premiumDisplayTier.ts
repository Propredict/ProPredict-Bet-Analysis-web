export type EngineTier = "free" | "pro" | "premium";

// Presentation only: preserve the engine allocation and stored probabilities.
export function premiumDisplayTier(tier: EngineTier | null | undefined): "free" | "premium" | null {
  if (tier === "pro" || tier === "premium") return "premium";
  return tier === "free" ? "free" : null;
}