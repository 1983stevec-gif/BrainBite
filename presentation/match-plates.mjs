/** Full-bleed approved plates + hotspots + motion FX */

import {
  mountMatchFx,
  pulseHotspot,
  moveMatchHighlight,
  pulseMatchResult,
  showMatchToast,
  syncMatchLiveHud,
} from './match-fx.mjs';

const HOME_PLATE = 'assets/art/match-home-plate.jpg';
const BATTLE_PLATE = 'assets/art/match-battle-plate.jpg';
const PLATE_VER = 'v=12';
const PLATE_LOAD_TIMEOUT_MS = 8000;
const consumedAnswersByGame = new WeakMap();
const hotspotBoxes = new WeakMap();

const PILLAR_BOXES = [
  [9, 36.4, 8, 12],
  [27.5, 36.4, 8, 12],
  [51, 36.4, 8, 12],
  [72.5, 36.4, 8, 12],
];

export function preloadMatchPlates() {
  for (const src of [HOME_PLATE, BATTLE_PLATE]) {
    const img = new Image();
    img.src = `${src}?${PLATE_VER}`;
  }
}

function clear(el) {
  while (el.firstChild) el.removeChild(el.firstChild);
}

function setTextIfChanged(element, value) {
  if (element && element.textContent !== value) element.textContent = value;
}

function concealUnderlyingShell(host, selector) {
  const shell = host?.querySelector(selector);
  if (!shell) return () => {};
  const previousInert = shell.getAttribute('inert');
  const previousAriaHidden = shell.getAttribute('aria-hidden');
  shell.setAttribute('inert', '');
  shell.setAttribute('aria-hidden', 'true');
  let concealed = true;
  return () => {
    if (!concealed) return;
    concealed = false;
    if (previousInert === null) shell.removeAttribute('inert');
    else shell.setAttribute('inert', previousInert);
    if (previousAriaHidden === null) shell.removeAttribute('aria-hidden');
    else shell.setAttribute('aria-hidden', previousAriaHidden);
  };
}

function focusFirstControl(stage) {
  const target = stage?.querySelector('.match-hotspot');
  if (target?.isConnected) target.focus({ preventScroll: true });
}

function layoutHotspots(stage, img) {
  const nw = img.naturalWidth || 1;
  const nh = img.naturalHeight || 1;
  const cw = stage.clientWidth || window.innerWidth;
  const ch = stage.clientHeight || window.innerHeight;
  const scale = Math.max(cw / nw, ch / nh);
  const rw = nw * scale;
  const rh = nh * scale;
  const left = (cw - rw) / 2;
  const top = (ch - rh) / 2;
  stage.style.setProperty('--plate-left', `${left}px`);
  stage.style.setProperty('--plate-top', `${top}px`);
  stage.style.setProperty('--plate-w', `${rw}px`);
  stage.style.setProperty('--plate-h', `${rh}px`);
  for (const hotspot of stage.querySelectorAll('.match-hotspot')) {
    const box = hotspotBoxes.get(hotspot);
    if (!box) continue;
    const [x, y, w, h] = box;
    hotspot.style.left = `${left + rw * x / 100}px`;
    hotspot.style.top = `${top + rh * y / 100}px`;
    hotspot.style.width = `${rw * w / 100}px`;
    hotspot.style.height = `${rh * h / 100}px`;
  }
}

function bindLayout(stage, img, onFailure) {
  let active = true;
  let resizeBound = false;
  let timeoutId = null;
  const cleanup = () => {
    active = false;
    if (timeoutId !== null) window.clearTimeout(timeoutId);
    img.removeEventListener('load', run);
    img.removeEventListener('error', fail);
    if (resizeBound) window.removeEventListener('resize', run);
  };
  const fail = (reason = 'failed to load') => {
    if (!active) return;
    cleanup();
    const detail = typeof reason === 'string' ? reason : 'failed to load';
    onFailure?.(new Error(`MATCH plate ${detail}: ${img.src}`));
  };
  const run = () => {
    if (!active) return;
    if (!img.naturalWidth || !img.naturalHeight) {
      fail();
      return;
    }
    if (timeoutId !== null) {
      window.clearTimeout(timeoutId);
      timeoutId = null;
    }
    img.removeEventListener('load', run);
    img.removeEventListener('error', fail);
    layoutHotspots(stage, img);
    stage.style.visibility = '';
    stage.removeAttribute('aria-busy');
    if (!resizeBound) {
      window.addEventListener('resize', run);
      resizeBound = true;
    }
  };
  img.addEventListener('load', run);
  img.addEventListener('error', fail);
  timeoutId = window.setTimeout(() => fail('timed out'), PLATE_LOAD_TIMEOUT_MS);
  // A cached response may already be complete. Defer so the adapter owns the
  // returned view before a cached failure asks it to dispose MATCH.
  if (img.complete) queueMicrotask(() => (img.naturalWidth ? run() : fail()));
  return cleanup;
}

function spot(stage, cls, label, action, box) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `match-hotspot ${cls}`;
  b.setAttribute('aria-label', label);
  hotspotBoxes.set(b, box);
  b.addEventListener('click', (e) => {
    e.preventDefault();
    pulseHotspot(b);
    action();
  });
  stage.appendChild(b);
  return b;
}

function buildStage(layer, plateSrc, alt, kind) {
  const stage = document.createElement('div');
  stage.className = `match-stage match-stage-${kind}`;
  stage.style.visibility = 'hidden';
  stage.setAttribute('aria-busy', 'true');
  layer.appendChild(stage);

  const wrap = document.createElement('div');
  wrap.className = 'match-plate-wrap';
  stage.appendChild(wrap);

  const img = document.createElement('img');
  img.className = 'match-plate';
  img.src = `${plateSrc}?${PLATE_VER}`;
  img.alt = alt;
  img.draggable = false;
  wrap.appendChild(img);

  mountMatchFx(stage, kind);
  const unbind = bindLayout(stage, img, error => {
    const fallback = window.BrainBitePresentation?.fallbackToDom;
    if (typeof fallback === 'function') fallback.call(window.BrainBitePresentation, error);
    else layer.remove();
  });
  return { stage, img, unbind };
}

export function mountHomeMatch(root) {
  const host = root || document.getElementById('home');
  if (!host) return { dispose() {} };

  preloadMatchPlates();

  let layer = host.querySelector('.match-layer');
  if (!layer) {
    layer = document.createElement('div');
    layer.className = 'match-layer match-home';
    host.appendChild(layer);
  }
  clear(layer);

  const { stage, unbind } = buildStage(layer, HOME_PLATE, 'BrainBite home hub', 'home');

  const goContinue = () => document.getElementById('continueBtn')?.click();
  spot(stage, 'hs-play', 'Play Jungle Circuit', goContinue, [1.6, 20, 26, 11]);
  spot(stage, 'hs-brain', 'Brain Bite practice', () => document.querySelector('[data-screen="practice"]')?.click(), [1.6, 31.8, 26, 9.6]);
  spot(stage, 'hs-quests', 'Quests', () => document.querySelector('[data-screen="math"]')?.click(), [1.6, 42.1, 26, 9.1]);
  spot(stage, 'hs-base', 'BrainBase', () => document.querySelector('[data-screen="brainbase"]')?.click(), [1.6, 52.2, 26, 8.8]);
  spot(stage, 'hs-shop', 'Shop', () => document.querySelector('[data-screen="bites"]')?.click(), [1.6, 61.9, 26, 8.9]);
  spot(stage, 'hs-worlds', 'Worlds adventure map', () => document.querySelector('[data-screen="math"]')?.click(), [1.6, 71.4, 26, 9.2]);
  spot(stage, 'hs-achieve', 'Achievements', () => document.querySelector('[data-screen="diagnostics"]')?.click(), [75.1, 2.6, 7, 11.2]);
  spot(stage, 'hs-settings', 'Settings', () => document.querySelector('[data-screen="settings"]')?.click(), [82.9, 2.6, 7.2, 11.2]);
  spot(stage, 'hs-parents', 'Parents', () => document.getElementById('parentNav')?.click(), [90.7, 2.6, 7, 11.2]);
  spot(stage, 'hs-news', 'News and events', () => document.querySelector('[data-screen="release"]')?.click(), [1.6, 82, 29, 15.2]);
  spot(stage, 'hs-dock-profile', 'Profile', () => document.querySelector('[data-screen="profiles"]')?.click(), [31.8, 82.8, 7.3, 14.1]);
  spot(stage, 'hs-dock-friends', 'Friends', () => document.querySelector('[data-screen="profiles"]')?.click(), [39.1, 82.8, 7, 14.1]);
  spot(stage, 'hs-dock-collection', 'Collection', () => document.querySelector('[data-screen="bites"]')?.click(), [46.2, 82.8, 7.6, 14.1]);
  spot(stage, 'hs-dock-badges', 'Badges', () => document.querySelector('[data-screen="diagnostics"]')?.click(), [53.8, 82.8, 7.3, 14.1]);
  spot(stage, 'hs-dock-boards', 'Leaderboards', () => document.querySelector('[data-screen="release"]')?.click(), [61.1, 82.8, 10.3, 14.1]);
  spot(stage, 'hs-whatsnew', "See what's new", () => document.querySelector('[data-screen="release"]')?.click(), [73.7, 90.3, 12.9, 4.8]);
  // Portal keeps the approved fractions plate demo; PLAY uses Continue / lastMission.
  spot(stage, 'hs-portal', 'Enter Play Portal', () => window.BrainBiteGame?.startPracticeMission?.(8), [58, 21, 15, 31]);

  const revealShell = concealUnderlyingShell(host, '.dash-shell');

  return {
    kind: 'home-match',
    focus() { focusFirstControl(stage); },
    dispose() {
      unbind();
      layer?.remove();
      revealShell();
    },
  };
}

export function mountBattleMatch(root, { onSelect } = {}) {
  const host = root || document.getElementById('game');
  if (!host) return { dispose() {} };

  let layer = host.querySelector('.match-layer');
  if (!layer) {
    layer = document.createElement('div');
    layer.className = 'match-layer match-battle';
    host.appendChild(layer);
  }
  clear(layer);

  const { stage, unbind } = buildStage(layer, BATTLE_PLATE, 'BrainBite battle arena', 'battle');

  let answers = [];
  const gameState = window.BrainBiteGame?.getState?.();
  const consumedValues = gameState && typeof gameState === 'object'
    ? consumedAnswersByGame.get(gameState) || new Set()
    : new Set();
  if (gameState && typeof gameState === 'object') consumedAnswersByGame.set(gameState, consumedValues);
  const pillarBtns = [];

  const syncPillarAvailability = () => {
    pillarBtns.forEach((btn, i) => {
      const value = answers[i];
      const unavailable = !value || consumedValues.has(String(value));
      btn.disabled = unavailable;
      btn.setAttribute('aria-label', value ? `Choose ${value}` : 'No answer available');
      btn.dataset.answer = value || '';
    });
  };

  PILLAR_BOXES.forEach((box, i) => {
    const btn = spot(stage, `hs-pillar hs-pillar-${i}`, 'No answer available', () => {
      const selected = answers[i];
      if (!selected || consumedValues.has(String(selected))) return;
      moveMatchHighlight(stage, PILLAR_BOXES[i]);
      const beforeState = window.BrainBiteGame?.getState?.();
      const before = beforeState?.correct ?? 0;
      onSelect?.(selected);
      const afterState = window.BrainBiteGame?.getState?.();
      const after = afterState?.correct ?? 0;
      const ok = after > before;
      consumedValues.add(String(selected));
      syncPillarAvailability();
      pulseMatchResult(stage, ok);
      showMatchToast(
        stage,
        ok ? `Great job! +${100 * Math.max(1, Number(afterState?.combo) || 1)} BrainBites` : `Not ${selected}. Try another.`,
        ok
      );
      syncMatchLiveHud(stage);
    }, box);
    pillarBtns.push(btn);
  });

  // The incoming live choices select the first usable highlight.
  syncMatchLiveHud(stage);

  const a11y = document.createElement('div');
  a11y.className = 'match-a11y-strip';
  const promptLive = document.createElement('p');
  promptLive.className = 'match-prompt-live';
  promptLive.setAttribute('aria-live', 'polite');
  const captionLive = document.createElement('p');
  captionLive.className = 'match-caption-live';
  captionLive.hidden = true;
  a11y.appendChild(promptLive);
  a11y.appendChild(captionLive);
  stage.appendChild(a11y);

  const syncA11y = () => {
    const prompt = document.getElementById('prompt')?.textContent?.trim() || '';
    setTextIfChanged(promptLive, prompt);
    const captionsOn = document.documentElement.classList.contains('captions-on');
    const captionSrc = document.getElementById('captionText')?.textContent?.trim() || prompt;
    setTextIfChanged(captionLive, captionSrc);
    captionLive.hidden = !captionsOn || !captionSrc;
  };
  syncA11y();
  const onDraw = () => syncA11y();
  window.addEventListener('bb:game-draw', onDraw);

  spot(stage, 'hs-pause', 'Exit', () => document.getElementById('exitBtn')?.click(), [93.6, 1.3, 4.8, 10.6]);
  spot(stage, 'hs-speak', 'Repeat prompt', () => document.getElementById('speakPrompt')?.click(), [24, 5.5, 4.2, 6.5]);
  spot(stage, 'hs-battle-base', 'BrainBase', () => document.querySelector('#game [data-screen="brainbase"]')?.click() || document.querySelector('[data-screen="brainbase"]')?.click(), [1.6, 86.1, 6.7, 11.4]);
  spot(stage, 'hs-battle-quests', 'Quests', () => document.querySelector('#game [data-screen="math"]')?.click() || document.querySelector('[data-screen="math"]')?.click(), [8.8, 86.1, 6.3, 11.4]);
  spot(stage, 'hs-battle-inv', 'Inventory', () => document.querySelector('#game [data-screen="bites"]')?.click() || document.querySelector('[data-screen="bites"]')?.click(), [15.4, 86.1, 6.2, 11.4]);
  spot(stage, 'hs-battle-stats', 'Stats', () => document.querySelector('#game [data-screen="diagnostics"]')?.click() || document.querySelector('[data-screen="diagnostics"]')?.click(), [22, 86.1, 5.9, 11.4]);
  spot(stage, 'hs-battle-settings', 'Settings', () => document.querySelector('#game [data-screen="settings"]')?.click() || document.querySelector('[data-screen="settings"]')?.click(), [28.1, 86.1, 6.4, 11.4]);

  let highlightIdx = 2;
  const onKey = (e) => {
    if (!document.getElementById('game')?.classList.contains('show')) return;
    if (document.documentElement.classList.contains('presentation-match-game-dom')) return;
    const k = e.key;
    if (k >= '1' && k <= '4') {
      const i = Number(k) - 1;
      if (!pillarBtns[i]) return;
      e.preventDefault();
      highlightIdx = i;
      pillarBtns[i].click();
      return;
    }
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') {
      e.preventDefault();
      highlightIdx = (highlightIdx + 3) % 4;
      moveMatchHighlight(stage, PILLAR_BOXES[highlightIdx]);
      return;
    }
    if (k === 'ArrowRight' || k === 'd' || k === 'D') {
      e.preventDefault();
      highlightIdx = (highlightIdx + 1) % 4;
      moveMatchHighlight(stage, PILLAR_BOXES[highlightIdx]);
      return;
    }
    if (k === 'Enter' || k === ' ') {
      e.preventDefault();
      pillarBtns[highlightIdx]?.click();
    }
  };
  document.addEventListener('keydown', onKey);

  const revealShell = concealUnderlyingShell(host, '.battle-shell');

  return {
    kind: 'battle-match',
    focus() { focusFirstControl(stage); },
    setChoices(choices = []) {
      const next = choices.filter(Boolean).slice(0, 4);
      if (!next.length) return;
      answers = next;
      syncPillarAvailability();
      if (!answers[highlightIdx] || consumedValues.has(String(answers[highlightIdx]))) {
        const nextIdx = answers.findIndex(value => value && !consumedValues.has(String(value)));
        if (nextIdx >= 0) highlightIdx = nextIdx;
      }
      moveMatchHighlight(stage, PILLAR_BOXES[highlightIdx]);
      syncMatchLiveHud(stage);
    },
    highlight(value) {
      const idx = answers.findIndex((v) => String(v) === String(value));
      if (idx >= 0) {
        highlightIdx = idx;
        moveMatchHighlight(stage, PILLAR_BOXES[idx]);
      }
      syncMatchLiveHud(stage);
    },
    syncHud() {
      syncMatchLiveHud(stage);
      syncA11y();
    },
    dispose() {
      window.removeEventListener('bb:game-draw', onDraw);
      document.removeEventListener('keydown', onKey);
      unbind();
      layer?.remove();
      revealShell();
    },
  };
}
