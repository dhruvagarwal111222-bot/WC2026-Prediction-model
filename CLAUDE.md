# WC26 ORACLE — FIFA World Cup 2026 Prediction Model

A self-contained, single-file React artifact that predicts every remaining WC2026 match
(group finales → Final) from real data via a bivariate-Poisson Monte-Carlo engine. Dark
"stadium" analytics dashboard. **Ground rule: no fabricated data — missing inputs are flagged
`[unavailable]`, never invented.**

## Architecture

The engine is **one source of truth** that is compiled into the artifact:

```
wc-engine.test.mjs   ← EDIT THIS for all engine logic. ES module + Node self-test (auto-runs on import).
   │  node mkengine.mjs   strips `export`, wraps as `const WC=(function(){…})()` IIFE, appends
   │                      FLAGS + liveTables/teamMatches/h2hFor, and a HARD-CODED api return list.
   ▼
engine.v2.js         ← GENERATED. Do not edit.
   │  node inject.mjs     replaces the WC IIFE block inside index.src.html
   ▼
index.src.html       ← EDIT THIS for UI/JSX only (the engine block is overwritten by inject).
   │  node build.mjs      precompiles the JSX (Babel, classic runtime) → drops the Babel CDN
   ▼
index.html           ← GENERATED, shippable artifact. Do not edit.
```

**Full rebuild after an engine change:** `node mkengine.mjs && node inject.mjs && node build.mjs`
(UI-only change: just `node build.mjs`). Preview: `node server.mjs` (port 4321, serves index.html).

### Engine model (in `wc-engine.test.mjs`)
- **Composite scalar rating** (who's favoured): weighted blend of 5 INDEPENDENT signals —
  `WEIGHTS = {fifa, elo, value, form, hist}` (live) / `PRIOR_W` (no-leakage backtest). Then
  injuries, continental prior, host bump. Weights renormalise over whatever a team has.
  **No bookmaker odds in the rating** — odds are devigged for the UI "vs Market" benchmark only.
- **Attack/defence (bivariate Poisson)** `buildAD()`: each team gets attack `A` and conceding `D`
  multipliers. **Dominance** (level) comes from the opponent-adjusted rating; **openness**
  (high-event vs compact, schedule-robust = total goals for+against) comes from the per-90
  tournament data (`TD`) and is Bayes-shrunk toward neutral. This DECOUPLES attack from defence
  (e.g. Sweden = high both) — the key model fix. λ = `MU0 · A_scorer · D_opponent`, then H2H nudge,
  GK save% adjustment, Dixon-Coles low-score correction (`RHO`), host/altitude.
- **`CUR_AD`** is the module-level attack/defence map xgCode reads; `effectiveRatings()` sets it to
  LIVE, `priorRatings()` to the no-leakage prior. Keep them consistent with the `eff` being scored.
- **Monte Carlo** `monteCarlo(N,seed,upset)`: 20k sims, seeded mulberry32, official FIFA tiebreaks
  (pts→GD→GF→H2H mini-table), best-8-thirds with constraint matching. Group games CAN draw;
  knockouts force a winner via ET + shootout (real penalty records).

### Data provenance (all real, fetched)
`FIFA` (wikipedia/whereig, 48/48) · `ELO` (eloratings.net World.tsv, 48/48) · `VALUE` (Transfermarkt) ·
`HISTWC` · `TD` per-90 box scores [gls,ga,sot,opp_sot,gk_save,mp] across 10 tournaments
(`TOURNAMENT_WEIGHTS`) · `INJURIES` (ESPN, 10 teams) · `H2H` (6 marquee) · `SHOOTOUT` (3 real, rest
default) · `ODDS` (ESPN, benchmark only, 44/48). xG is synthetic: `sot × 0.32`.

## Current calibration (no-leakage prior, 48 completed MD1-2 games)
- **Winner accuracy: 30/34 decisive = 88.2%** (was 29/34 = 85.3% pre-rebuild).
- **RPS 0.1515** (was 0.1561; lower=better, good football ≈0.19). Exact scorelines 17%. Avg λ 2.84.
- The 4 misses are genuine upsets (Türkiye lost to AUS *and* PAR despite being higher-rated by
  every signal; KOR-CZE & CIV-ECU coin-flips). **~88% is the honest ceiling** — 95% only reachable
  by leakage or overfitting the 34-game sample, which is rejected on integrity grounds.

## NEVER edit directly
- `index.html` and `engine.v2.js` — both generated. Edits are overwritten by the build.
- The `const WC=(function(){…})()` block inside `index.src.html` — overwritten by `inject.mjs`.
- **Never invent missing data** — a null stays null and drops from the blend (renormalised).
- **Keep bookmaker odds out of `effectiveRatings()`** — independent rating only.
- Real results stay badged `FT`; all model outputs stay badged `pred`.
- Run `node wc-engine.test.mjs` after every engine change; keep changes only if calibration/RPS improves.

## Helper scripts
- `diag.mjs` — full no-leakage diagnostic (RPS, Brier, scoreline %, draw calibration by rating-gap
  bucket, worst predictions, data-coverage audit, MC 20k-vs-50k stability).
- `deliver.mjs` — generates the deliverables: per-remaining-match P(draw)+W/D/L+top-3 scorelines,
  knockout projections, trophy probabilities, low-confidence team list.
- The Node self-test in `wc-engine.test.mjs` honours `MCN=<n>` to shrink Monte-Carlo for fast imports.
