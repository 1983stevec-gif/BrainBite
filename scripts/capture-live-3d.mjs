import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const output = process.env.BB_CAPTURE_DIR || fileURLToPath(new URL('../.ui-captures/live-3d/', import.meta.url));
const base = process.env.BB_BASE || process.env.PLAYWRIGHT_BASE_URL || `http://127.0.0.1:${String(process.env.BRAINBITE_TEST_PORT || 4318)}`;
const forceBroken = process.env.BB_CAPTURE_TEST_BREAK === '1';
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  for (const [name, width, height] of [['desktop', 1280, 853], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error' && /THREE\.WebGLProgram|VALIDATE_STATUS|shader error|Error compiling/i.test(message.text())) {
        errors.push(message.text());
      }
    });
    await page.addInitScript(() => {
      window.loadedSceneAssets = [];
      document.addEventListener('bb:webgl-asset-loaded', event => {
        window.loadedSceneAssets.push(event.detail.asset);
      }, true);
    });
    await page.goto(`${base}/?presentation=webgl`);
    await page.waitForFunction(() => ['mascot', 'portal', 'jungle'].every(x => window.loadedSceneAssets.includes(x)));
    await page.waitForTimeout(250);
    const homePerformance = await page.evaluate(() => window.BrainBitePresentation?.getPerformanceReport?.().home || null);
    const homeLayout = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight,
      viewportWidth: innerWidth, viewportHeight: innerHeight,
    }));
    const homeState = await page.evaluate(() => {
      const canvas = document.querySelector('#home canvas.webgl-canvas');
      const bounds = canvas?.getBoundingClientRect();
      return {
        home: Boolean(document.getElementById('home')?.classList.contains('show')),
        presentation: Boolean(document.documentElement.classList.contains('presentation-webgl')),
        canvas: Boolean(bounds && bounds.width > 0 && bounds.height > 0),
      };
    });
    await page.screenshot({ path: `${output}/${name}-home.png`, fullPage: true });
    // Use the actual math boss mission so the retained evidence covers the
    // boss arena instead of an ordinary Jungle Circuit encounter.
    await page.evaluate(() => window.BrainBiteGame.startMission(1));
    await page.waitForFunction(() => ['mascot', 'pillars', 'kraken'].filter((asset, index, list) => list.indexOf(asset) === index)
      .every(x => window.loadedSceneAssets.includes(x)));
    await page.waitForTimeout(250);
    if (forceBroken) await page.locator('#game canvas.webgl-canvas').first().evaluate((canvas) => canvas.remove());
    const battlePerformance = await page.evaluate(() => window.BrainBitePresentation?.getPerformanceReport?.().battle || null);
    const battleLayout = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight,
      viewportWidth: innerWidth, viewportHeight: innerHeight,
    }));
    const battleState = await page.evaluate(() => {
      const canvas = document.querySelector('#game canvas.webgl-canvas');
      const bounds = canvas?.getBoundingClientRect();
      return {
        game: Boolean(document.getElementById('game')?.classList.contains('show')),
        missionId: window.BrainBiteGame?.getState?.()?.m?.id ?? null,
        canvas: Boolean(bounds && bounds.width > 0 && bounds.height > 0),
      };
    });
    await page.screenshot({ path: `${output}/${name}-battle.png`, fullPage: true });
    const evidence = await page.evaluate(({ viewport, homePerformance, battlePerformance, homeLayout, battleLayout, homeState, battleState }) => ({
      viewport,
      errors: [],
      assets: window.loadedSceneAssets,
      layout: { home: homeLayout, battle: battleLayout },
      performance: {
        home: homePerformance,
        battle: battlePerformance,
        runtime: window.BrainBitePresentation?.getPerformanceReport?.().runtime || null,
      },
      state: { home: homeState, battle: battleState },
    }), { viewport: name, homePerformance, battlePerformance, homeLayout, battleLayout, homeState, battleState });
    evidence.errors = errors;
    const requiredAssets = ['mascot', 'portal', 'jungle', 'pillars', 'kraken'];
    evidence.pass = homeState.home && homeState.presentation && homeState.canvas
      && battleState.game && battleState.missionId === 1 && battleState.canvas
      && requiredAssets.every(asset => evidence.assets.includes(asset)) && errors.length === 0;
    await writeFile(`${output}/${name}-metrics.json`, JSON.stringify(evidence, null, 2));
    console.log(JSON.stringify(evidence));
    if (!evidence.pass) throw new Error(`${name} capture predicate failed`);
    await page.close();
  }
} finally { await browser.close(); }
