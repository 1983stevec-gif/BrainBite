import fs from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';

const requiredFiles = [
  'release/v14-evidence.json',
  'docs/RELEASE_EVIDENCE.md',
  'docs/BATCH_8_EXTERNAL_LAUNCH_PLAN.md',
  'docs/BATCH_8_STATUS_TRACKER.md',
  'docs/CURSOR_HANDOFF.md',
  'TEST_RESULTS.md'
];

let failed = false;
const allowForeignCheckout = process.argv.includes('--allow-foreign-checkout');
for (const file of requiredFiles) {
  if (!fs.existsSync(file)) {
    console.error(`Missing ${file}`);
    failed = true;
  }
}

if (!failed) {
  const evidence = JSON.parse(fs.readFileSync('release/v14-evidence.json', 'utf8'));
  // Stable declarations: these describe the content contract, not a test count.
  const expected = {
    command: 'npm run release:check',
    result: 'UNVERIFIED',
    contentPacksValidated: 29,
    questionSetsValidated: 40,
    headlessBudgetViolations: 'UNVERIFIED'
  };

  for (const [key, value] of Object.entries(expected)) {
    if (evidence.automatedGate?.[key] !== value) {
      console.error(`Evidence mismatch for automatedGate.${key}`);
      failed = true;
    }
  }

  // Counts grow as coverage is added, so derive both expectations from the current tree.
  // Unit enumeration imports the test:unit files with a node:test registration shim: module
  // setup and top-level registration run, but hooks and test bodies do not. This currently
  // costs a few seconds rather than the several minutes required by the full unit suite.
  for (const key of ['unitTests', 'playwrightSpecs']) {
    const value = evidence.automatedGate?.[key];
    if (!Number.isInteger(value) || value <= 0) {
      console.error(`Evidence automatedGate.${key} must be a positive integer`);
      failed = true;
    }
  }

  try {
    const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    const unitCommand = packageJson.scripts?.['test:unit'] || '';
    const unitFiles = [...unitCommand.matchAll(/(?:^|\s)["']?(tests\/[^"'`\s]+\.mjs)["']?(?=\s|$)/g)]
      .map(match => match[1]);
    if (!unitFiles.length || new Set(unitFiles).size !== unitFiles.length) {
      throw new Error('package.json test:unit must declare a non-empty, duplicate-free .mjs file list');
    }
    for (const file of unitFiles) {
      if (!fs.existsSync(file)) throw new Error(`package.json test:unit file is missing: ${file}`);
    }

    const enumerator = `
      import { register } from 'node:module';
      import { pathToFileURL } from 'node:url';
      const fakeTestSource = String.raw\`
        const count = () => { globalThis.__brainbiteUnitCount = (globalThis.__brainbiteUnitCount || 0) + 1; };
        const group = (...args) => {
          const callback = [...args].reverse().find(value => typeof value === 'function');
          if (callback) callback();
        };
        for (const hook of ['before', 'after', 'beforeEach', 'afterEach']) count[hook] = () => {};
        for (const modifier of ['skip', 'todo', 'only']) {
          count[modifier] = count;
          group[modifier] = group;
        }
        count.describe = group;
        count.suite = group;
        export default count;
        export { count as test, group as describe, group as suite, count as it };
      \`;
      const fakeTestUrl = 'data:text/javascript,' + encodeURIComponent(fakeTestSource);
      const loaderSource =
        'export async function resolve(specifier, context, nextResolve) {' +
        'if (specifier === "node:test") return { url: ' + JSON.stringify(fakeTestUrl) + ', shortCircuit: true };' +
        'return nextResolve(specifier, context);' +
        '}';
      register('data:text/javascript,' + encodeURIComponent(loaderSource), import.meta.url);
      for (const file of process.argv.slice(1)) await import(pathToFileURL(file).href);
      console.log('BRAINBITE_UNIT_TEST_COUNT=' + (globalThis.__brainbiteUnitCount || 0));
    `;
    const startedAt = Date.now();
    const enumeration = spawnSync(process.execPath, ['--input-type=module', '--eval', enumerator, ...unitFiles], {
      cwd: process.cwd(),
      encoding: 'utf8',
      env: { ...process.env, NODE_NO_WARNINGS: '1' },
      timeout: 30_000
    });
    if (enumeration.error) throw enumeration.error;
    if (enumeration.status !== 0) {
      throw new Error((enumeration.stderr || enumeration.stdout || `child exited ${enumeration.status}`).trim());
    }
    const countMatch = enumeration.stdout.match(/BRAINBITE_UNIT_TEST_COUNT=(\d+)/);
    if (!countMatch) throw new Error('unit enumerator did not report a count');
    const actualUnitTests = Number(countMatch[1]);
    if (evidence.automatedGate?.unitTests !== actualUnitTests) {
      console.error(`Evidence unitTests (${evidence.automatedGate?.unitTests}) does not match live test:unit registration (${actualUnitTests})`);
      failed = true;
    }

    const config = fs.readFileSync('playwright.config.js', 'utf8');
    const matchBlock = config.match(/testMatch:\s*\[([^\]]*)\]/);
    if (!matchBlock) throw new Error('Could not read testMatch from playwright.config.js');
    const specs = [...matchBlock[1].matchAll(/'([^']+\.spec\.js)'/g)].map(match => match[1]);
    const configuredSpecs = new Set(specs.map(spec => spec.replace(/^\.\//, '').replace(/^tests\//, '')));
    if (!configuredSpecs.size || configuredSpecs.size !== specs.length) {
      throw new Error('playwright.config.js testMatch must contain a non-empty, duplicate-free literal spec list');
    }
    if (evidence.automatedGate?.playwrightSpecs !== configuredSpecs.size) {
      console.error(`Evidence playwrightSpecs (${evidence.automatedGate?.playwrightSpecs}) does not match playwright.config.js (${configuredSpecs.size})`);
      failed = true;
    }
    console.log(`Evidence live count cross-check: ${actualUnitTests} unit tests and ${configuredSpecs.size} Playwright specs (${Date.now() - startedAt} ms; test bodies not run).`);
  } catch (error) {
    console.error(`Unable to enumerate live test counts: ${error.message}`);
    failed = true;
  }

  const crossChecks = [
    ['smokeChecks', 'release-evidence/smoke-report.json', parsed => parsed.totals?.scripts, 'smoke scripts'],
    ['packageFiles', 'release-evidence/package-manifest.json', parsed => Object.keys(parsed.files || {}).length, 'packaged files']
  ];
  for (const [key, file, read, label] of crossChecks) {
    const declared = evidence.automatedGate?.[key];
    if (declared === undefined) continue;
    if (!fs.existsSync(file)) {
      console.error(`Evidence declares ${key} but ${file} is missing`);
      failed = true;
      continue;
    }
    try {
      const actual = read(JSON.parse(fs.readFileSync(file, 'utf8')));
      if (declared !== actual) {
        console.error(`Evidence ${key} (${declared}) does not match ${file} (${actual} ${label})`);
        failed = true;
      }
    } catch (error) {
      console.error(`Unable to read ${file}: ${error.message}`);
      failed = true;
    }
  }

  if (!Array.isArray(evidence.verifiedSurface) || evidence.verifiedSurface.length < 10) {
    console.error('Evidence verifiedSurface is incomplete');
    failed = true;
  }

  if (!Array.isArray(evidence.manualGateRequired) || evidence.manualGateRequired.length < 5) {
    console.error('Evidence manualGateRequired is incomplete');
    failed = true;
  }

  if (evidence.nextPhaseDoc !== 'docs/GATE_8_4_OPERATOR_CHECKLIST.md') {
    console.error('Evidence nextPhaseDoc is incorrect');
    failed = true;
  }

  try {
    if (allowForeignCheckout) {
      console.log('Evidence checkout provenance comparison skipped explicitly for CI.');
    } else {
    const branch = execFileSync('git', ['branch', '--show-current'], { encoding: 'utf8' }).trim();
    const commit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    if (evidence.git?.branch !== branch) {
      console.error(`Evidence branch mismatch: recorded ${evidence.git?.branch}, current ${branch}`);
      failed = true;
    }
    // The recorded commit must be on this line of work. Requiring exact equality with HEAD
    // would make the declaration impossible to satisfy, because committing the evidence
    // changes HEAD again; an ancestor check keeps the provenance meaningful.
    const recorded = evidence.git?.commit;
    let recordedIsOnThisHistory = false;
    try {
      execFileSync('git', ['merge-base', '--is-ancestor', recorded, 'HEAD'], { stdio: 'pipe' });
      recordedIsOnThisHistory = true;
    } catch {
      recordedIsOnThisHistory = false;
    }
    if (!recordedIsOnThisHistory) {
      console.error(`Evidence commit ${recorded} is not an ancestor of HEAD ${commit}`);
      failed = true;
    }
    if (evidence.git?.workingTreeClean === true && execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }).trim()) {
      console.error('Evidence claims a clean working tree, but current working tree is dirty');
      failed = true;
    }
    }
  } catch (error) {
    console.error(`Unable to verify git provenance: ${error.message}`);
    failed = true;
  }

  const doc = fs.readFileSync('docs/RELEASE_EVIDENCE.md', 'utf8');
  for (const token of ['Automated Gate', 'Remaining External Gates', 'Cursor Continuation Rule']) {
    if (!doc.includes(token)) {
      console.error(`Release evidence doc missing section: ${token}`);
      failed = true;
    }
  }

  const tracker = fs.readFileSync('docs/BATCH_8_STATUS_TRACKER.md', 'utf8');
  for (const token of ['Gate 8.1 Real Git Checkout', 'Gate 8.4 Real Device Matrix', 'Closeout']) {
    if (!tracker.includes(token)) {
      console.error(`Batch 8 tracker missing section: ${token}`);
      failed = true;
    }
  }
}

if (failed) process.exit(1);
console.log('Release evidence validated.');
