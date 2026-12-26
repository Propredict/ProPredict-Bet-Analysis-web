import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MatchDetailModal } from "@/components/live-scores/MatchDetailModal";
import type { Match } from "@/hooks/useLiveScores";

vi.mock("@/hooks/useMatchDetails", () => ({
  useMatchDetails: () => ({ data: { teams: {}, league: {} }, loading: false, error: null }),
}));
vi.mock("@/hooks/useTeamStats", () => ({
  useTeamStats: () => ({ data: null, isLoading: false }),
}));
vi.mock("@/hooks/useMatchOdds", () => ({
  useMatchOdds: () => ({ odds: [], loading: false }),
}));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

afterEach(cleanup);

describe("Analysis opens the requested season section", () => {
  it.each([
    ["season-stats", "Season statistics"],
    ["recent-form", "Recent form"],
    ["home-away", "Home/away statistics"],
  ] as const)("opens %s without defaulting to another section", (initialTab, title) => {
    const match = { id: "123", homeTeam: "Home", awayTeam: "Away", status: "upcoming", startTime: "12:00", league: "League" } as Match;
    render(<MatchDetailModal match={match} initialTab={initialTab} onClose={vi.fn()} />);
    expect(screen.getByRole("tab", { name: /^Season$/ }).getAttribute("data-state")).toBe("active");
    expect(screen.getByText(`${title} not available for this match.`)).toBeTruthy();
  });
});