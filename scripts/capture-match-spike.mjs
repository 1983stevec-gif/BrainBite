/** Capture MATCH home + battle proofs into docs/references/spike/ */
import { chromium } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs';
import { referenceCaptureDir } from './lib/evidence-paths.mjs';

const out = process.env.BB_CAPTURE_DIR || referenceCaptureDir;
const forceBroken = process.env.BB_CAPTURE_TEST_BREAK === '1';
fs.mkdirSync(out, { recursive: true });
const base = process.env.BB_BASE || process.env.PLAYWRIGHT_BASE_URL || `http://127.0.0.1:` + String(process.env.BRAINBITE_TEST_PORT || 4318);

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on('pageerror', (e) => { errors.push(e.message); console.error('PAGEERROR', e.message); });

await page.goto(`${base}/?match=1&bust=${Date.now()}`, { waitUntil: 'load', timeout: 45000 });
await page.evaluate(async () => {
  localStorage.clear();
  localStorage.setItem('bb-presentation', 'match');
  for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
  for (const k of await caches.keys()) await caches.delete(k);
});
await page.reload({ waitUntil: 'load', timeout: 45000 });
await page.waitForSelector('.match-home .match-plate', { timeout: 15000 });
await page.waitForTimeout(600);
const home = await page.locator('.match-home .match-plate').evaluate((plate) => {
  const bounds = plate.getBoundingClientRect();
  return { visible: bounds.width > 0 && bounds.height > 0, width: bounds.width, height: bounds.height };
});
await page.screenshot({ path: path.join(out, 'home-live.png'), fullPage: false });

await page.locator('.hs-portal').click();
await page.waitForSelector('.match-battle .match-plate', { timeout: 10000 });
await page.waitForSelector('.match-live-health.on', { timeout: 10000 });
const correctBefore = await page.evaluate(() => window.BrainBiteGame?.getState?.()?.correct ?? 0);
await page.locator('.hs-pillar-2').click();
await page.waitForTimeout(700);
if (forceBroken) await page.locator('.match-battle .match-plate').evaluate((plate) => plate.remove());
const battle = await page.evaluate((before) => {
  const plate = document.querySelector('.match-battle .match-plate');
  const bounds = plate?.getBoundingClientRect();
  return {
    visible: Boolean(bounds && bounds.width > 0 && bounds.height > 0),
    health: Boolean(document.querySelector('.match-live-health.on')),
    correctBefore: before,
    correctAfter: window.BrainBiteGame?.getState?.()?.correct ?? 0,
    feedback: document.getElementById('feedback')?.textContent || '',
  };
}, correctBefore);
await page.screenshot({ path: path.join(out, 'battle-live.png'), fullPage: false });
await page.screenshot({ path: path.join(out, 'battle-fx-hit.png'), fullPage: false });

await browser.close();
const pass = home.visible && battle.visible && battle.health && battle.correctAfter > battle.correctBefore
  && /correct|chomp/i.test(battle.feedback) && errors.length === 0;
console.log(JSON.stringify({ home, battle, errors, pass }, null, 2));
console.log('Wrote', path.join(out, 'home-live.png'), path.join(out, 'battle-live.png'));
if (!pass) process.exit(1);
