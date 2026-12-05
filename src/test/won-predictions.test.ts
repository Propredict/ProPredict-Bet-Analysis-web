import { describe, expect, it } from "vitest";
import { partitionWonPredictions } from "@/components/ai-predictions/utils/wonPredictions";

describe("admin-marked WON predictions", () => {
  it("moves all three WON predictions ahead of pending and lost predictions", () => {
    const predictions = [
      { id: "pending-1", result_status: "pending" },
      { id: "won-1", result_status: "won" },
      { id: "lost-1", result_status: "lost" },
      { id: "won-2", result_status: "won" },
      { id: "pending-2", result_status: null },
      { id: "won-3", result_status: "won" },
    ];

    const result = partitionWonPredictions(predictions);

    expect(result.won.map((prediction) => prediction.id)).toEqual(["won-1", "won-2", "won-3"]);
    expect(result.others.map((prediction) => prediction.id)).toEqual(["pending-1", "lost-1", "pending-2"]);
    expect(predictions[0].id).toBe("pending-1");
  });
});
