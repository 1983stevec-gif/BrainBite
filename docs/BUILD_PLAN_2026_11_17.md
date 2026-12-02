# BrainBite Build Plan — 2026-11-17

Written during a pause in round 9. It records what is verified (observed command
output only), what is in flight, and everything that still needs doing, in the
order it must land. Companion documents: `docs/AUDIT_BUILD_PLAN_2026_10_15.md`
(the defect ledger this plan drains), `docs/ENHANCEMENT_PLAN_2026_10_15.md`,
`docs/HANDOFF.md` (operational entry point).

## Repo state

- Rounds 1-8 committed and pushed through `c431027`; CI green (fast `test` job,
  3 browser shards, firestore-rules; last run 7m8s).
- Round 9 is **uncommitted** in the working tree: 45 files changed
  (+1,430/−443), two new plate assets (233,406 B and 259,083 B, 1024×682), and a
  new `tests/service-worker-lifecycle.test.mjs`.
- Untracked `Brainbite-local-backup/` and `brainbite-unity/` are the owner's
  own files, not created by any worker brief. They are excluded from every
  commit and untouched by all workers. Their disposition is an owner decision.

## Verified in round 9 so far (observed only)

| Cluster | Result observed |
|---|---|
| MATCH plate assets shipped to `assets/art/` | both plates valid, staged via `.jpg` allowlist entry |
| Mastery recoverability (`brainbite-core.mjs`) | recent-window criterion, monotone merge, fresh-evidence schedule, honest parent insights, ledger bounded; core tests green |
| Content defects | missions 12/14/19-20/21 fixed; teaching explanations added to 30 registry missions + 40 JSON sets; `selectLesson()` returns null when complete; 70 digest rows refreshed; `check:content` + `check:content-review` pass; APPROVALS/FINDINGS still empty |
| Firebase validator semantic widening | exact ordered-conjunction validation; mutation tests assert named errors; 29 passed / 1 emulator-skipped |
| CI shard balance | shard 3 runs 2 workers (`.github/workflows/ci.yml:62-65`); YAML parses; **CI evidence pending** |
| 3D ownership/tiers | 56 clone-owned bone textures disposed, 0 shared disposals; low tier 9→5 trees, 78→68 geometries; saved Bit actions drive the companion; 4/4 focused browser, 14/14 focused unit |
| WebGL toast assertion | robust 10s semantic wait; 3/3 focused runs |
| Evidence declaration | branch/commit honest, unsubstantiated claims now `UNVERIFIED`; live cross-check 301 unit / 12 specs at 3.3s; `check:evidence` passes |
| app.js integrity cluster | 10/10: Code Bridge criteria + stale state cleared, Bit lesson progression, typing classification, first-run retirement + assisted guidance, Full Backup time ledger + single-profile import (v4, v2/v3 compatible), redaction precision, install gate, WASD inert under Expedition; focused 10/10 in 1.3m |
| Service worker coherence | no mid-mission takeover (updates apply after tabs close), failed installs surfaced, static imports mandatory, prior complete cache preserved, plates precached; lifecycle proof 1/1. Residual: Phase 2 item 8 |
| Expedition accessibility | 5/5: visible focus targets, single announcement (counter outside live regions), inert dialog background, state-aware focus restoration, transparent portal removed from Tab order; 14/14 in 3.0m. Note: spec now reloads once online to match the SW no-takeover policy — serial pass re-checks this interaction |
| MATCH behaviour | 4/4: answer consumption persists across remounts, plate 404/late-load falls back to classic (8s), hotspots get explicit pixel geometry on load/resize (painted controls hit, old centers miss), toast matches `100 × combo`; 20/20 in 1.5m; plate refs at `assets/art/` verified |

Three failures observed under concurrent load, **pending classification**
(genuine vs stale expectation vs interference): webgl spec odd/even explanation
mismatch; webgl spec 3-stars-vs-2; unit accessibility feedback failure
(300/301). No classification is trusted until the serial pass.

## Phase 0 — finish in flight (already dispatched, no new work)

**Complete 2026-11-17 — all four clusters returned, focused specs green.**
What each proved is recorded in the table above. Nothing below runs until the
owner says go.

Four review-and-complete workers finishing partial edits that are already in
the tree. Acceptance per brief: focused specs green, counterfactual per fix,
`node --check`, `git diff --check`.

1. MATCH behaviour (`presentation/match-plates.mjs`, `tests/match.spec.js`) —
   answer consumption, plate-load failure fallback, hotspot re-derivation,
   toast/award consistency, `assets/art/` references.
2. app.js integrity cluster (`app.js`, `tests/release.spec.js`) — Code Bridge
   criteria + stale evidence, Bit lesson progression, typing read-aloud
   classification, first-run retirement + guided-answer classification, Full
   Backup time ledger + single-profile import, redaction precision, install
   prompt gate, classic WASD inert under Expedition, conditional MATCH
   consumption in the routing layer.
3. Service worker coherence (`service-worker.js`, `sw-register.js`,
   `tests/service-worker-lifecycle.test.mjs`) — no mixed revisions mid-mission,
   surfaced install failure, static imports never optional, no deleting a
   complete cache for an incomplete one, MATCH plates precached.
4. Expedition accessibility (`presentation/expedition-ui.mjs`, `expedition.css`,
   `expedition-scene.mjs`, `tests/expedition.spec.js`) — focus targets, single
   announcement, dialog inertness, focus restoration, labelled portal control.

## Phase 1 — close round 9 (dispatch after Phase 0)

1. **Smoke/capture hardening** — owns `scripts/smoke-runner.mjs`,
   `scripts/smoke-*.mjs`, `scripts/capture-*.mjs`, `presentation/boot.mjs`.
   Robust budget basis (median/floor, clamps reported); strengthen the four
   overstating scripts (completion-pusher, match-multiworld, gate84-viewports,
   pwa-installability); fix `capture-webgl-spike.mjs` writing into a tracked
   `scripts/docs/references/spike` path; give capture scripts final predicates;
   verify the landed `boot.mjs` parent gate. Runs after Phase 0 because its
   scripts assert MATCH/SW/PWA behaviour. Acceptance: `npm run smoke` green with
   printed budgets; every capture script fails on a deliberately broken state.
2. **Serial verification** (exclusive: no other browsers) — `npm run test:unit`;
   `npm run check:static` (only the expected stale-manifest finding is
   acceptable); focused specs (match, release, expedition, webgl,
   service-worker-lifecycle); `npm run smoke`. Classify the three pending
   failures and anything new: genuine regression / stale expectation /
   interference. No fixes in this pass.
3. **Fix workers** for whatever step 2 finds genuine, one writer per file.
   Content-text expectation updates go to the owning spec, never the validator.
4. **Finalizer** (exclusive, last writer) — `node scripts/check-stage.mjs`, set
   `CACHE` in `service-worker.js` to the printed key, `npm run package:manifest`
   (expect ~107 files incl. both plates), `check:stage` + `check:static` must
   pass, re-measure unit/spec counts and update `release/v14-evidence.json`
   (counts only; `result` stays `UNVERIFIED` unless a gate substantiates it),
   `check:evidence` passes, report the exact commit file list.
5. **Docs** — round-9 section in `docs/HANDOFF.md`; mark the drained items in
   `docs/AUDIT_BUILD_PLAN_2026_10_15.md`; observed figures only.
6. **Commit and push** — everything except `Brainbite-local-backup/` and
   `brainbite-unity/`.
7. **CI watch** — all shards + firestore-rules green; shard 3 logs
   `using 2 workers` and lands under ~7 minutes; per-shard totals equal.
8. **Round-9 report** to the owner.

## Phase 2 — wave 10 (product, High first)

1. **BrainBase stage machine (High)** — `brainbite-core.mjs` +
   `tests/brainbase.spec.js`: unlock predicate/thresholds for stages;
   `advanceTo` marks the stage the child finished, not the destination;
   Continue must not regress a completist to `child-profile`; fresh-profile
   Advance gets a handler; hub copy consistent with world gates; mission
   completion updates the hub.
2. **Storage bounds (Medium)** — `app.js` (+`index.html` copy): cap Code Lab
   projects and tombstones; prune deleted profiles from the time-usage map;
   bound quarantine pruning diagnostics and sync event payload bytes; the
   refused-save message must stop saying "Your progress is saved."
   (`index.html:412`). Target: heavy profile well under the 5 MiB origin floor
   (audit measured ~3.2 MiB, ~14 MiB worst case with quarantine).
3. **Parent insights honesty remainder (Medium)** — the parent percentage
   averages raw score (`app.js:2283-2286`); derive it from mastery states or
   relabel it.
4. **First-run durability (Low)** — cloud projection carries `firstRun` so
   another device does not replay the name prompt; clear the name input across
   profile switches.
5. **Adaptive selection policy (needs-decision, then build)** — same-band
   selection takes the first N in insertion order (reproduced) and
   prerequisites do not gate selection (reproduced). Write a one-page
   recommendation (band rotation + prerequisite gating), owner decides, then
   implement in `brainbite-core.mjs` with tests.
6. **CSS cascade remainder (Low)** — remove the 7 dead declarations from
   `styles.css` (each classified never-winning), decide the 1 needs-decision
   group; screenshot-diff verification like the rail fix.
7. ~~MATCH consumption check~~ — **resolved in round 9**: consumption landed in
   the MATCH layer only (`presentation/match-plates.mjs:16,242-269`,
   `consumedAnswersByGame`), duplicate-pillar counterfactual passing at
   `tests/match.spec.js:86`; the `app.js` routing needed no change.
8. **Update-prompt residual (needs-decision, small `app.js` change)** — under
   the new no-takeover service-worker policy the parent-only
   `controllerchange` reload prompt (`app.js:3161-3164`) is effectively
   unreachable mid-session; first-install silence is already proven. Decide:
   remove it as dead UX, keep it as a restart fallback, or make it a real
   parent-facing "update ready" affordance.

## Phase 3 — harness/evidence remainder

1. `certify:local` `passed-with-retries` has no release-gate effect — needs an
   owner policy (recommendation: retries allowed, `flaky` must be 0 to ship).
2. Native manifest uses normalized hashing so two files mismatch on raw bytes —
   align or document.
3. Firestore emulator checks are CI-only; extending them to
   `release:check`/certification needs an owner decision (emulator dependency).
4. Installer reproducibility check does not exist; do not claim it until built.

## Owner decisions (blocking; Steve)

1. Merge round 9 to `main` and open/merge the PR (D6 — owner merges).
2. Enable GitHub Pages.
3. Expedition as the Windows default.
4. Time-limit scope: per-profile vs per-device (the profile-switch bypass
   follows from this), and disclosing the scope in parent copy.
5. Currency boundaries.
6. Adaptive selection policy (Phase 2 item 5).
7. Fresh-install offline proof procedure (needs a real device).
8. Certification flaky policy (Phase 3 item 1).
9. Disposition of `Brainbite-local-backup/` and `brainbite-unity/` (commit,
   ignore, or move; `.gitignore` entry only on the owner's word).

## External gates — not claimed until validated against the real thing

Educator review of the 75 content records (APPROVALS/FINDINGS stay empty until
then) · device matrix · screen-reader validation · Spanish review · legal
review · production Firebase (emulator so far) · installer signing · sustained
no-listener proof on a real Windows device.

## Operational constraints (learned, hard-won)

- One writer per file; ≤6 concurrent browser workers, distinct ports
  (4370-4381 range in use this round); serial verification and the finalizer
  run alone.
- `PLAYWRIGHT_BROWSERS_PATH=C:\Users\djste\AppData\Local\ms-playwright` for
  every browser command.
- A stale server can hold a port while Windows reports the socket `Bound`, so
  `netstat` looks free — use `Get-NetTCPConnection`/CIM before blaming the
  test; the bubble-reef integration test now takes an OS-assigned port.
- No `package:manifest`/cache-key regeneration until the finalizer.
- Content edits require digest-row refresh in
  `content/content-review-manifest.js`; never touch APPROVALS/FINDINGS.
- No percentage that is not gate- or rubric-derived; status docs record only
  results actually run; partial is reported as partial.

## Not claimed

No device, screen-reader, Spanish, legal, production-Firebase, educator-review,
signing, publishing, or fresh-install-offline claim is made or implied by this
plan. Windows-native behaviour remains unverified without a real device.
