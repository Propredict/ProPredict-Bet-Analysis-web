export type SeasonSection = "summary" | "form" | "home-away";
export type AnalysisDetailTab = "season-stats" | "recent-form" | "home-away" | "odds" | "injuries" | "h2h";

export function getAnalysisDetailTab(factor: string): AnalysisDetailTab | null {
  switch (factor.trim().toLowerCase()) {
    case "season stats": return "season-stats";
    case "recent form": return "recent-form";
    case "home/away split": return "home-away";
    case "bookmaker odds": return "odds";
    case "injuries": return "injuries";
    case "head-to-head": return "h2h";
    default: return null;
  }
}

export function getSeasonSection(tab: string): SeasonSection {
  return tab === "recent-form" ? "form" : tab === "home-away" ? "home-away" : "summary";
}

export function getMatchDetailTab(tab: string): string {
  return tab === "recent-form" || tab === "home-away" ? "season-stats" : tab;
}