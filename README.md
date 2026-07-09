# WC26 ORACLE — FIFA World Cup 2026 Prediction Model

A self-contained React dashboard that takes every **real** result through the World
Cup group stage (Matchdays 1–2, as of **24 Jun 2026**) and simulates the entire
remaining tournament — the Matchday-3 finales and every knockout tie to the Final.

## Open it

Just open **`index.html`** in a browser (needs internet for the React + fonts CDNs).
It loads instantly — the React app is precompiled, no build step needed to view.

To preview via the bundled local server: `node server.mjs` → http://localhost:4321

## What it does

- **Independent composite rating — no bookmaker odds.** The model forms its own view from
  raw data: a weighted blend of **FIFA ranking (30%)**, **squad value (28%)**, **time-decayed
  WC2026 form (24%)** and **historical WC performance (18%)**, weights renormalised over
  available signals, then **injuries**, a **continental prior** and a **host bump** on top.
  Bookmaker odds are deliberately kept *out* of the model and shown only as an external
  benchmark in the Power Rankings' **vs Market** column. Every team's full build-up (with
  per-signal source and `[unavailable]` flags) is in its profile panel.
- **Match model** — rating gaps map to expected goals; scorelines from a **Poisson**
  distribution. Host advantage + **Mexico-altitude** edge; a real **head-to-head** nudge;
  knockout draws → extra time → shootout weighted by **real penalty records** (default
  0.72 where unknown). Single-match odds are computed analytically (exact Poisson).
- **Monte Carlo** — the remaining bracket (group finales, best-3rd allocation respecting
  FIFA's slot constraints, all 31 knockout ties) is replayed **20,000×** for trophy and
  stage-by-stage probabilities, each with a **95% confidence interval**.
- **Bracket** — the visual bracket shows the single most-likely path (favourite advances
  at each node) with each tie's win probability; the official R32→Final wiring is used.

### Strict sourcing — every input traceable, nothing fabricated
The composite rating is a weighted blend; weights **renormalise** over whatever a team
actually has, so a missing input is dropped and flagged `[unavailable]`, never guessed.

| Signal | Weight | Source | Coverage |
|--------|:---:|--------|----------|
| FIFA ranking | 30% | wikipedia.org | 19/48 (top-20) |
| Squad market value | 28% | transfermarkt.com | 48/48 ✓ |
| WC2026 form (time-decay) | 24% | espn.com | 48/48 ✓ |
| Historical WC performance | 18% | wikipedia.org | 48/48 ✓ |
| Injuries | (−adj) | espn.com (tracker) | listed teams |
| Head-to-head | (+adj) | wikipedia.org | marquee ties |
| Penalty shootouts | (KO) | wikipedia.org | GER/ENG/NED; else default 0.72 |
| Bookmaker odds | **benchmark only** | espn.com | 44/48 — *not in the model* |

**Hard-blocked (flagged `[unavailable]`, not faked):** oddsportal.com, 11v11.com,
worldfootball.net all returned 403 / connection-refused. So the odds cross-check and full
H2H matrix are shown as unavailable rather than substituted (historical WC performance was
recovered cleanly from Wikipedia instead). **On-top adjustments** (continental prior, host
bump, Mexico altitude) and the blend weights are labelled model *parameters*, not data.

### Controls & honesty features
- **Calibration tracker** — the model's pre-match favourite (odds+value+FIFA, no leakage)
  called **32 of 34** decisive completed matches = **94%**.
- **Model vs Market** columns in Power Rankings.
- **± CI** toggle (95% Monte-Carlo confidence intervals), **Upset mode** (raises variance),
  **Re-sim** (new 20k run).
- **Source-citation row** on every panel showing ✓ / ◑ partial / `[unavailable]`.

### Views
- **Overview** — title odds, model summary, data provenance.
- **Group Stage** — live standings, real MD1–2 results, predicted MD3 & qualifiers.
- **Knockout Bracket** — full R32→Final tree, projected winners + odds.
- **Power Rankings** — all 48 teams, sortable, with stage probabilities.
- Click **any match or team** for the full prediction breakdown.

## Real vs predicted

This is enforced visually everywhere:
- **`FT real`** badge / solid score = an actual played result, taken verbatim from public
  reporting (ESPN fixtures/results). No real score is ever invented.
- **`pred`** badge / dashed lime score = model output, not a real result.

## Files
| File | Purpose |
|------|---------|
| `index.html` | **The artifact** — open this. Precompiled, self-contained. |
| `index.src.html` | Editable source (JSX, compiled in-browser). |
| `build.mjs` | Compiles `index.src.html` → `index.html` (`node build.mjs`). |
| `wc-engine.test.mjs` | The prediction engine + Node test harness (`node wc-engine.test.mjs`). |
| `server.mjs` | Tiny static server for local preview. |

To change the app: edit `index.src.html`, then `node build.mjs`.

## Caveats & honest limitations
- **Player quality** is captured via **aggregate squad market value** (Transfermarkt), not
  scraped per-player xG/xA. FBref/SofaScore/Understat are JS-rendered and bot-protected, and
  the page-to-markdown summarizer garbles dense stat tables — embedding numbers from it would
  risk presenting fabricated "real" data. Squad value is real, fetchable, and one of the best
  single team-level proxies for player quality, so it's used as that signal.
- **Injury list is real/fetched; the per-player impact weights are model parameters** (a
  torn-ACL striker lowers the rating more than a squad player). They sit in the fundamentals
  half so the market (which already prices injuries) doesn't double-count them.
- **Head-to-head** is fetched for marquee / likely-deep matchups only — full coverage of all
  1,128 possible pairings isn't reliably available, so other ties show a "not in curated set"
  note rather than invented records.
- **Altitude** is modelled for Mexico's high-altitude venues; **rest** is computed from the
  schedule but is near-neutral in the group stage (synchronized matchdays).
- FIFA/Elo base ratings and the continental prior are estimates. Best-3rd slotting is a valid
  matching of FIFA's allowed-group constraints (no same-group R32 clashes). Snapshot as of
  24 Jun 2026; re-running reshuffles the seed (~1% wobble). Not affiliated with FIFA.
