- Prediction engine v7 lives in `supabase/functions/_shared/predictionEngineV7.ts` + `leaguePriorityV7.ts` (pure TS, shared by generator and dry-run) — one engine is the single source of truth for all markets.
- Correct Score public-page expiry uses the shared date/filter helper and a live date refresh; preserve admin records rather than deleting stored tickets to avoid destructive cleanup.
- Only live-match data may poll fast (live scores, goal checks); client queries for finished/upcoming data from the database refresh at 5 min or slower (live-scores idle 5 min, yesterday/tomorrow 10 min, accuracy hooks 15 min) — Supabase Disk IO budget is the bottleneck.
- Web `/` renders the dashboard for signed-out visitors (locked content prompts sign-in); only the Android app redirects signed-out users to `/login` — so search/social visitors land on content, not a login wall.
- Search landing pages (`/football-predictions-today`, `/btts-predictions-today`, `/over-2-5-goals-predictions`) render through one `SeoPredictionsPage` + `src/lib/seoPredictionPages.ts`, reusing `assignTiers` and stored engine probabilities and `canAccess` locking — so they can never show a different number or unlock more than AI Predictions.
- SEO landing pages are prerendered at build time by `scripts/prerender-seo-pages.mjs` (runs after `vite build`): each route gets its own static title/description/canonical/FAQ JSON-LD and intro text in #root, which React replaces on boot. Keep the script's copy in sync with COPY in `src/pages/SeoPredictionsPage.tsx`.
- Edge functions with verify_jwt=false must check the caller in code: admin-only modes of generate-ai-predictions need service-role key or admin JWT; email functions send only to the signed-in caller's own address (security report 2026-11).

- AI Predictions groups engine Pro and Premium allocations through premiumDisplayTier for the single Premium display/access tier; keep engine assignment and probabilities unchanged so presentation changes never regenerate picks.
- GetPremium uses a fixed monthly purchase period on web and Android, without altering legacy product mappings or subscription restoration, so hidden annual offers cannot be selected by page state.

- Locked Premium cards and inline Free-section Premium examples on AI Predictions reuse AIPredictionCard with a real stored Premium prediction, a Premium override and forced lock so layouts stay consistent without changing access or inventing example probabilities.
- DashboardTipsPopup opts into DialogContent's Android-only flex-centered layout without transforms; this avoids collapsed WebView compositing while preserving web layout and Radix focus/dismiss behavior.
- Dashboard AI predictions reuse AIPredictionCard, assignTiers and premiumDisplayTier for all allocated Free/Premium picks above Live Scores; shared hooks preserve stored probabilities and access checks instead of maintaining separate dashboard pick labels or locks.

- V7 odds calibration weight is up to 35% by bookmaker count (no disagreement boost — user chose to keep model 1X2 independent). When >=3 bookmakers see a clear favourite (>=10 pts), correct_scores list the likeliest draw then the favourite's scores; probabilities unchanged.
- ai_predictions result_status is never written automatically; update-prediction-results only reads/logs. Only admin marks WON (ADMIN_WON tag via admin-mark-prediction).
