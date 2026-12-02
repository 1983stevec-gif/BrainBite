import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import test from 'node:test';
import { chromium } from '@playwright/test';

const ROOT = resolve(import.meta.dirname, '..');
const PORT = 4372;
const ORIGIN = `http://127.0.0.1:${PORT}`;
const serviceWorkerSource = await readFile(resolve(ROOT, 'service-worker.js'), 'utf8');
const registrationSource = await readFile(resolve(ROOT, 'sw-register.js'), 'utf8');

function listEntries(name) {
  const body = serviceWorkerSource.match(new RegExp(`const\\s+${name}\\s*=\\s*\\[([\\s\\S]*?)\\];`))?.[1];
  assert.ok(body, `${name} must remain a static precache list`);
  return new Set([...body.matchAll(/['"](\.\/[^'"]+)['"]/g)].map(match => match[1]));
}

function revisionSource(revision) {
  let source = serviceWorkerSource.replace(
    /^const CACHE = ['"][^'"]+['"];$/m,
    `const CACHE = 'brainbite-lifecycle-test-${revision}';`,
  );
  const required = revision === 'failed'
    ? "  './required-missing.js',\n  './mission-module.js',"
    : "  './mission-module.js',";
  source = source.replace('const CORE = [', `const CORE = [\n${required}`);
  return source;
}

function pageSource() {
  return `<!doctype html><html><body>
    <p id="updateStatus" role="status"></p>
    <script>
      window.recordedDiagnostics = [];
      function recordDiagnostic(type, message, context) {
        window.recordedDiagnostics.push({ type, message, context });
      }
    </script>
    <script src="/sw-register.js"></script>
  </body></html>`;
}

async function createRevisionServer() {
  let revision = 'v1';
  const server = createServer((request, response) => {
    const url = new URL(request.url || '/', ORIGIN);
    const headers = { 'Cache-Control': 'no-store' };
    if (url.pathname === '/') {
      response.writeHead(200, { ...headers, 'Content-Type': 'text/html; charset=utf-8' });
      response.end(pageSource());
    } else if (url.pathname === '/sw-register.js') {
      response.writeHead(200, { ...headers, 'Content-Type': 'text/javascript; charset=utf-8' });
      response.end(registrationSource);
    } else if (url.pathname === '/service-worker.js') {
      response.writeHead(200, { ...headers, 'Content-Type': 'text/javascript; charset=utf-8' });
      response.end(revisionSource(revision));
    } else if (url.pathname === '/required-missing.js' || revision === 'offline') {
      response.writeHead(503, { ...headers, 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('unavailable');
    } else if (url.pathname === '/mission-module.js') {
      response.writeHead(200, { ...headers, 'Content-Type': 'text/javascript; charset=utf-8' });
      response.end(revision);
    } else {
      response.writeHead(200, { ...headers, 'Content-Type': 'application/octet-stream' });
      response.end(`test asset for ${url.pathname}`);
    }
  });
  await new Promise((resolveListen, reject) => {
    server.once('error', reject);
    server.listen(PORT, '127.0.0.1', resolveListen);
  });
  return {
    setRevision(value) { revision = value; },
    close: async () => {
      server.closeAllConnections?.();
      server.close();
    },
  };
}

async function installBaseline(context) {
  const installPage = await context.newPage();
  await installPage.goto(ORIGIN);
  await installPage.waitForFunction(async () => {
    const registration = await window.BrainBiteServiceWorkerRegistration;
    return registration?.active?.state === 'activated';
  });
  await installPage.evaluate(() => navigator.serviceWorker.ready);
  assert.equal(await installPage.evaluate(() => navigator.serviceWorker.controller), null,
    'the first worker must not claim a live tab');
  assert.equal(await installPage.locator('#updateStatus').textContent(), '',
    'the first install must not announce an update');

  const missionPage = await context.newPage();
  await missionPage.goto(ORIGIN);
  try {
    await missionPage.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  } catch (error) {
    const state = await missionPage.evaluate(async () => {
      const registration = await navigator.serviceWorker.getRegistration();
      return {
        active: registration?.active?.state || null,
        controller: navigator.serviceWorker.controller?.state || null,
        page: location.href,
        scope: registration?.scope || null,
      };
    });
    throw new Error(`new mission page was not controlled: ${JSON.stringify(state)}`, { cause: error });
  }
  await installPage.close();
  await missionPage.waitForFunction(async () => {
    await window.BrainBiteServiceWorkerRegistration;
    return !(await navigator.serviceWorker.getRegistration())?.installing;
  });
  assert.equal(await missionPage.evaluate(() => fetch('/mission-module.js').then(response => response.text())), 'v1');
  return missionPage;
}

test('service-worker revisions remain coherent and failed installs are visible', { timeout: 90_000 }, async () => {
  const core = listEntries('CORE');
  const optional = listEntries('OPTIONAL_3D');
  const adapterSource = await readFile(resolve(ROOT, 'presentation/presentation-adapter.mjs'), 'utf8');
  const adapterImports = [...adapterSource.matchAll(/^import\s+.*?\s+from\s+['"](\.\/[^'"]+)['"];?$/gm)]
    .map(match => `./presentation/${match[1].slice(2)}`);
  for (const dependency of adapterImports) {
    assert.ok(core.has(dependency), `${dependency} is statically imported by a mandatory module and must be mandatory`);
    assert.ok(!optional.has(dependency), `${dependency} must not be optional`);
  }
  assert.ok(optional.has('./assets/art/match-home-plate.jpg'));
  assert.ok(optional.has('./assets/art/match-battle-plate.jpg'));

  const server = await createRevisionServer();
  const browser = await chromium.launch();
  try {
    const coherentContext = await browser.newContext();
    const missionPage = await installBaseline(coherentContext);
    server.setRevision('v2');
    await missionPage.evaluate(async () => {
      window.controllerChanges = 0;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.controllerChanges += 1;
      });
      const registration = await navigator.serviceWorker.getRegistration();
      await registration.update();
    });
    await missionPage.waitForFunction(async () => {
      const registration = await navigator.serviceWorker.getRegistration();
      return !registration?.installing
        && (await caches.keys()).includes('brainbite-lifecycle-test-v2');
    });
    await missionPage.waitForTimeout(250);
    const coherent = await missionPage.evaluate(async () => {
      const registration = await navigator.serviceWorker.getRegistration();
      const missionModule = await fetch('/mission-module.js').then(response => response.text());
      return {
        missionModule,
        cacheKeys: await caches.keys(),
        controllerChanges: window.controllerChanges,
        updateState: registration?.waiting?.state || registration?.active?.state || null,
      };
    });
    assert.equal(coherent.controllerChanges, 0, 'the update must not take control of the live mission tab');
    assert.equal(coherent.missionModule, 'v1', 'the mission tab must keep reading its controlling revision');
    assert.ok(coherent.cacheKeys.includes('brainbite-lifecycle-test-v1'));
    assert.ok(coherent.cacheKeys.includes('brainbite-lifecycle-test-v2'));

    server.setRevision('offline');
    assert.equal(
      await missionPage.evaluate(() => fetch('/mission-module.js').then(response => response.text())),
      'v1',
      'the live mission must keep its controlling revision when the network is unavailable',
    );
    await coherentContext.close();

    server.setRevision('v1');
    const failedContext = await browser.newContext();
    const failedPage = await installBaseline(failedContext);
    server.setRevision('failed');
    await failedPage.evaluate(async () => {
      const registration = await navigator.serviceWorker.getRegistration();
      await registration.update();
    });
    await failedPage.waitForFunction(() => window.BrainBiteServiceWorker === 'registration-failed');
    const failure = await failedPage.evaluate(async () => ({
      active: (await navigator.serviceWorker.getRegistration())?.active?.state,
      cacheKeys: await caches.keys(),
      status: document.getElementById('updateStatus')?.textContent,
      failure: window.BrainBiteServiceWorkerFailure,
      diagnostics: window.recordedDiagnostics,
    }));
    assert.equal(failure.active, 'activated', 'the previous worker must remain active');
    assert.ok(failure.cacheKeys.includes('brainbite-lifecycle-test-v1'), 'the complete previous cache must remain');
    assert.match(failure.status, /Offline install failed/);
    assert.equal(failure.failure.phase, 'install');
    assert.ok(failure.diagnostics.some(entry => entry.type === 'service-worker' && entry.context === 'install'));

    server.setRevision('offline');
    assert.equal(
      await failedPage.evaluate(() => fetch('/mission-module.js').then(response => response.text())),
      'v1',
      'the previous complete cache must still serve the mission after the failed update',
    );
    await failedContext.close();
  } finally {
    await browser.close();
    await server.close();
  }
});
