import { isAdminWon } from "./utils/wonPredictions";
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Brain, Star, Heart, Radio, Loader2, Crown, Sparkles, CheckCircle2, Flame, Zap, DollarSign, ShieldCheck } from "lucide-react";
import { TicketTeamCrest, findTicketTeamLogo } from "@/components/tickets/TicketTeamCrest";
import { getAIBestPick } from "./MarketTabs/MainMarketTab";
import { MatchDetailModal, getAnalysisDetailTab, type AnalysisDetailTab } from "@/components/live-scores/MatchDetailModal";
import type { Match } from "@/hooks/useLiveScores";

// Top-tier leagues that always deserve a "BIG MATCH" highlight even when confidence is low
const BIG_MATCH_LEAGUES = [
  "Premier League",
  "La Liga",
  "Primera Division",
  "Serie A",
  "Bundesliga",
  "Ligue 1",
  "UEFA Champions League",
  "Champions League",
  "UEFA Europa League",
  "Europa League",
  "UEFA Europa Conference League",
  "Conference League",
  "FIFA World Cup",
  "European Championship",
  "Euro Championship",
  "Copa America",
  "Copa Libertadores",
];

const BIG_MATCH_TEAMS_HINT = [
  "arsenal", "manchester", "liverpool", "chelsea", "tottenham", "newcastle",
  "real madrid", "barcelona", "atletico madrid",
  "juventus", "inter", "milan", "napoli", "roma",
  "bayern", "dortmund", "leverkusen",
  "psg", "paris saint",
];

function isBigMatch(league: string | null, home: string, away: string): boolean {
  if (!league) return false;
  const leagueLower = league.toLowerCase();
  const inTopLeague = BIG_MATCH_LEAGUES.some((l) => leagueLower.includes(l.toLowerCase()));
  if (!inTopLeague) return false;
  // For "Premier League" name collisions (many countries have one), require a known elite team
  if (leagueLower === "premier league") {
    const h = home.toLowerCase();
    const a = away.toLowerCase();
    return BIG_MATCH_TEAMS_HINT.some((t) => h.includes(t) || a.includes(t));
  }
  return true;
}
import { cn } from "@/lib/utils";
import type { AIPrediction } from "@/hooks/useAIPredictions";
import { useUserPlan, type ContentTier } from "@/hooks/useUserPlan";
import { usePlatform } from "@/hooks/usePlatform";
import { MainMarketTab } from "./MarketTabs/MainMarketTab";
import { GoalsMarketTab } from "./MarketTabs/GoalsMarketTab";
import { BTTSMarketTab } from "./MarketTabs/BTTSMarketTab";

import { CombosMarketTab } from "./MarketTabs/CombosMarketTab";
import { CorrectScoreTab } from "./MarketTabs/CorrectScoreTab";
import { KeyPlayerMissingBadge } from "./KeyPlayerMissingBadge";
import { MarketTrendBadge } from "./MarketTrendBadge";
import { ValueBetBadge } from "./ValueBetBadge";

import { PendingPickCard, isPendingPlaceholder } from "./PendingPickCard";

interface Props {
  prediction: AIPrediction;
  isAdmin?: boolean;
  isPremiumUser?: boolean;
  isProUser?: boolean;
  isFavorite?: boolean;
  isSavingFavorite?: boolean;
  onToggleFavorite?: (matchId: string) => void;
  onGoPremium: () => void;
  overrideTier?: "free" | "pro" | "premium";
  onUnlockClick?: (contentType: "tip", contentId: string, tier: ContentTier) => void;
  isUnlocking?: boolean;
  /** When true, bypass paywall and show full content with all tabs (used by Top AI Picks for promo cards) */
  forceUnlocked?: boolean;
  /** When true, force locked teaser state even if user has access (used by Top AI Picks to hide picks beyond unlocked slot) */
  forceLocked?: boolean;
  /** Today's fixtures used to resolve team crests (reference-style card header) */
  teamMatches?: Parameters<typeof findTicketTeamLogo>[1];
}

const AIPredictionCardInner = ({ 
  prediction, 
  isAdmin = false, 
  isPremiumUser = false,
  isProUser = false,
  isFavorite = false,
  isSavingFavorite = false,
  onToggleFavorite,
  onGoPremium,
  overrideTier,
  onUnlockClick,
  isUnlocking = false,
  forceUnlocked = false,
  forceLocked = false,
  teamMatches,
}: Props) => {
  const navigate = useNavigate();
  const [isAnalysisOpen, setIsAnalysisOpen] = useState(false);
  const [analysisDetailTab, setAnalysisDetailTab] = useState<AnalysisDetailTab | null>(null);
  // Only provider fixture IDs can open match details; never substitute a prediction ID.
  const hasFixtureId = /^\d+$/.test(String(prediction.match_id)) && Number(prediction.match_id) > 0;
  const detailMatch: Match = teamMatches?.find((m) => String(m.id) === String(prediction.match_id)) as Match ?? {
    id: prediction.match_id,
    homeTeam: prediction.home_team,
    awayTeam: prediction.away_team,
    homeTeamId: 0,
    awayTeamId: 0,
    homeScore: null,
    awayScore: null,
    status: "upcoming",
    minute: null,
    startTime: prediction.match_time,
    league: prediction.league ?? "Football",
    leagueCountry: "",
    leagueLogo: null,
    homeLogo: null,
    awayLogo: null,
  };
  const { getUnlockMethod, canAccess } = useUserPlan();
  const { isAndroidApp } = usePlatform();
  const queryClient = useQueryClient();
  const [marking, setMarking] = useState(false);
  const isWon = isAdminWon(prediction as any);
  const toggleWon = async () => {
    setMarking(true);
    const { error } = await supabase.functions.invoke("admin-mark-prediction", {
      body: { id: prediction.id, status: isWon ? "pending" : "won" },
    });
    setMarking(false);
    if (error) { toast.error("Could not update prediction"); return; }
    toast.success(isWon ? "WON removed" : "Marked as WON");
    queryClient.invalidateQueries({ queryKey: ["ai-predictions"] });
  };

  // Not-yet-analysed rows (placeholder probabilities, "Pending regeneration…")
  // must NEVER be shown as a finished prediction — for ANY league. Until the
  // real analysis runs we show a countdown card instead of invented numbers.
  // Admins always see the underlying data for debugging.
  if (!isAdmin && isPendingPlaceholder(prediction)) {
    return (
      <PendingPickCard
        league={prediction.league ?? null}
        homeTeam={prediction.home_team ?? "Home"}
        awayTeam={prediction.away_team ?? "Away"}
        matchTimestamp={(prediction as any).match_timestamp ?? null}
      />
    );
  }

  // Tier resolution priority:
  // 1) explicit overrideTier (used by Top AI Picks for locked teaser slots)
  // 2) Admin/Premium user → always "premium" so they see ALL market tabs
  // 3) Pro user → at least "pro" (unlocks Goals/BTTS/DC tabs)
  // 4) Fallback to prediction's intrinsic tier (premium flag → premium, else free)
  const intrinsicTier: "free" | "pro" | "premium" = prediction.is_premium ? "premium" : "free";
  const displayTier: "free" | "pro" | "premium" =
    overrideTier
    ?? (isAdmin || isPremiumUser
      ? "premium"
      : isProUser
      ? (intrinsicTier === "premium" ? "premium" : "pro")
      : intrinsicTier);
  const isPremiumTier = displayTier === "premium";
  const isProTier = displayTier === "pro";
  const isDailyTier = displayTier === "free";

  const contentTier: ContentTier = isPremiumTier ? "premium" : isProTier ? "exclusive" : "daily";
  const hasAccess = forceLocked
    ? false
    : forceUnlocked || canAccess(contentTier, "tip", prediction.id!);
  const unlockMethod = getUnlockMethod(contentTier, "tip", prediction.id!);

  // Step 4 — "Strong Signal" badge: confidence >= 80 AND xG diff >= 0.8.
  // xG diff is encoded by the backend in key_factors as `step2_xg:H|A|Δ`.
  const isStrongSignal = useMemo(() => {
    if ((prediction.confidence ?? 0) < 80) return false;
    const tag = prediction.key_factors?.find((f) => f.startsWith("step2_xg:"));
    if (!tag) return false;
    const parts = tag.replace("step2_xg:", "").split("|");
    const diff = parseFloat(parts[2] ?? "");
    return Number.isFinite(diff) && diff >= 0.8;
  }, [prediction.confidence, prediction.key_factors]);

  const formatTime = (time: string | null) => {
    // Prefer full ISO timestamp (UTC) → convert to user's local time.
    const ts = (prediction as any).match_timestamp as string | null | undefined;
    if (ts) {
      const d = new Date(ts);
      if (!isNaN(d.getTime())) {
        return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
      }
    }
    // Fallback: combine match_date + match_time (assumed UTC) and convert
    if (time && prediction.match_date) {
      const iso = `${prediction.match_date}T${time.length === 5 ? time : time.slice(0, 5)}:00Z`;
      const d = new Date(iso);
      if (!isNaN(d.getTime())) {
        return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
      }
    }
    if (!time) return "";
    return time.length >= 5 ? time.slice(0, 5) : time;
  };

  const bestPick = getAIBestPick(prediction);
  // Prefer an exact fixture match by match_id (most reliable), fall back to name matching.
  const fixtureById = useMemo(() => {
    if (!teamMatches || !prediction.match_id) return null;
    return (
      (teamMatches as any[]).find((m) => String(m.id ?? "") === String(prediction.match_id)) ?? null
    );
  }, [teamMatches, prediction.match_id]);

  const homeLogo =
    fixtureById?.homeLogo ?? (teamMatches ? findTicketTeamLogo(prediction.home_team, teamMatches) : null);
  const awayLogo =
    fixtureById?.awayLogo ?? (teamMatches ? findTicketTeamLogo(prediction.away_team, teamMatches) : null);

  return (
    <Card className={cn(
      "w-full min-w-0 bg-card border-2 border-primary/70 overflow-hidden rounded-2xl shadow-md",
      prediction.is_live && "ring-1 ring-red-500/50"
    )}>
      <CardContent className="p-0">
        {/* Header — league chip + time left, heart + badges right */}
        <div className="px-2.5 md:px-3.5 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[10px] md:text-[11px] text-muted-foreground min-w-0">
            <Badge className="bg-primary/10 text-primary border-primary/25 text-[9px] md:text-[10px] px-2 py-0.5 rounded-full font-bold max-w-[140px] md:max-w-[220px] truncate">
              ⚽ {prediction.league || "League"}
            </Badge>
            <span>•</span>
            <span className="whitespace-nowrap font-semibold">{formatTime(prediction.match_time)}</span>
          </div>
          <div className="flex items-center gap-0.5 md:gap-1">
            {isWon && (
              <Badge className="bg-green-600 text-white border-2 border-green-700 text-xs md:text-sm px-3 py-1 rounded-md font-extrabold tracking-wide shadow-md shadow-green-600/40">✓ WON</Badge>
            )}
            {isAdmin && (
              <Button variant="outline" size="sm" disabled={marking} onClick={toggleWon}
                className="h-5 md:h-6 px-1.5 text-[9px] md:text-[10px] font-bold">
                {marking ? <Loader2 className="h-3 w-3 animate-spin" /> : isWon ? "Undo WON" : "Mark WON"}
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="h-5 w-5 md:h-6 md:w-6"
              onClick={() => onToggleFavorite?.(prediction.match_id)}
              disabled={isSavingFavorite}
            >
              {isSavingFavorite ? (
                <Loader2 className="w-2.5 md:w-3 h-2.5 md:h-3 animate-spin text-muted-foreground" />
              ) : (
                <Heart
                  className={cn(
                    "w-2.5 md:w-3 h-2.5 md:h-3 transition-colors",
                    isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground hover:text-red-400"
                  )}
                />
              )}
            </Button>
            {prediction.is_live && (
              <Badge className="bg-red-500/20 text-red-400 border-red-500/40 text-[8px] md:text-[9px] px-1 md:px-1.5 py-0.5 animate-pulse rounded">
                <Radio className="w-2 md:w-2.5 h-2 md:h-2.5 mr-0.5" />
                LIVE
              </Badge>
            )}
            {isStrongSignal && (
              <Badge
                className="bg-gradient-to-r from-green-500 to-green-500 text-white border-0 text-[8px] md:text-[9px] px-1 md:px-2 py-0.5 font-bold rounded shadow-[0_0_10px_rgba(34,197,94,0.55)]"
                title="Confidence ≥ 80% with strong xG dominance (Δ ≥ 0.8) — model's highest-conviction signal"
              >
                <Zap className="w-2 md:w-2.5 h-2 md:h-2.5 mr-0.5 fill-current" />
                STRONG SIGNAL
              </Badge>
            )}
            {prediction.is_value_bet && !isStrongSignal && (
              <Badge
                className="bg-gradient-to-r from-green-500 to-green-500 text-white border-0 text-[8px] md:text-[9px] px-1 md:px-2 py-0.5 font-bold rounded shadow-[0_0_10px_rgba(34,197,94,0.5)]"
                title="AI estimates higher win probability than the bookmaker market — value detected"
              >
                <DollarSign className="w-2 md:w-2.5 h-2 md:h-2.5 mr-0.5" />
                VALUE
              </Badge>
            )}
            {isPremiumTier && (
              <Badge className="bg-gradient-to-r from-blue-500 to-blue-500 text-white border-0 text-[8px] md:text-[9px] px-1 md:px-2 py-0.5 font-semibold rounded">
                <Crown className="w-2 md:w-2.5 h-2 md:h-2.5 mr-0.5 fill-current" />
                PREMIUM
              </Badge>
            )}
            {isProTier && !isPremiumTier && (
              <Badge className="bg-gradient-to-r from-blue-500 to-blue-500 text-white border-0 text-[8px] md:text-[9px] px-1 md:px-2 py-0.5 font-semibold rounded">
                <Star className="w-2 md:w-2.5 h-2 md:h-2.5 mr-0.5 fill-current" />
                TOP PICK
              </Badge>
            )}
            {isDailyTier && isBigMatch(prediction.league, prediction.home_team, prediction.away_team) && (
              <Badge
                className="bg-gradient-to-r from-blue-400 via-blue-400 to-blue-500 text-black border-0 text-[8px] md:text-[9px] px-1 md:px-2 py-0.5 font-bold rounded shadow-[0_0_10px_rgba(251,191,36,0.5)]"
                title="Top league fixture — high-profile matchup"
              >
                <Flame className="w-2 md:w-2.5 h-2 md:h-2.5 mr-0.5 fill-current" />
                BIG MATCH
              </Badge>
            )}
          </div>
        </div>

        {/* Match row — crests + VS, reference design */}
        <div className="px-2.5 md:px-3.5 pb-2 space-y-2">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="flex items-center gap-1.5 md:gap-2 min-w-0 flex-1 justify-end">
              <TicketTeamCrest name={prediction.home_team} logo={homeLogo} size="md" />
              <span className="font-extrabold uppercase tracking-wide text-xs md:text-base text-sidebar truncate">
                {prediction.home_team}
              </span>
            </div>
            <span className="shrink-0 rounded-full bg-primary/10 border border-primary/25 px-2 py-0.5 text-[9px] md:text-[10px] font-black text-primary">
              VS
            </span>
            <div className="flex items-center gap-1.5 md:gap-2 min-w-0 flex-1">
              <span className="font-extrabold uppercase tracking-wide text-xs md:text-base text-sidebar truncate">
                {prediction.away_team}
              </span>
              <TicketTeamCrest name={prediction.away_team} logo={awayLogo} size="md" />
            </div>
          </div>

          {/* AI PREDICTION strip — pick + big confidence, reference design */}
          <div className="rounded-xl border border-primary/25 bg-primary/5 px-3 py-2.5 md:py-3">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="h-9 w-9 md:h-10 md:w-10 shrink-0 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[8px] md:text-[9px] font-black uppercase tracking-wider text-primary">AI Prediction</p>
                <p className={cn(
                  "text-sm md:text-lg font-extrabold text-sidebar leading-tight truncate",
                  !hasAccess && "blur-[5px] select-none"
                )}>
                  {bestPick.label}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className={cn(
                  "text-xl md:text-2xl font-black tabular-nums text-success",
                  !hasAccess && "blur-[5px] select-none"
                )}>
                  {bestPick.conf}%
                </p>
                <p className="text-[8px] md:text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Confidence</p>
              </div>
            </div>
            <div className="mt-2 h-1.5 md:h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-700",
                  bestPick.conf >= 70 ? "bg-gradient-to-r from-green-500 to-emerald-500" : "bg-gradient-to-r from-primary to-blue-500"
                )}
                style={{ width: `${Math.max(10, bestPick.conf)}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {(() => {
              const pred = (prediction.prediction || "").toLowerCase();
              const sideValue =
                pred.includes("home") || pred === "1" ? prediction.value_home
                  : pred.includes("draw") || pred === "x" ? prediction.value_draw
                  : pred.includes("away") || pred === "2" ? prediction.value_away
                  : null;
              return (
                <ValueBetBadge
                  value={sideValue}
                  isValueBet={prediction.is_value_bet}
                  bookmakersCount={prediction.bookmakers_count}
                  compact
                />
              );
            })()}
            <MarketTrendBadge
              trend={prediction.market_trend}
              strength={prediction.market_trend_strength}
              movementPct={prediction.odds_movement_pct}
              compact
            />
            <KeyPlayerMissingBadge
              homeMissing={prediction.missing_home_players}
              awayMissing={prediction.missing_away_players}
              homeImpact={prediction.injury_impact_home}
              awayImpact={prediction.injury_impact_away}
              homeTeam={prediction.home_team}
              awayTeam={prediction.away_team}
              lineupConfirmed={prediction.lineup_confirmed}
            />
            
          </div>
        </div>

        {/* Market Tabs */}
        <div className="px-2.5 md:px-3.5 pb-2 md:pb-3">
          <Tabs defaultValue="main" className="w-full min-w-0">
            <TabsList className="flex w-full min-w-0 overflow-x-auto no-scrollbar bg-secondary h-10 md:h-11 rounded-full p-1 gap-1">
              {[
                ["main", "Main"],
                ["goals", "Goals"],
                ["btts", "BTTS"],
                
                ["combos", "Combo"],
                ["correct", "Correct"],
              ].map(([value, label]) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className="shrink-0 flex-1 basis-auto whitespace-nowrap px-3.5 md:px-4 text-xs md:text-sm font-bold text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md rounded-full"
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="main" className="mt-2 md:mt-3">
              <MainMarketTab prediction={prediction} hasAccess={hasAccess} displayTier={displayTier} hidePickBox homeLogo={homeLogo} awayLogo={awayLogo} />
            </TabsContent>

            <TabsContent value="goals" className="mt-2 md:mt-3">
              <GoalsMarketTab prediction={prediction} hasAccess={hasAccess} />
            </TabsContent>

            <TabsContent value="btts" className="mt-2 md:mt-3">
              <BTTSMarketTab prediction={prediction} hasAccess={hasAccess} />
            </TabsContent>

            <TabsContent value="combos" className="mt-2 md:mt-3">
              <CombosMarketTab prediction={prediction} hasAccess={hasAccess} />
            </TabsContent>

            <TabsContent value="correct" className="mt-2 md:mt-3">
              <CorrectScoreTab prediction={prediction} hasAccess={hasAccess} displayTier={displayTier} />
            </TabsContent>
          </Tabs>
        </div>

        {hasAccess && displayTier === "free" && !isPremiumUser && !isProUser && (
          <div className="px-2 md:px-3 pb-2 md:pb-3 space-y-2">
            <div
              onClick={() => navigate("/get-premium")}
              className="relative overflow-hidden rounded-lg border border-blue-500/20 bg-gradient-to-r from-blue-500/5 via-blue-500/5 to-blue-500/5 p-2.5 cursor-pointer hover:border-blue-500/40 transition-colors group"
            >
              <div className="flex items-start gap-2">
                <Crown className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                 <div className="flex-1 min-w-0 space-y-1.5">
                   <p className="text-[10px] md:text-[11px] font-semibold text-foreground">
                     Upgrade for more predictions
                   </p>
                   <div className="flex flex-wrap gap-1">
                      <Badge className="bg-blue-500/10 text-blue-400/90 border-blue-500/20 text-[7px] md:text-[8px] px-1.5 py-0 rounded">
                        👑 Premium Pick
                      </Badge>
                     <Badge className="bg-blue-500/10 text-blue-400/90 border-blue-500/20 text-[7px] md:text-[8px] px-1.5 py-0 rounded">
                       👑 Premium Analysis
                     </Badge>
                    </div>
                  </div>
                  <ChevronDown className="w-3 h-3 text-muted-foreground -rotate-90 group-hover:translate-x-0.5 transition-transform flex-shrink-0 mt-1" />
              </div>
            </div>
          </div>
        )}

        {/* AI Analysis - all tiers */}
        {hasAccess && prediction.analysis &&
          !/Pending data|Not found in API|Limited team-form data|Fallback to bookmaker|Form data limited/i.test(prediction.analysis) && (
          <div className="px-2 md:px-3 pb-2 md:pb-3">
            <Collapsible open={isAnalysisOpen} onOpenChange={setIsAnalysisOpen}>
              <CollapsibleTrigger asChild>
                <button
                  className="w-full flex items-center justify-end gap-1.5 text-[11px] md:text-xs font-bold text-primary hover:text-primary/80 transition-colors py-1"
                >
                  <Brain className="w-3.5 h-3.5" />
                  View Full Analysis
                  <ChevronDown className={cn("w-3.5 h-3.5 -rotate-90 transition-transform", isAnalysisOpen && "rotate-0")} />
                </button>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="mt-1 md:mt-1.5 p-1.5 md:p-2 bg-secondary rounded space-y-1.5 md:space-y-2">
                  <p className="text-[9px] md:text-[10px] text-muted-foreground leading-relaxed">
                    {/* Drop the stored "Main pick … X% confidence." sentence — the card header
                        already shows the pick and its probability, so a second number can disagree. */}
                    {prediction.analysis.replace(/^\s*Main pick:[^.]*?\d+% confidence\.\s*/i, "")}
                  </p>
                   {prediction.key_factors && prediction.key_factors.length > 0 && (
                     <div className="flex flex-wrap gap-0.5">
                       {prediction.key_factors
                         .filter((f) =>
                           !f.startsWith("[TAG]") &&
                           !f.startsWith("confidence_breakdown:") &&
                           !f.startsWith("__") &&
                           // Hide internal debug tags (variance:, step2_xg:, etc. — anything "key:value" with pipes)
                           !/^[a-z_]+:\S*\|/i.test(f) &&
                           !/^variance:/i.test(f) &&
                           !/^step\d*_/i.test(f)
                         )
                         .slice(0, displayTier === "premium" ? 5 : 3)
                         .map((factor, i) => {
                           const targetTab = getAnalysisDetailTab(factor);
                           return targetTab && hasFixtureId ? (
                             <button
                               key={i}
                               type="button"
                               onClick={() => setAnalysisDetailTab(targetTab)}
                               aria-label={`View ${factor}`}
                               className="inline-flex min-h-8 items-center gap-1 rounded-md border border-primary/25 bg-primary/10 px-2 py-1 text-[10px] font-semibold text-primary hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                             >
                               {factor} <ChevronDown className="h-3 w-3 -rotate-90" />
                             </button>
                           ) : (
                         <Badge 
                           key={i} 
                           variant="secondary" 
                           className="text-[8px] md:text-[9px] px-1 py-0.5 rounded bg-secondary"
                         >
                           {factor}
                         </Badge>
                           );
                         })}
                     </div>
                   )}
                    {/* Confidence breakdown removed — internal scoring detail, not user-facing */}
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        )}

        {/* Unlock CTA */}
        {!hasAccess && unlockMethod && unlockMethod.type !== "unlocked" && (
          <div className="px-2 md:px-3 pb-2 md:pb-3">
            <p className="text-[9px] md:text-[10px] text-muted-foreground text-center mb-1.5 md:mb-2">
              Unlock AI insights
            </p>
            
            {unlockMethod.type === "android_watch_ad_or_pro" ? (
              <div className="flex flex-col gap-1.5">
                <Button
                  className="w-full h-7 md:h-8 text-[10px] md:text-xs bg-primary hover:bg-primary/90 text-primary-foreground border-0 font-medium rounded"
                onClick={() => onUnlockClick?.("tip", prediction.id!, contentTier)}
                  disabled={isUnlocking}
                >
                  {isUnlocking ? (
                    <Loader2 className="w-2.5 md:w-3 h-2.5 md:h-3 mr-1 md:mr-1.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-2.5 md:w-3 h-2.5 md:h-3 mr-1 md:mr-1.5" />
                  )}
                  {unlockMethod.primaryMessage}
                </Button>
                <Button
                  size="sm"
                  className="w-full h-7 text-[9px] md:text-[10px] bg-gradient-to-r from-blue-500 to-blue-500 hover:opacity-90 text-white border-0 font-medium rounded"
                  onClick={() => navigate("/get-premium")}
                >
                  <Star className="w-2 md:w-2.5 h-2 md:h-2.5 mr-1 fill-current" />
                  {unlockMethod.secondaryMessage}
                </Button>
              </div>
            ) : unlockMethod.type === "android_premium_only" ? (
              <Button
                className="w-full h-7 md:h-8 text-[10px] md:text-xs bg-gradient-to-r from-blue-500 to-blue-500 hover:opacity-90 text-white border-0 font-medium rounded"
                onClick={() => navigate("/get-premium")}
              >
                <Crown className="w-2.5 md:w-3 h-2.5 md:h-3 mr-1 md:mr-1.5 fill-current" />
                {unlockMethod.message}
              </Button>
            ) : unlockMethod.type === "watch_ad" ? (
              <Button
                className="w-full h-7 md:h-8 text-[10px] md:text-xs bg-primary hover:bg-primary/90 text-primary-foreground border-0 font-medium rounded"
                onClick={() => onUnlockClick?.("tip", prediction.id!, contentTier)}
                disabled={isUnlocking}
              >
                {isUnlocking ? (
                  <Loader2 className="w-2.5 md:w-3 h-2.5 md:h-3 mr-1 md:mr-1.5 animate-spin" />
                ) : (
                  <Sparkles className="w-2.5 md:w-3 h-2.5 md:h-3 mr-1 md:mr-1.5" />
                )}
                Watch Ad to Unlock / Otključaj posle reklame
              </Button>
            ) : (
              <Button
                className={cn(
                  "w-full h-auto min-h-7 md:min-h-8 py-1.5 whitespace-normal text-center text-[10px] md:text-xs leading-tight hover:opacity-90 text-white border-0 font-medium rounded",
                  unlockMethod.type === "upgrade_basic" 
                    ? "bg-gradient-to-r from-blue-500 to-blue-500" 
                    : "bg-gradient-to-r from-blue-500 to-blue-500"
                )}
                onClick={() => navigate("/get-premium")}
              >
                {unlockMethod.type === "upgrade_basic" ? (
                  <Star className="w-2.5 md:w-3 h-2.5 md:h-3 mr-1 md:mr-1.5 fill-current" />
                ) : (
                  <Crown className="w-2.5 md:w-3 h-2.5 md:h-3 mr-1 md:mr-1.5 fill-current" />
                )}
                {unlockMethod.type === "upgrade_basic" ? "Get Full Access / Otključaj pun pristup" : "Premium Access Required / Potreban je Premium pristup"}
              </Button>
            )}
          </div>
        )}

        {/* Available indicator */}
        {hasAccess && !isAdmin && (isProTier || isPremiumTier || (isAndroidApp && isDailyTier)) && (
          <div className="px-2 md:px-3 pb-2 md:pb-3">
            <div className="flex items-center justify-center gap-2 py-2 px-3 bg-green-500/10 rounded-lg border border-green-500/20">
              <CheckCircle2 className="h-3.5 w-3.5 text-green-400" />
              <span className="text-[10px] md:text-xs font-medium text-green-400">AI Prediction Available</span>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="px-2 md:px-3 pb-2 md:pb-3 pt-1 border-t border-primary/25">
          <p className="text-[8px] md:text-[9px] text-muted-foreground/60 text-center leading-tight">
            AI-generated prediction. No guarantee of accuracy. For informational purposes only.
          </p>
        </div>
      </CardContent>
      {analysisDetailTab && hasAccess && hasFixtureId && (
        <MatchDetailModal match={detailMatch} initialTab={analysisDetailTab} onClose={() => setAnalysisDetailTab(null)} />
      )}
    </Card>
  );
}

export const AIPredictionCard = React.memo(AIPredictionCardInner);
export default AIPredictionCard;
