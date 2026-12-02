#!/usr/bin/env node
// Runs every ad-hoc smoke check under one reported runner.
//
// The smoke scripts each expected a server to already be listening, so they were never
// exercised by any gate. This runner starts one server, executes each smoke against it,
// records pass/fail with timing, and writes a report. The latest report is also retained in
// git-ignored .ui-captures/release-evidence/, which Playwright does not clear. By default the
// compatibility report and every screenshot go to .playwright-results/; `--promote` (used
// by `npm run evidence:refresh` and certify:local) writes the tracked evidence instead.
//
// Usage:
//   npm run smoke                      # every scripts/smoke-*.mjs
//   npm run smoke -- --only offline     # scripts whose name matches
//   npm run smoke -- --timeout 120000   # override every per-script timeout in ms
import { execFile } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { readdirSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { createBrainBiteServer, verifyBrainBiteServer } from './serve.mjs';
import { promoteEvidence, releaseEvidenceDir } from './lib/evidence-paths.mjs';

// Child smokes read the same switch, so their screenshots follow the report.
if (promoteEvidence) process.env.BRAINBITE_PROMOTE_EVIDENCE = '1';

const repoRoot = resolve(import.meta.dirname, '..');
const durableEvidenceDir = resolve(repoRoot, '.ui-captures', 'release-evidence');
const port = Number(process.env.BRAINBITE_TEST_PORT || 4318);
const baseURL = process.env.BB_BASE || process.env.PLAYWRIGHT_BASE_URL || `http://127.0.0.1:${port}`;

function argValue(name, fallback) {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}
const only = argValue('only', '');
const timeoutOverride = argValue('timeout', '');
const MAX_PER_SCRIPT_TIMEOUT_MS = 10 * 60 * 1000;
const RECENT_PASS_LIMIT = 5;
// These floors reflect each script's own independent browser work. They prevent a tiny or
// stale historical duration from assigning less time than the scenarios need to finish.
const WORK_FLOORS = new Map([
  ['smoke-completion-pusher.mjs', { units: 2, unitMs: 60000, label: 'DOM + MATCH paths' }],
  ['smoke-export-a11y.mjs', { units: 2, unitMs: 60000, label: 'home + battle scans' }],
  ['smoke-export-only.mjs', { units: 3, unitMs: 60000, label: 'export + recovery + delete paths' }],
  ['smoke-gate84-viewports.mjs', { units: 5, unitMs: 45000, label: 'viewport scenarios' }],
  ['smoke-gate84-windows.mjs', { units: 2, unitMs: 120000, label: 'Chromium + Edge columns' }],
  ['smoke-match-lifecycle.mjs', { units: 3, unitMs: 45000, label: 'exit + settings + completion paths' }],
  ['smoke-match-multiworld.mjs', { units: 3, unitMs: 45000, label: 'world missions' }],
  ['smoke-offline-reload.mjs', { units: 3, unitMs: 45000, label: 'online + warm + offline phases' }],
  ['smoke-parent-practice-privacy.mjs', { units: 2, unitMs: 60000, label: 'parent + privacy paths' }],
  ['smoke-pwa-installability.mjs', { units: 2, unitMs: 90000, label: 'Chromium + Edge checks' }],
  ['smoke-webgl-boot.mjs', { units: 3, unitMs: 60000, label: 'home + battle + offline phases' }],
]);
if (timeoutOverride && (!Number.isFinite(Number(timeoutOverride)) || Number(timeoutOverride) <= 0 || Number(timeoutOverride) > MAX_PER_SCRIPT_TIMEOUT_MS)) {
  console.error(`--timeout must be between 1 and ${MAX_PER_SCRIPT_TIMEOUT_MS} ms.`);
  process.exit(2);
}

const scripts = readdirSync(resolve(repoRoot, 'scripts'))
  .filter(name => /^smoke-.*\.mjs$/.test(name))
  // Never run the runner itself.
  .filter(name => name !== 'smoke-runner.mjs')
  .filter(name => !only || name.includes(only))
  .sort();

if (!scripts.length) {
  console.error(`No smoke scripts matched${only ? ` --only ${only}` : ''}.`);
  process.exit(2);
}

// Reuse a running server when there is one, otherwise own its lifecycle.
const serverIsReady = async () => {
  try {
    const response = await fetch(`${baseURL}/index.html`, { method: 'HEAD', signal: AbortSignal.timeout(1500) });
    return response.ok;
  } catch { return false; }
};
let server = null;
if (await serverIsReady()) {
  try {
    const provenance = await verifyBrainBiteServer({ baseURL });
    console.log(`Reusing verified BrainBite server (${provenance.indexHtmlSha256})`);
  } catch (error) {
    console.error(`SMOKE ABORT: ${error.message}`);
    process.exit(1);
  }
} else {
  server = await createBrainBiteServer({ port });
}

async function loadMeasuredDurations() {
  const candidates = [
    resolve(repoRoot, 'release-evidence', 'smoke-report.json'),
    resolve(releaseEvidenceDir, 'smoke-report.json'),
    resolve(durableEvidenceDir, 'smoke-report.json'),
  ];
  const measurements = new Map();
  const seenReports = new Set();
  for (const candidate of candidates) {
    try {
      const previous = JSON.parse(await readFile(candidate, 'utf8'));
      const reportIdentity = `${previous.capturedAt || ''}:${JSON.stringify(previous.results?.map(result => [result.script, result.durationMs]))}`;
      if (seenReports.has(reportIdentity)) continue;
      seenReports.add(reportIdentity);
      const source = relative(repoRoot, candidate);
      for (const result of previous.results || []) {
        if (result.status !== 'pass') continue;
        const entry = measurements.get(result.script) || { durationsMs: [], sources: new Set() };
        const history = Array.isArray(result.recentPassDurationsMs) ? result.recentPassDurationsMs : [];
        const durations = [...history, ...(history.at(-1) === result.durationMs ? [] : [result.durationMs])]
          .filter(duration => Number.isFinite(duration) && duration > 0);
        entry.durationsMs.push(...durations);
        entry.sources.add(source);
        measurements.set(result.script, entry);
      }
    } catch {
      // Try the next report. A missing or malformed local report must not hide release history.
    }
  }
  for (const entry of measurements.values()) {
    entry.durationsMs = entry.durationsMs.slice(-RECENT_PASS_LIMIT);
    entry.sources = [...entry.sources];
  }
  return measurements;
}

const measured = await loadMeasuredDurations();

function median(values) {
  const sorted = [...values].sort((left, right) => left - right);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : Math.round((sorted[middle - 1] + sorted[middle]) / 2);
}

function timeoutBudgetFor(file) {
  if (timeoutOverride) return { timeoutMs: Number(timeoutOverride), requestedMs: Number(timeoutOverride), clamped: false, basis: 'command-line override' };
  const measurement = measured.get(file);
  const work = WORK_FLOORS.get(file) || { units: 2, unitMs: 60000, label: 'browser scenarios' };
  const floorMs = work.units * work.unitMs;
  const medianMs = measurement?.durationsMs.length ? median(measurement.durationsMs) : null;
  const measuredMs = medianMs === null ? 0 : medianMs * 4 + 60000;
  const requestedMs = Math.ceil(Math.max(floorMs, measuredMs) / 1000) * 1000;
  const timeoutMs = Math.min(MAX_PER_SCRIPT_TIMEOUT_MS, requestedMs);
  const history = medianMs === null
    ? 'no recent pass samples'
    : `median(${measurement.durationsMs.join(',')})=${medianMs}ms; 4*${medianMs}+60000=${measuredMs}ms`;
  const basis = `${history}; floor ${work.units}*${work.unitMs}=${floorMs}ms (${work.label}); max=${requestedMs}ms`
    + (requestedMs > MAX_PER_SCRIPT_TIMEOUT_MS ? `; CLAMPED to ${MAX_PER_SCRIPT_TIMEOUT_MS}ms` : '');
  return { timeoutMs, requestedMs, clamped: requestedMs > MAX_PER_SCRIPT_TIMEOUT_MS, basis };
}

const run = (file, timeoutBudget) => new Promise(resolveRun => {
  const startedAt = Date.now();
  execFile(process.execPath, [resolve(repoRoot, 'scripts', file)], {
    cwd: repoRoot,
    env: { ...process.env, BB_BASE: baseURL, BRAINBITE_TEST_PORT: String(port) },
    timeout: timeoutBudget.timeoutMs,
    maxBuffer: 4 * 1024 * 1024,
  }, (error, stdout, stderr) => {
    const output = String(stdout || '');
    const diagnostics = String(stderr || '');
    // For a failure, surface the most useful line rather than the Node version banner.
    const interesting = diagnostics.split('\n').map(line => line.trim())
      .filter(line => /error|fail|expect|timeout|refused|Error:/.test(line) && !/^\s*at\s/.test(line))
      .slice(0, 2)
      .join(' | ');
    const tail = interesting
      || output.trim().split('\n').filter(Boolean).slice(-2).join(' | ')
      || diagnostics.trim().split('\n').filter(Boolean).slice(-2).join(' | ');
    resolveRun({
      script: file,
      status: error ? (error.killed ? 'timeout' : 'fail') : 'pass',
      durationMs: Date.now() - startedAt,
      timeoutMs: timeoutBudget.timeoutMs,
      timeoutRequestedMs: timeoutBudget.requestedMs,
      timeoutClamped: timeoutBudget.clamped,
      timeoutBasis: timeoutBudget.basis,
      exitCode: error?.code ?? 0,
      signal: error?.signal ?? null,
      tail: tail.slice(0, 400),
    });
  });
});

const results = [];
for (const file of scripts) {
  const timeoutBudget = timeoutBudgetFor(file);
  console.log(`BUDGET  ${file.padEnd(38)} ${String(timeoutBudget.timeoutMs).padStart(6)}ms${timeoutBudget.clamped ? ' CLAMPED' : '        '}  ${timeoutBudget.basis}`);
  const result = await run(file, timeoutBudget);
  const priorDurations = measured.get(file)?.durationsMs || [];
  result.recentPassDurationsMs = (result.status === 'pass' ? [...priorDurations, result.durationMs] : priorDurations).slice(-RECENT_PASS_LIMIT);
  results.push(result);
  const marker = result.status === 'pass' ? 'PASS' : result.status === 'timeout' ? 'TIMEOUT' : 'FAIL';
  console.log(`${marker.padEnd(7)} ${file.padEnd(38)} ${String(result.durationMs).padStart(6)}ms  ${result.tail}`);
}

const failed = results.filter(result => result.status !== 'pass');
const report = {
  schema: 'brainbite.smoke-report.v1',
  capturedAt: new Date().toISOString(),
  retention: {
    mode: 'replace-per-run',
    notice: 'This latest-run artifact is replaced by each smoke run; use capturedAt to identify when it was produced.',
  },
  baseURL,
  timeoutPolicy: {
    maximumMs: MAX_PER_SCRIPT_TIMEOUT_MS,
    measuredDurationSources: [...new Set([...measured.values()].flatMap(measurement => measurement.sources))],
    recentPassLimit: RECENT_PASS_LIMIT,
    workFloorsMs: Object.fromEntries([...WORK_FLOORS].map(([file, work]) => [file, work.units * work.unitMs])),
    overrideMs: timeoutOverride ? Number(timeoutOverride) : null,
  },
  totals: {
    scripts: results.length,
    passed: results.length - failed.length,
    failed: failed.length,
    durationMs: results.reduce((total, result) => total + result.durationMs, 0),
  },
  results,
};
const outputDir = releaseEvidenceDir;
const reportPaths = [...new Set([
  resolve(outputDir, 'smoke-report.json'),
  resolve(durableEvidenceDir, 'smoke-report.json'),
])];
await Promise.all([
  mkdir(outputDir, { recursive: true }),
  mkdir(durableEvidenceDir, { recursive: true }),
]);
await Promise.all(reportPaths.map(path => writeFile(path, `${JSON.stringify(report, null, 2)}\n`)));

if (server) await new Promise(done => { server.close(done); server.closeAllConnections?.(); });

console.log(`\n${report.totals.passed}/${report.totals.scripts} smoke checks passed in ${report.totals.durationMs}ms total child runtime`);
console.log(`Smoke report wrote: ${reportPaths.join(', ')}`);
if (!promoteEvidence) console.log('Run npm run evidence:refresh to update release-evidence/smoke-report.json.');
if (failed.length) {
  console.error(`Failed: ${failed.map(result => result.script).join(', ')}`);
  process.exitCode = 1;
}
