import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Brain, Crown, Gift, Loader2, Search, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AIPredictionCard } from "@/components/ai-predictions/AIPredictionCard";
import { useAIPredictions } from "@/hooks/useAIPredictions";
import { useFixtures } from "@/hooks/useFixtures";
import { useUserPlan } from "@/hooks/useUserPlan";
import { useFavorites } from "@/hooks/useFavorites";
import { useUnlockHandler } from "@/hooks/useUnlockHandler";
import { assignTiers } from "@/components/ai-predictions/utils/tierAssignment";
import { premiumDisplayTier } from "@/components/ai-predictions/utils/premiumDisplayTier";
import { partitionWonPredictions } from "@/components/ai-predictions/utils/wonPredictions";

type Filter = "all" | "free" | "premium";

export function DashboardAIPredictions() {
  const navigate = useNavigate();
  const { predictions, loading } = useAIPredictions("today");
  const { matches } = useFixtures("today");
  const { isAdmin, plan } = useUserPlan();
  const { isFavorite, isSaving, toggleFavorite } = useFavorites();
  const { unlockingId, handleUnlock } = useUnlockHandler();
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const { tierMap } = useMemo(() => assignTiers(predictions), [predictions]);
  const groups = useMemo(() => {
    const free = predictions.filter(p => premiumDisplayTier(tierMap.get(p.id)) === "free");
    const premium = predictions.filter(p => premiumDisplayTier(tierMap.get(p.id)) === "premium");
    return { free, premium };
  }, [predictions, tierMap]);
  const query = search.trim().toLowerCase();
  const matchesSearch = (prediction: typeof predictions[number]) =>
    `${prediction.home_team} ${prediction.away_team}`.toLowerCase().includes(query);
  const filteredPredictions = filter === "all"
    ? [...groups.free, ...groups.premium]
    : groups[filter];
  const { won: wonPredictions } = partitionWonPredictions(filteredPredictions.filter(matchesSearch));

  const renderPrediction = (prediction: typeof predictions[number], tier: "free" | "premium") => (
    <div key={prediction.id} className="min-w-0" data-dashboard-prediction={tier}>
      <AIPredictionCard
        prediction={prediction}
        overrideTier={tier}
        isAdmin={isAdmin}
        isPremiumUser={plan === "premium"}
        isProUser={plan === "basic"}
        isFavorite={isFavorite(prediction.match_id)}
        isSavingFavorite={isSaving(prediction.match_id)}
        onToggleFavorite={matchId => toggleFavorite(matchId, navigate)}
        onGoPremium={() => navigate("/get-premium")}
        onUnlockClick={handleUnlock}
        isUnlocking={unlockingId === prediction.id}
        teamMatches={matches}
      />
    </div>
  );

  return (
    <section aria-label="Today's Predictions" className="min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
          <Brain className="h-6 w-6 text-primary" /> Today's Predictions
        </h2>
        <Button variant="outline" size="sm" onClick={() => navigate("/ai-predictions")}>
          View All <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input aria-label="Search prediction teams" placeholder="Search teams..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
      </div>
      <Tabs value={filter} onValueChange={value => setFilter(value as Filter)}>
        <TabsList className="grid h-auto w-full grid-cols-3 gap-1 rounded-xl border border-border bg-muted p-1 sm:max-w-lg">
          <TabsTrigger value="all" className="min-h-10 rounded-lg text-sm font-semibold text-slate-700 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm whitespace-normal px-2">All ({groups.free.length + groups.premium.length})</TabsTrigger>
          <TabsTrigger value="free" className="min-h-10 rounded-lg text-sm font-semibold text-slate-700 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm gap-1 whitespace-normal px-2"><Gift className="h-4 w-4 shrink-0" /> Free ({groups.free.length})</TabsTrigger>
          <TabsTrigger value="premium" className="min-h-10 rounded-lg text-sm font-semibold text-slate-700 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm gap-1 whitespace-normal px-2"><Crown className="h-4 w-4 shrink-0" /> Premium ({groups.premium.length})</TabsTrigger>
        </TabsList>
      </Tabs>
      {loading ? (
        <div className="flex justify-center py-8"><Loader2 aria-label="Loading predictions" className="h-5 w-5 animate-spin text-primary" /></div>
      ) : (
        <>
          {wonPredictions.length > 0 && (
            <div className="space-y-3" aria-label="WON predictions">
              <div className="flex items-center gap-3 py-2">
                <div className="h-px flex-1 bg-success/40" />
                <h3 className="flex items-center gap-2 font-bold text-success">
                  <CheckCircle2 className="h-5 w-5" />
                  WON Predictions ({wonPredictions.length})
                </h3>
                <div className="h-px flex-1 bg-success/40" />
              </div>
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-3">
                {wonPredictions.map(prediction => {
                  const tier = premiumDisplayTier(tierMap.get(prediction.id));
                  return tier ? renderPrediction(prediction, tier) : null;
                })}
              </div>
            </div>
          )}
          {(["free", "premium"] as const).map(tier => {
            if (filter !== "all" && filter !== tier) return null;
            const { others: visible } = partitionWonPredictions(groups[tier].filter(matchesSearch));
            if (!visible.length) return null;
        return (
          <div key={tier} className="space-y-3">
            <div className="flex items-center gap-3 py-2">
              <div className="h-px flex-1 bg-border" />
              <h3 className="flex items-center gap-2 font-bold text-foreground">
                {tier === "free" ? <Gift className="h-4 w-4 text-success" /> : <Crown className="h-4 w-4 text-primary" />}
                {tier === "free" ? "Free Daily" : "Premium Tips"} ({visible.length})
              </h3>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-3">
              {visible.map(prediction => renderPrediction(prediction, tier))}
            </div>
          </div>
            );
          })}
        </>
      )}
      {!loading && ![...groups.free, ...groups.premium].some(p => `${p.home_team} ${p.away_team}`.toLowerCase().includes(query)) && (
        <p className="py-6 text-center text-muted-foreground">{query ? "No matches found" : "No AI predictions available today"}</p>
      )}
    </section>
  );
}
