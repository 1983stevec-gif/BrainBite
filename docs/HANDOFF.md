# BrainBite — closed beta handoff

**Revision:** this file describes the commit that last changed it
(`git log -1 --format=%h -- docs/HANDOFF.md`). A hard-coded hash here was always one commit
behind, because committing the file changes HEAD.
**Written:** 2026-09-22 · **Updated:** 2026-10-15 (Round 7 harness provenance,
adaptive timing, certification reporting, export/recovery hardening, CSS diagnostics and
current package measurements; earlier evidence remains labelled historical below).

This document is the entry point. It says what is verified, what is not, who owns what is
left, and the operational details that are easy to get wrong. The other documents go deeper:

**Latest local 3D build (2026-10-06):** live 3D foliage, atmosphere, water and authored material assets are finished and bundled in the Windows build. See [3D_POLISH_DELIVERY_2026_10_06.md](3D_POLISH_DELIVERY_2026_10_06.md) for exact artifact hashes, visual evidence and failed-run disposition. Final results: 291/291 units, 11/11 smoke, static/native checks passed; the full browser run passed 249/252 and all three remaining cases passed twice in focused verification. This is coverage of all 252 cases, not one clean full-suite invocation. The unsigned playable executable and installer are in `BrainBite-3D-Polish-2026-10-06` in the task outputs folder. No production deployment or merge is claimed.

**Previous local visual build (2026-10-04):** the substantial public home/battle redesign and Windows executable are recorded in [AUDIT_BUILD_PLAN_2026_10_02.md](AUDIT_BUILD_PLAN_2026_10_02.md), including the coordinator delivery section. Current local results are 291/291 units, 11/11 smoke checks, all 251 browser cases covered with six corrected focused reruns, and 30/30 real Firestore emulator tests. The report distinguishes initial failures, final native artifacts and external rollout gates; the older counts below remain historical. The unsigned installer and playable executable are in the task outputs folder named `BrainBite-Visual-Upgrade-2026-10-04`. Production Firebase rules and clients require coordinated rollout; no production deployment or merge is claimed.

| Document | Contents |
|---|---|
| `docs/CLOSED_BETA_READINESS.md` | Verified surface, evidence inventory, defect ledger, external gates, rollback |
| `docs/BRAINBITE_PRODUCTION_GOAL.md` | The product plan and the dated progress ledger |
| `docs/GATE_8_*` | Operator checklists and review packets for the external gates |
| `docs/archive/` | Superseded plans, audits and handoffs (history only; do not act on them) |

`AGENTS.md` points here and nowhere else.

**Round 7 operational refresh (2026-10-15):** test-server reuse now fails closed unless the
server exposes the SHA-256 of this checkout's `index.html`; smoke runs print and persist their
effective timeout budgets, and the performance probe polls readiness and prints each scene's
budget. Local certification now distinguishes a clean pass from retry-recovered flakiness.
Profile exports use an explicit field allowlist plus recursive credential redaction, and the
unreadable-save quarantine retains only its newest bounded snapshots. These are implementation
behaviours. Mobile-layout cases now assert text clipping and initial-viewport placement more
directly; the CSS gate detects unallowlisted `!important` shadowing; and serverless workflow
actions use verified Node-24-compatible majors. None of this is a new browser-suite,
certification, device, production, or human-review result.
See [`ENHANCEMENT_PLAN_2026_10_15.md`](ENHANCEMENT_PLAN_2026_10_15.md).

**Independent follow-up (2026-09-27):** see
[`AUDIT_BUILD_PLAN_2026_09_27.md`](AUDIT_BUILD_PLAN_2026_09_27.md). The review CLI
still had mixed-batch partial writes and no rollback after validator failure;
the manifest returned by `getReviewManifest()` still omitted approvals/findings
despite the earlier description below. The follow-up fixes those issues, validates
reviewer metadata and repairs Windows smoke readiness/cleanup. Independent
subagent reviews then exposed linked-JSON rejection and harness synchronization
gaps, also fixed. Final local verification records **267/267 unit, 220/220 browser (zero
retries), 15/15 repeated targeted cases, and 11/11 smoke checks pass** after the final
digest-gate acceptance fix. The current scoped recheck passes
`node --test tests/content-review.test.mjs` (**25/25**) and
`npm run check:content-review`; the full suite was not rerun in this pass. Earlier
failed full runs remain recorded in the audit. No remote CI, native, device, educator, or
external certification is claimed here.

---

## 1. Where the project stands

The earlier baseline is merged to `main` (PR #1, merge commit `6b43a59`). The PR #2 branch
and its CI/native results are historical evidence, retained below with that label; they are
not current Cycle 2 verification. The current scoped result is the local content-review
recheck recorded above. Under decision D6, Steve performs the eventual merge.

Three items are deliberately **not** done:

- **Nothing is published.** GitHub Pages is not enabled, so the `pages` workflow fails with
  `Get Pages site failed`. The PR must be merged and the repository setting enabled before
  the app can be reached from Pages (§3).
- **No content is approved.** The educator gate is external and 75 records are pending. The
  tooling to run that review is complete and hardened (§5), but approving content is not a
  step an automated agent can take on a reviewer's behalf.
- **External certification remains open.** Real-device checks and human accessibility,
  Spanish, legal/privacy, and screen-reader reviews are listed in §3 and remain owner work.

---

## 2. Verified now

Rows labelled current are local audit results after the final digest-gate fix. Historical PR #2 rows are not current
verification, and no remote CI, native, device, educator, or external certification is
claimed.

| Gate | Command | Result | Evidence |
|---|---|---|---|
| Focused content-review tests | `node --test tests/content-review.test.mjs` | **25/25** in the current scoped recheck | local console |
| Content review gate | `npm run check:content-review` | PASS, 105 records and 0 digest mismatches | local console |
| Current integrated unit run | `npm run test:unit` | **267/267**, zero failed/skipped | final local audit |
| Current smoke inventory | `npm run smoke` | **11/11**, including Chrome+Edge Windows matrix | final local audit |
| Current browser suite | Local audit run | **220/220, zero retries** | final local audit |
| Historical local certification | `npm run certify:local` | **17/17 stages**, 210 browser cases, 11/11 smokes | historical `release-evidence/local-certification.json` |
| Historical PR #2 remote CI | GitHub Actions | **211 browser tests, zero retries**, 11/11 smokes, clean tree, and Firestore job pass; historical only | Actions runs 36316190009 and 36316192782 |
| Historical PR #2 native shell | `npm run native:verify` and `npm run native:verify:runtime` | 100 runtime files; one snapshot after a 10-second startup wait found no TCP listener in the app/WebView2 process tree; historical only | PR #2 records |

Latest recorded measurements (not guarantees; startup is load-sensitive and the Bubble
Reef draw-call figures are from a single run):

| Metric | Measured | Budget |
|---|---:|---:|
| Startup (desktop) | 2,798 ms in one load-sensitive run | 3,000 ms |
| Save latency (desktop p95 / max) | 6.6 ms / 7.2 ms | 250 ms / 1000 ms |
| Save latency (mobile p95 / max) | 10.1 ms / 10.3 ms | 250 ms / 1000 ms |
| 3D payload (five GLBs + two authored raster surfaces) | 3,459,795 bytes raw / 1,085,948 bytes gzip / 681,340 bytes brotli | 4,194,304 bytes raw |
| Memory | ~29 MB in one run | 512 MB |
| Jungle draw calls | up to 174 home / 136 battle in one run | 200 |
| Bubble Reef home draw calls | 143 desktop / 145 mobile in one run | 200 |
| Triangles | up to ~126,000 in one run | 250,000 |

The 2026-10-15 `npm run measure:payload` output covers all seven packaged 3D assets and reports
**3,459,795 bytes raw / 1,085,948 bytes gzip / 681,340 bytes brotli** (rounded: **3,379 KB /
1,060 KB / 665 KB**). The raw total is within its 4,194,304-byte budget by 734,509 bytes.
These are transfer-size measurements, not startup or physical-device performance claims.

Device-only metrics — frame pacing, long-task tails, scene load, asset load — are recorded as
**unverified** in every probe run. They need real hardware.

---

## 3. Not verified — external gates and owners

None of these can be closed from code. They are re-stated in
`docs/CLOSED_BETA_READINESS.md` §6.

| Gate | Owner | Requirement |
|---|---|---|
| **Enable GitHub Pages** | Steve | Settings → Pages → Source: **GitHub Actions**. Until this is set, `pages` fails on `main` and the app is not published. This is the only step that unblocks shipping |
| Educator review of 75 records | Human reviewer | `npm run review:packet`, then approve or reject per record (§5) |
| Physical-device matrix | Steve | `docs/GATE_8_4_OPERATOR_CHECKLIST.md` (phones, tablets, Chromebook, controller) |
| Screen-reader pass | Human reviewer | `docs/GATE_8_5_SR_OPERATOR.md` |
| Spanish fluency review | Human reviewer | `docs/GATE_8_5_SPANISH_INVENTORY.md` |
| Legal / privacy sign-off | Human reviewer | `docs/GATE_8_5_LEGAL_CLAUSE_MAP.md` |
| Production domain, HTTPS, support contact | Steve | `docs/GATE_8_6_OPERATOR_CHECKLIST.md` |
| Production Firebase delete/export, cross-family denial in logs | Steve | Needs a signed-in production session. Sign-in, rules deploy, push and two-session pull were done on `brainbite-prod` on 2026-09-02; see `release/v14-evidence.json` → `batch8.firebaseProductionScope` for exactly what was and was not exercised |
| Store packaging and signing | Steve | The current installer is unsigned |

---

## 4. Repository map

**Runtime package** (what ships; staged by `scripts/stage-site.mjs`, verified by
`npm run check:stage`): `index.html`, `app.js`, `styles.css`, `brainbite-core.mjs`,
`sw-register.js`, `service-worker.js`, `manifest.webmanifest`, `fonts.css`,
`privacy.html`, `terms.html`, `support.html`, `content/`, `presentation/`, `vendor/three/`,
`assets/`, `icons/`, `audio/`.

**Content review**: `content/content-review-manifest.js` (105 records; generated rows plus
two hand-maintained data blocks, `EDUCATOR_APPROVALS` and `REVIEWER_FINDINGS`).

**Tooling** in `scripts/`: ten `check-*.mjs` static validators, `validate-*.mjs` gates,
`smoke-runner.mjs`, `probe-performance.mjs`, `certify-local-release.mjs`, `review-content.mjs`,
`gen-review-packet.mjs`, `package-manifest.mjs`, `measure-payload.mjs`, `serve.mjs`,
`stage-site.mjs`, and `scripts/blender/` for the authored 3D kit.

**Tests** in `tests/`: 26 unit files plus 8 Playwright specs.

---

## 5. Working the educator review

The gate is a **reviewer's judgement recorded as data**, tied to an exact source digest.

```powershell
npm run review:packet                     # writes the printable sheet + JSON
npm run review:list                       # pending identities, one per line
npm run review:approve -- --reviewer <id> --role <role> --ids <file|id,id> [--dry-run]
npm run review:reject  -- --reason "<finding>" --reviewer <id> --role <role> --ids <file> [--dry-run]
```

- `release-evidence/content-review-packet.html` carries the content plus a **seven-point
  rubric**: correctness, age-appropriateness, clarity, distractor quality, feedback,
  alignment, bias and safety.
- An **approval** is recorded against the source digest shown. Editing the content afterwards
  invalidates it automatically — the gate then fails and the record returns to pending.
- A **rejection** quarantines the record: it can never be approved, never becomes
  production-eligible, and any earlier approval is cleared. It stays visible in the packet
  with the finding.
- Both outcomes are written as data and the validator runs immediately afterwards, so an
  inconsistent manifest fails the gate rather than being written.

Current state: **105 records, 30 production-eligible registry missions, 75 pending, 0
approved, 0 rejected** (0 digest mismatches).

---

## 6. Architecture notes that matter when changing things

- **Presentation is a swap layer.** `presentation/presentation-adapter.mjs` chooses `dom`,
  `webgl`, or `match`. `capability.mjs` resolves `?presentation=`, `?webgl=`, `?match=`, then
  `localStorage['bb-presentation']`, defaulting to `webgl` **only if** `canUseWebgl()`.
  MATCH mode renders DOM/CSS reference plates and does **not** need WebGL — that is why
  `shouldEnableMatch()` intentionally skips the capability check.
- **A lost WebGL context must never render.** Both scenes route every render through
  `renderFrame()`, which checks `renderer.getContext().isContextLost()` as well as the
  event flag, because the context reports lost synchronously and the event arrives later.
  On loss the app keeps 3D for a 1.5 s restore window, then falls back to the classic DOM
  presentation without losing the mission.
- **Content is fail-closed by digest.** `content/content-review-manifest.js` records a source
  digest per record; `brainbite-core.mjs` gates production content on it. Registry missions
  are production-eligible; everything else needs an approval.
- **Saves use three generations.** `bb-core-v3`, `-back`, `-recovery`, plus a
  `-pre-operation-rollback` written before destructive parent actions. The generation policy
  lives in `content/storage-copies.js` and is unit-tested. Capacitor can add a mirror outside
  the WebView (`bb-core-v3-native-mirror`, Capacitor Preferences), used only when all three web
  generations are unreadable at boot. Tauri has no native mirror store, so its Windows shell
  does not add that copy.
- **Exports are allowlisted and credential-aware.** Exported profiles are reconstructed from
  an explicit field allowlist and then recursively scrubbed using case-insensitive,
  synonym-aware credential detection. Unknown future profile fields are intentionally omitted
  until the schema and tests are updated: confidentiality is preferred over automatic forward
  compatibility for undeclared fields.
- **Unreadable-save retention is bounded.** `bb-core-v3-unreadable-quarantine` retains the
  three newest corruption-event snapshots, prunes oldest first, and records pruning diagnostics
  (including counts, generation keys, byte lengths and fingerprints). The newest snapshot is
  preserved when older data is migrated or a replacement write cannot be completed.
- **Native shells are detected in one place.** `presentation/platform.js` (classic script,
  before `app.js`) reports `web`, `capacitor`, `tauri`, or `simulated` (`?native=1`, tests
  only). In a native shell: no service worker, footer/outbound links need the family PIN,
  Android back is routed to `handleNativeBack()`, haptics follow the Vibration setting. The
  web build is unchanged. `tests/native-shell.spec.js` covers a **browser simulation**:
  its mirror uses `localStorage`, Android back is dispatched directly, and `lastHaptic` is
  recorded before any native plugin call. It does not verify interactive Capacitor
  Preferences, Haptics, or App integration; that native behavior remains unverified.
- **The service worker precache is a fixed list.** Adding a runtime asset means updating
  `service-worker.js` *and* the stage allowlist, then bumping the cache name
  (the current versioned cache name is defined in `service-worker.js`) so clients re-precache.
- **Fonts are self-hosted and the CSP is strict** (`script-src 'self'`, `worker-src 'self'`,
  no `unsafe-eval`, no wasm compilation). Any new dependency must fit inside that; Draco did
  not (§7).

---

## 7. What this cycle changed, and why

The repository was in a state where several gates were green **for the wrong reasons**. The
recurring pattern: a test or check existed, but it never exercised the thing it named.

| Defect | Why it survived | Fix |
|---|---|---|
| Package manifest digests differed on Linux | The manifest hashed raw working-copy bytes; the Windows checkout had mixed CRLF/LF | `.gitattributes` normalises text to LF; text hashing is line-ending independent, binaries are byte-exact |
| `smoke-pwa-installability` failed only in CI | It hardcoded `D:/Codex/Brainbite` | Derives its root from the module; `check:host-paths` prevents recurrence |
| `certify:local` started a server on port 4317 | Nothing ever connected — Playwright and the smoke runner each serve 4318 | The runner starts no server; `check:test-ports` no longer exempts it |
| Certification ran 159 of 161 browser tests | `bubble-reef-preview.spec.js` was in no group | It joins the activity group; `check:certification-coverage` prevents recurrence |
| The first approval would have corrupted the manifest | A body regex cannot match an empty block, so it ran on to the next `};`, deleting every line in between | Line-based `replaceDataBlock` with a regression test |
| No approval could ever have validated | `getReviewManifest()` never exposed `approvals` or `reviewerFindings` | Both are part of the manifest object |
| The review could only approve | No rejection command existed | `review:reject` quarantines through the existing automated-reason path |
| A lost WebGL context threw in front of a child | Tests dispatched `webglcontextlost` by hand, so the real race never ran | One `renderFrame()` guard; tests use a real loss and a real restore |
| Save latency was reported as "p95" | It was the median of three samples, gated against the p95 budget | 20 samples, real median/p95/max, p95 and max gated separately |
| The native shell had no gate at all | `native:verify` existed and passed in one second, but nothing ran it. It checks that Tauri config has no `devUrl`, permissions stay empty, staged assets are used, and native-shell source has no loopback-host or listener configuration pattern. Its validation logic necessarily contains loopback literals, and runtime evidence is limited to a separate historical 10-second-startup snapshot. | Added to `release:check` and to CI |

Two things were measured and deliberately **rejected**:

- **Draco compression.** It works (693 KB vs 3,087 KB, Blender-verified) but reading it needs
  a 245–500 KB decoder, making the total a wash against 374 KB brotli — and it would cost
  `'wasm-unsafe-eval'` plus blob workers under a CSP that deliberately allows neither.
- **Blender-side mesh sharing.** `export_apply` must stay on for the bevel and armature
  modifiers, and it makes the exporter evaluate every object separately, so sharing a mesh
  datablock deduplicates nothing in the exported GLB.

---

## 8. Operational gotchas

- **Harness server reuse is provenance-checked.** `scripts/serve.mjs` exposes
  `/.brainbite-test-provenance` with the local `index.html` SHA-256. Playwright global setup
  verifies it when `BRAINBITE_REUSE_TEST_SERVER=1`; `npm run smoke` verifies it whenever the
  configured URL is already answering. A missing or different fingerprint aborts instead of
  testing a stale checkout. Let the harness start its own server unless deliberate reuse is
  required.
- **Smoke timeouts are adaptive and visible.** Run `npm run smoke`; use
  `npm run smoke -- --only <name>` for a focused smoke or `--timeout <ms>` for an explicit
  per-script override. By default each script gets four times its previously measured duration
  plus 60 seconds, with later scripts allowed to scale for observed host slowdown and every
  budget capped at 600 seconds. Each `BUDGET` line and the JSON report record the effective
  timeout and basis. `npm run probe:performance` polls scene readiness rather than sleeping for
  one fixed interval and prints each effective scene-settle budget.
- **Read certification status literally.** `npm run certify:local` writes top-level `status`
  and `summary.flaky`. `passed` means every stage passed without a retry-recovered browser test;
  `passed-with-retries` means no stage failed but at least one browser test passed only on retry;
  `failed` means at least one stage failed. Retry-recovered tests currently do not make the
  command fail; whether they should is an owner decision. Certification still does not close
  external gates.
- **`check:evidence` needs a clean tree.** Commit before running it, or it fails by design.
  Test and smoke runs no longer write tracked files (they write to `.playwright-results/`),
  so `release:check` can be run twice in a row. To update the committed screenshots in
  `docs/references/spike/` and `release-evidence/smoke-report.json` on purpose, run
  `npm run evidence:refresh` and commit the result. `certify:local` promotes automatically.
- **`check:evidence` also compares the branch** recorded in `release/v14-evidence.json`
  (`main`). On a feature branch use `npm run check:evidence:ci`.
- **Run long suites in the foreground.** Backgrounded browser runs get interrupted on this
  host and record no verdict.
- **Under machine load, WebGL mount and `page.reload` timeouts appear.** Every instance
  observed passed in isolation. Treat one as inconclusive, re-run the spec, and only then
  call it a defect. The certification's browser groups retry once, matching CI, and record
  flaky counts so a retry stays visible.
- **Test port is 4318**, overridable with `BRAINBITE_TEST_PORT`. `check:test-ports` fails any
  harness that hardcodes a different loopback port.
- **Headless WebGL is software-rasterised** (~600 ms of frame time), which is why save
  latency is gated on the DOM path (`?match=0&webgl=0`). Do not "fix" that by measuring 3D.
- **Rebuilding the Blender kit is not byte-reproducible.** Same Blender 5.2.40 and the same
  committed script: three of five GLBs rebuild identically, the kraken differs by one
  accessor and 4,456 bytes, the mascot by 4 bytes. Verify assets against the committed
  manifest (`--verify-only`), do not expect a rebuild to match.
- **Not every test file runs in `test:unit`, by design.**
  `tests/firebase-security-rules.test.mjs` needs `FIRESTORE_EMULATOR_HOST`; CI runs it in the
  `firestore-rules` job under `firebase emulators:exec` with `REQUIRE_FIRESTORE_EMULATOR=1`
  so a missing emulator fails instead of skipping; `tests/native-packaging.test.mjs` runs inside `npm run native:verify`, which
  needs the native staging step first.
- **Line endings.** `.gitattributes` stores and checks out LF for text files. A file written
  with CRLF will show as modified.
- **New file types** need adding to the allowlist in `scripts/stage-site.mjs`, then
  `npm run package:manifest`.
- **After changing any packaged file**, run `npm run package:manifest`; `check:stage` will
  tell you, and it now names the right command for a stale digest.
- **CSS checks distinguish blockers from inventory.** `npm run check:css` fails on a new,
  unallowlisted overlapping `!important` shadow. Run
  `node scripts/check-dead-css.mjs --verbose` to print the complete duplicate-declaration
  diagnostic; the current output reports 134 duplicate selector declarations.

---

## 9. Next moves, in order

0. **Review and merge the implementation** (Steve, per D6). PR #2's pushed/mergeable state
   and its CI, Firestore, and Windows certification results are historical records, not
   current verification. `npm run release:check` invokes the main-only, clean-tree evidence
   check, so use `npm run check:evidence:ci` on a feature branch.
1. **Enable GitHub Pages** (Steve, one setting). Then confirm the `pages` workflow goes green
   on `main` and the app is reachable.
2. **Circulate the review packet** and run `review:approve` / `review:reject` for the 75
   pending records. This is the only gate that changes what content ships.
3. **Device matrix** on real hardware (`docs/GATE_8_4_OPERATOR_CHECKLIST.md`), which is also
   what converts the device-only performance budgets from unverified to measured.
4. **Accessibility, Spanish, and legal review** by their owners.
5. **Production domain, HTTPS, support contact, and live Firebase delete/export**.
6. **Store packaging and signing** if a native distribution is wanted.

Engineering work that is *not* blocked but is also not required: `app.js` is still a large
classic script (measured `render()` at 5–6 ms, so not a current bottleneck), and the 3D
payload could be revisited only if a decoder arrives for another reason.

### Known follow-ups

- Use [`CSS_CASCADE_REVIEW_2026_10_15.md`](CSS_CASCADE_REVIEW_2026_10_15.md) as the companion
  review; classify the current 134 duplicate CSS declarations rather than deleting them
  mechanically.
- Resolve the owner decisions already recorded in
  [`ENHANCEMENT_PLAN_2026_10_15.md`](ENHANCEMENT_PLAN_2026_10_15.md) and the dated audit/build
  plans, including retry policy, Expedition/offline policy, currency legacy boundaries,
  review-write atomicity, and the external gates.

---

## 10. Decisions (recorded 2026-09-25)

Steve accepted the audit's recommendations for D1, D6 and D11–D14 on 2026-09-25 and asked
for the art pass (so D7 follows its recommendation). Rows marked *recommended* are still
Steve's to confirm. Change any row here, with a date, if it changes.

| ID | Decision | Choice |
|---|---|---|
| D1 | Primary launch channel | Web PWA on GitHub Pages first (closed beta); Windows installer later |
| D2 | Chompgrid | *Recommended:* park until the BrainBite beta ships; keep it in its own private repo |
| D3 | Educator for the 75 records | **Open** — Steve to name reviewer and deadline |
| D4 | Beta scope | *Recommended:* ship with the 30 registry missions; add records as they are approved |
| D5 | Production domain + support email | **Open** — needed for Gate 8.6 |
| D6 | Commit authority | Agents work on branches and open PRs; Steve merges |
| D7 | Art direction | Painted textures + better lighting on the current kit, plus painted far backdrops |
| D8 | Payload budget | *Recommended:* stay at 4,096 KB raw; pay for new art by optimising |
| D9 | Bite commission | **Open** — needs Steve's budget approval |
| D10 | AI generation | *Recommended:* props/blockouts only on a paid plan; never the final Bite |
| D11 | Lives | Hearts refill and progress is kept (no full-mission restart) |
| D12 | Timed mode | Parent-enabled only, off by default |
| D13 | Boss phases shown to kids | 3 |
| D14 | Mobile wrapper | Capacitor for iOS/Android; Tauri stays for Windows |

---

## 11. Rollback

`docs/CLOSED_BETA_READINESS.md` §7 has the full procedure. The short version:

- **Code**: the package is staged from one revision; rebuild from the previous revision.
  Nothing in the package mutates the repository. Reverting the merge on `main` is safe and
  reversible.
- **Learner data**: three generations plus a pre-operation rollback snapshot; a corrupt
  primary recovers automatically from a distinct known-good snapshot.
- **Content**: removing an approval returns that record to non-production immediately,
  without touching the content itself.
- **Service worker**: bump the cache name to force every client to re-precache.
- **Native shell**: export progress from Parent → Recovery before uninstalling as a precaution.
  Whether the installer removes every profile-storage file on uninstall is unverified because
  no automated install/uninstall test exercises that behavior.
