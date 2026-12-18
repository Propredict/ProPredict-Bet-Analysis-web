import { useEffect, useCallback, useState, useMemo } from "react";
import { createPortal } from "react-dom";
import { X, BarChart3, Users, TrendingUp, History, Activity, UserCheck, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Match } from "@/hooks/useLiveScores";
import { useMatchDetails } from "@/hooks/useMatchDetails";
import { useTeamStats } from "@/hooks/useTeamStats";
import { useMatchOdds } from "@/hooks/useMatchOdds";
import { StatisticsTab } from "./tabs/StatisticsTab";
import { LineupsTab } from "./tabs/LineupsTab";
import { OddsTab } from "./tabs/OddsTab";
import { H2HTab } from "./tabs/H2HTab";
import { SeasonStatsTab } from "./tabs/SeasonStatsTab";
import { PlayersTab } from "./tabs/PlayersTab";
import { InjuriesTab } from "./tabs/InjuriesTab";

export type AnalysisDetailTab = "season-stats" | "odds" | "injuries" | "h2h";

export function getAnalysisDetailTab(factor: string): AnalysisDetailTab | null {
  switch (factor.trim().toLowerCase()) {
    case "season stats":
    case "recent form":
    case "home/away split": return "season-stats";
    case "bookmaker odds": return "odds";
    case "injuries": return "injuries";
    case "head-to-head": return "h2h";
    default: return null;
  }
}

interface MatchDetailModalProps {
  match: Match | null;
  onClose: () => void;
  initialTab?: AnalysisDetailTab | "statistics";
}

export function MatchDetailModal({ match, onClose, initialTab = "statistics" }: MatchDetailModalProps) {
  const [activeTab, setActiveTab] = useState<string>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [match?.id, initialTab]);

  const { data: details, loading, error } = useMatchDetails(match?.id ?? null);

  const homeTeamId = details?.teams?.home?.id;
  const awayTeamId = details?.teams?.away?.id;
  const leagueId = details?.league?.id;
  const { data: teamStatsData, isLoading: teamStatsLoading } = useTeamStats(
    homeTeamId, awayTeamId, leagueId,
    activeTab === "season-stats"
  );

  // Lazy-load odds when user clicks on Odds tab OR to check availability
  const { odds: lazyOdds, loading: oddsLoading } = useMatchOdds(
    match?.id ?? null,
    activeTab === "odds" || !loading
  );

  // Determine which optional tabs have data
  const hasPlayers = !loading && (details?.players?.length ?? 0) > 0;
  
  const hasOdds = !oddsLoading && lazyOdds.length > 0;
  const hasLineups = !loading && details?.lineups?.some(l => l.startXI?.length > 0);

  // Build visible tabs dynamically
  const visibleTabs = useMemo(() => {
    const tabs = [
      { value: "statistics", label: "Stats", icon: BarChart3, always: true },
      { value: "lineups", label: "Lineups", icon: Users, always: false, hasData: hasLineups },
      { value: "players", label: "Players", icon: UserCheck, always: false, hasData: hasPlayers },
      { value: "season-stats", label: "Season", icon: Activity, always: true },
      { value: "odds", label: "Odds", icon: TrendingUp, always: initialTab === "odds", hasData: hasOdds },
      ...(initialTab !== "statistics" ? [{ value: "injuries", label: "Injuries", icon: AlertTriangle, always: true }] : []),
      { value: "h2h", label: "H2H", icon: History, always: true },
    ];
    // While loading, show all tabs; after loading, hide empty optional tabs
    if (loading || oddsLoading) return tabs;
    return tabs.filter(t => t.always || t.hasData);
  }, [loading, oddsLoading, hasPlayers, hasLineups, hasOdds, initialTab]);

  // Reset to stats if current tab got hidden
  useEffect(() => {
    if (!loading && !visibleTabs.some(t => t.value === activeTab)) {
      setActiveTab("statistics");
    }
  }, [visibleTabs, loading, activeTab]);

  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (match) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [match, handleEscape]);

  if (!match) return null;

  const isUpcoming = match.status === "upcoming";

  const getStatusBadge = () => {
    if (match.status === "live") {
      return <Badge className="bg-destructive text-destructive-foreground animate-pulse">LIVE {match.minute}'</Badge>;
    }
    if (match.status === "halftime") {
      return <Badge className="bg-accent text-accent-foreground">HT</Badge>;
    }
    if (match.status === "finished") {
      return <Badge variant="secondary">FT</Badge>;
    }
    return <Badge variant="outline">{match.startTime}</Badge>;
  };

  const homeLogo = details?.teams?.home?.logo;
  const awayLogo = details?.teams?.away?.logo;

  const colCount = visibleTabs.length;

  return createPortal(
    <>
      <div className="fixed inset-0 z-[70] bg-sidebar/65" onClick={onClose} />

      <div
        className="fixed inset-x-0 bottom-0 top-0 z-[71] flex min-h-0 items-center justify-center p-2 pb-[calc(5rem+env(safe-area-inset-bottom,0px))] pt-[calc(0.5rem+env(safe-area-inset-top,0px))] sm:p-4 md:pb-4"
        onClick={onClose}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Match details"
          className="h-full min-h-0 w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl border-2 border-primary/40 bg-card text-foreground shadow-2xl shadow-primary/20"
          onClick={(e) => e.stopPropagation()}
        >
          {/* HEADER */}
          <div className="flex justify-between items-center gap-2 p-4 border-b border-border bg-gradient-to-r from-sidebar via-sidebar-accent to-primary/80">
            <div className="flex gap-2 items-center text-sm font-semibold text-primary-foreground">
              {match.league} • {match.leagueCountry}
              {getStatusBadge()}
            </div>
            <Button aria-label="Close match details" size="icon" variant="ghost" onClick={onClose} className="text-primary-foreground hover:bg-primary-foreground/15">
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* SCORE */}
          <div className="p-6 flex justify-between items-center">
            <div className="text-center flex-1 flex flex-col items-center gap-2">
              {homeLogo && (
                <img src={homeLogo} alt="" className="w-10 h-10 object-contain" />
              )}
              <span className="text-sm font-bold uppercase leading-snug text-sidebar">{match.homeTeam}</span>
            </div>
            <div className="text-4xl font-black px-4 text-primary">
              {isUpcoming ? "VS" : `${match.homeScore ?? 0} : ${match.awayScore ?? 0}`}
            </div>
            <div className="text-center flex-1 flex flex-col items-center gap-2">
              {awayLogo && (
                <img src={awayLogo} alt="" className="w-10 h-10 object-contain" />
              )}
              <span className="text-sm font-bold uppercase leading-snug text-sidebar">{match.awayTeam}</span>
            </div>
          </div>

          {/* TABS */}
          {!details && (loading || error) ? (
            <div className="border-t border-border p-5">
              {loading ? (
                <div className="space-y-3 animate-pulse">
                  <div className="h-4 w-1/3 rounded bg-muted" />
                  <div className="h-20 w-full rounded bg-muted/60" />
                  <div className="h-20 w-full rounded bg-muted/40" />
                </div>
              ) : (
                <div className="rounded-lg border border-border bg-card p-4 text-center">
                  <p className="text-sm font-medium text-foreground">Couldn’t load match details</p>
                  <p className="mt-1 text-xs text-muted-foreground">{error ?? "Please close and try opening this match again."}</p>
                </div>
              )}
            </div>
          ) : (
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <div className="px-3 py-3 border-b border-border">
                <TabsList
                  className="w-full gap-1.5 rounded-lg border border-primary/25 bg-primary/10 p-1.5"
                  style={{ display: 'grid', gridTemplateColumns: `repeat(${colCount}, 1fr)` }}
                >
                  {visibleTabs.map(({ value, label, icon: Icon }) => (
                    <TabsTrigger
                      key={value}
                      value={value}
                      className="rounded-md bg-primary/15 py-2 text-[9px] font-bold text-primary hover:bg-primary/25 sm:text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md transition-all duration-200"
                    >
                      <Icon className="h-3 w-3 mr-0.5 hidden sm:inline" /> {label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              <TabsContent value="statistics" className="m-0">
                <StatisticsTab
                  statistics={details?.statistics ?? []}
                  events={details?.events ?? []}
                  loading={loading}
                  homeTeam={match.homeTeam}
                  awayTeam={match.awayTeam}
                />
              </TabsContent>

              <TabsContent value="players" className="m-0">
                <PlayersTab
                  players={details?.players ?? []}
                  loading={loading}
                />
              </TabsContent>


              <TabsContent value="season-stats" className="m-0">
                <SeasonStatsTab
                  homeStats={teamStatsData?.home ?? null}
                  awayStats={teamStatsData?.away ?? null}
                  loading={teamStatsLoading}
                  homeTeam={match.homeTeam}
                  awayTeam={match.awayTeam}
                />
              </TabsContent>

              <TabsContent value="lineups" className="m-0">
                <LineupsTab
                  lineups={details?.lineups ?? []}
                  loading={loading}
                />
              </TabsContent>

              <TabsContent value="odds" className="m-0">
                <OddsTab
                  odds={lazyOdds}
                  loading={oddsLoading}
                />
              </TabsContent>

              <TabsContent value="injuries" className="m-0">
                <InjuriesTab injuries={details?.injuries ?? []} loading={loading} />
              </TabsContent>

              <TabsContent value="h2h" className="m-0">
                <H2HTab
                  h2h={details?.h2h ?? []}
                  loading={loading}
                  homeTeamName={match.homeTeam}
                  awayTeamName={match.awayTeam}
                />
              </TabsContent>
            </Tabs>
          )}
        </div>
      </div>
    </>,
    document.body,
  );
}