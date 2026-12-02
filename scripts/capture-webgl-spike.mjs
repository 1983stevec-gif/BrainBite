import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = process.env.BB_CAPTURE_DIR || path.join(root, '.ui-captures', 'capture-webgl-spike');
const base = process.env.BB_BASE || process.env.PLAYWRIGHT_BASE_URL || `http://127.0.0.1:${String(process.env.BRAINBITE_TEST_PORT || 4318)}`;
const forceBroken = process.env.BB_CAPTURE_TEST_BREAK === '1';
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on('pageerror', (e) => { errors.push(e.message); console.error('PAGEERROR', e.message); });
page.on('console', (msg) => {
  if (['error', 'warning', 'info'].includes(msg.type())) console.log('CONSOLE', msg.type(), msg.text());
});

await page.goto(`${base}/?webgl=1`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

const status = await page.evaluate(() => ({
  htmlClass: document.documentElement.className,
  badge: document.getElementById('webglBadge')?.textContent || null,
  canvas: !!document.querySelector('.home-stage canvas.webgl-canvas'),
  canvasSize: (() => {
    const c = document.querySelector('.home-stage canvas.webgl-canvas');
    return c ? { w: c.width, h: c.height, cw: c.clientWidth, ch: c.clientHeight } : null;
  })(),
  presentation: !!window.BrainBitePresentation?.enabled,
}));
console.log('STATUS', JSON.stringify(status, null, 2));

await page.screenshot({ path: path.join(out, 'home-webgl.png'), fullPage: false });

// Start mission 1 for battle scene
await page.getByRole('button', { name: 'Continue Adventure' }).click();
await page.waitForSelector('#game.show', { timeout: 5000 });
await page.waitForTimeout(1500);
if (forceBroken) await page.locator('.battle-frame canvas.webgl-canvas').evaluate((canvas) => canvas.remove());

const battle = await page.evaluate(() => ({
  gameShow: document.getElementById('game')?.classList.contains('show'),
  canvas: !!document.querySelector('.battle-frame canvas.webgl-canvas'),
  canvasSize: (() => {
    const c = document.querySelector('.battle-frame canvas.webgl-canvas');
    return c ? { w: c.width, h: c.height, cw: c.clientWidth, ch: c.clientHeight } : null;
  })(),
}));
console.log('BATTLE', JSON.stringify(battle, null, 2));

await page.screenshot({ path: path.join(out, 'battle-webgl.png'), fullPage: false });
await browser.close();
const sized = (canvas) => canvas && canvas.w > 0 && canvas.h > 0 && canvas.cw > 0 && canvas.ch > 0;
const pass = status.htmlClass.includes('presentation-webgl') && status.presentation && status.canvas && sized(status.canvasSize)
  && battle.gameShow && battle.canvas && sized(battle.canvasSize) && errors.length === 0;
console.log(pass ? 'CAPTURE WEBGL PASS' : 'CAPTURE WEBGL FAIL');
console.log('Wrote screenshots to', out);
if (!pass) process.exit(1);
