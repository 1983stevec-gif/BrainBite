import * as THREE from '../vendor/three/three.module.js';
import { mergeGeometries } from '../vendor/three/addons/utils/BufferGeometryUtils.js';
import { makeMascot, makeTreeGrove, makeRock, makeAnswerDisc, disposeObject, polishAuthoredAsset } from './props.mjs';
import { shouldReduceMotion } from './capability.mjs';
import { loadGltfAsset, disposeGltfAsset } from './gltf-assets.mjs';
import { addJungleBanks, makeWaterMaterial, fitSceneCamera, makeSkyDome, addJungleDepth, addWaterContact, makeNaturalRockGeometry } from './jungle-environment.mjs';
import { createCharacterAnimation } from './character-animation.mjs';
import { createQualityController, sceneConstructionProfile } from './graphics-quality.mjs';
import { createPerformanceBudget } from './performance-budget.mjs';
import { createProgrammableBit } from './programmable-bit.mjs';
import { makeStoneMaterial, makeTimberMaterial, makeWaterfallMaterial } from './surface-textures.mjs';

let createExpeditionBattleScene = null;
if (document.documentElement.dataset.ui === 'expedition') {
  ({ createExpeditionBattleScene } = await import('./expedition-scene.mjs'));
}

// How long to wait for the browser to restore a lost WebGL context before falling back
// to the DOM presentation. Long enough for a driver reset, short enough to stay snappy.
const CONTEXT_RESTORE_WINDOW_MS = 1500;

function makeKraken({ simplified = false } = {}) {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0x9b6cff, roughness: 0.42, metalness: 0.06 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x6d28d9, roughness: 0.48 });
  const belly = new THREE.MeshStandardMaterial({ color: 0xd8b4fe, roughness: 0.55 });
  const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const pupil = new THREE.MeshStandardMaterial({ color: 0x111827 });

  const head = new THREE.Mesh(new THREE.SphereGeometry(1.25, simplified ? 16 : 32, simplified ? 12 : 24), skin);
  head.scale.set(1.15, 1.0, 1.05);
  head.position.set(0, 2.55, 0);
  g.add(head);

  const bellyMesh = new THREE.Mesh(new THREE.SphereGeometry(0.7, simplified ? 12 : 20, simplified ? 8 : 16), belly);
  bellyMesh.position.set(0, 2.15, 0.55);
  bellyMesh.scale.set(1.1, 0.9, 0.7);
  g.add(bellyMesh);

  // Angry brows
  for (const x of [-0.42, 0.42]) {
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 0.18), dark);
    brow.position.set(x, 2.95, 0.95);
    brow.rotation.z = x > 0 ? -0.45 : 0.45;
    brow.rotation.x = -0.35;
    g.add(brow);
  }
  for (const x of [-0.38, 0.38]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), eyeWhite);
    eye.position.set(x, 2.6, 1.05);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), pupil);
    p.position.set(x * 0.92, 2.55, 1.24);
    g.add(eye, p);
  }

  // Crown / mantle bumps
  const bumpCount = simplified ? 3 : 6;
  for (let i = 0; i < bumpCount; i++) {
    const bump = new THREE.Mesh(new THREE.SphereGeometry(0.28, simplified ? 7 : 10, simplified ? 6 : 8), dark);
    const a = (i / bumpCount) * Math.PI * 2;
    bump.position.set(Math.cos(a) * 0.85, 3.35, Math.sin(a) * 0.55 - 0.1);
    g.add(bump);
  }

  // Thick forward tentacles (readable vs reference)
  const tentacleCount = simplified ? 4 : 8;
  const tentacleSegments = simplified ? 3 : 6;
  for (let i = 0; i < tentacleCount; i++) {
    const a = -Math.PI * 0.75 + (i / (tentacleCount - 1)) * Math.PI * 1.5;
    let rad = 0.22;
    for (let s = 0; s < tentacleSegments; s++) {
      const seg = new THREE.Mesh(new THREE.SphereGeometry(rad, simplified ? 8 : 12, simplified ? 6 : 10), i % 2 ? dark : skin);
      const reach = 0.7 + s * 0.42;
      const droop = s * s * 0.08;
      seg.position.set(Math.cos(a) * reach, 1.7 - droop - s * 0.18, Math.sin(a) * reach * 0.55 - 0.1 + s * 0.05);
      g.add(seg);
      rad *= 0.84;
    }
  }
  return g;
}

const DISC_Y = 3.45;

// Camera framing per aspect ratio. Landscape keeps the original composition. Portrait
// phones frame the four discs edge to edge and look down onto the pier, so the tall frame
// shows the answers large instead of a thin band of scene between sky and water.
function battleFraming(aspect) {
  if (aspect >= 1) return { span: 10.8, height: 5.7, target: [0, 1.35, 1], distance: 15.0 };
  const k = Math.max(0, Math.min(1, (1 - aspect) / 0.55));
  return { span: 10.8 - 2.2 * k, height: 6.5 + 5.5 * k, target: [0, 1.2 + 0.6 * k, 1 + 1.6 * k], distance: 15.5 - 3 * k };
}

function makePillar(value, { anisotropy = 4 } = {}) {
  const group = new THREE.Group();
  const stone = makeStoneMaterial({ color: 0xc2bb8f });
  const moss = new THREE.MeshStandardMaterial({ color: 0x5f8f4a, roughness: 0.9 });
  const wood = makeTimberMaterial({ color: 0xe7cf9b });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.0, 0.35, 16), stone);
  base.position.y = 0.18;
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.72, 2.15, 14), stone);
  col.position.y = 1.25;
  col.name = 'hit';
  const mossPatch = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.74, 0.35, 14), moss);
  mossPatch.position.y = 0.7;
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.22, 20), wood);
  top.position.y = 2.4;
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.92, 0.06, 10, 36),
    new THREE.MeshStandardMaterial({ color: 0x3dff8a, emissive: 0x19ff6a, emissiveIntensity: 0 })
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.08;
  ring.name = 'ring';

  // Wooden answer disc, tilted slightly toward the camera.
  const label = makeAnswerDisc(value, { anisotropy });
  label.position.set(0, DISC_Y, 0.2);
  label.rotation.x = -0.18;
  label.name = 'label';

  for (const mesh of [base, col, mossPatch, top]) { mesh.castShadow = true; mesh.receiveShadow = true; }
  group.add(base, col, mossPatch, top, ring, label);
  group.userData = { value, col, ring, label };
  return group;
}

export function createBattleScene(host, { onSelect, onContextLost, onContextRestored } = {}) {
  if (document.documentElement.dataset.ui === 'expedition') return createExpeditionBattleScene(host, { onSelect, onContextLost, onContextRestored });
  const performanceClock = globalThis.performance || { now: () => Date.now() };
  const performanceBudget = createPerformanceBudget({
    clock: performanceClock,
    rendererSource: () => renderer,
  });
  const longTaskObserver = performanceBudget.observeLongTasks();
  const sceneStartedAt = performanceClock.now();
  const width = Math.max(host.clientWidth || 720, 1);
  const height = Math.max(host.clientHeight || 460, 1);
  const constructionProfile = sceneConstructionProfile(document.documentElement.classList);
  const renderer = new THREE.WebGLRenderer({ antialias: !constructionProfile.constrained, alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.13;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.className = 'webgl-canvas webgl-battle';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x70bdcb);
  scene.fog = new THREE.Fog(0x83b6b3, 22, 54);
  scene.add(makeSkyDome({ top: 0x67b5dc, horizon: 0xd9eacf }));
  if (constructionProfile.optionalProps) addJungleDepth(scene);

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 120);
  fitSceneCamera(camera, width / height, battleFraming(width / height));
  let cameraBaseY = camera.position.y;
  if (constructionProfile.optionalProps) addJungleBanks(scene);

  scene.add(new THREE.HemisphereLight(0xcbeefa, 0x304d27, 1.15));
  const sun = new THREE.DirectionalLight(0xffd797, 2.2);
  sun.position.set(5, 14, 7);
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 35 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 0.04;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x7bd5ef, 0.75);
  rim.position.set(-4, 5, -5);
  scene.add(rim);

  // Water
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    makeWaterMaterial()
  );
  water.rotation.x = -Math.PI / 2;
  water.receiveShadow = true;
  scene.add(water);
  if (constructionProfile.optionalProps) addWaterContact(scene, [[-2.6, -5.1], [2.8, -5.1], [-3.9, 0.1], [3.9, 0.1]]);

  // Pier
  const pierMat = makeTimberMaterial({ color: 0xe7c48a });
  const plankGeometry = new THREE.BoxGeometry(3.4, 0.28, 0.38);
  for (let i = 0; i < 13; i++) {
    const plank = new THREE.Mesh(plankGeometry, pierMat);
    plank.position.set(0, 0.28, 2.6 + i * 0.4);
    plank.receiveShadow = true;
    scene.add(plank);
  }
  for (const x of [-1.45, 1.45]) {
    for (const z of [3.2, 4.5, 5.8]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.1, 8), pierMat);
      post.position.set(x, 0.55, z);
      scene.add(post);
    }
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.8, 8), new THREE.MeshStandardMaterial({ color: 0x6b4423 }));
    rail.rotation.x = Math.PI / 2;
    rail.position.set(x, 1.05, 4.7);
    scene.add(rail);
  }

  // Broken rocky ridges behind the shared stepped temple, not solid grey walls.
  const cliff = makeStoneMaterial({ color: 0x9fa67b, repeat: 2 });
  const naturalRock = new THREE.MeshStandardMaterial({ color: 0xc3d3cd, vertexColors: true, roughness: 0.96 });
  const ridgeGeometry = makeNaturalRockGeometry();
  for (const [x, y, scale] of [[-8, 2.2, 3], [8, 2.1, 2.8], [-5, 1.5, 2.1], [5, 1.4, 2.1]]) {
    const ridge = new THREE.Mesh(ridgeGeometry, naturalRock);
    ridge.position.set(x, y, -9);
    ridge.scale.set(scale, scale * 1.2, scale * 0.8);
    scene.add(ridge);
  }

  const fallMat = makeWaterfallMaterial();
  for (const x of [-2.6, 2.8]) {
    const fall = new THREE.Mesh(
      new THREE.PlaneGeometry(1.35, 3.4),
      fallMat
    );
    fall.position.set(x, 1.9, -5.3);
    scene.add(fall);
  }

  // Instanced like the home scene: the same six trees in one draw per part instead of 13 each.
  const treePlacements = [[-7, 1, 1.2], [7, 0.5, 1.1], [-6, -3, 1.0], [6.2, -2.5, 1.15], [-3.5, -4.5, 0.9], [3.2, -4.8, 1.0]]
    .filter((_, index) => index % constructionProfile.foliageStride === 0);
  scene.add(makeTreeGrove(treePlacements));
  if (constructionProfile.optionalProps) scene.add(makeRock(-4.5, 2.5, 1.1), makeRock(4.8, 2.2, 0.9));

  const krakenFallback = makeKraken({ simplified: constructionProfile.constrained });
  let kraken = krakenFallback;
  kraken.position.set(0, 0.1, -3.0);
  scene.add(kraken);

  const mascotFallback = makeMascot({ facing: Math.PI, wave: false });
  let mascot = mascotFallback;
  mascot.position.set(0, 0.42, 4.8);
  mascot.scale.set(0.95, 0.95, 0.95);
  scene.add(mascot);
  const programmableBit = createProgrammableBit({
    definition: window.BrainBiteProfile?.getActiveBit?.() || null,
    baseY: 1.12,
  });
  programmableBit.group.position.set(2.35, 0, 4.25);
  scene.add(programmableBit.group);
  const onBitEvent = event => programmableBit.react(event.detail?.event || 'correct');
  window.addEventListener('bb:bit-event', onBitEvent);
  host.dataset.programmableBit = 'true';
  host.dataset.sceneDetail = constructionProfile.constrained ? 'reduced' : 'full';
  host.dataset.foliageTrees = String(treePlacements.length);

  const pillars = [];
  const controls = document.createElement('div');
  controls.className = 'webgl-answer-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Choose an answer');
  host.appendChild(controls);
  let choicesKey = '';
  let currentChoices = [];
  let pillarAsset = null;
  let encounter = { boss: false, bossName: '' };
  kraken.visible = false;
  let disposed = false;
  let webglContextLost = false;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = shouldReduceMotion();
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  function clearPillars() {
    for (const p of pillars) {
      scene.remove(p);
      disposeObject(p);
    }
    pillars.length = 0;
  }

  function setChoices(choices = [], force = false) {
    const list = [...new Set(choices.map(String))].slice(0, 4);
    const key = JSON.stringify(list);
    if (!force && key === choicesKey) return;
    const focusedIndex = [...controls.children].indexOf(document.activeElement);
    choicesKey = key;
    currentChoices = list;
    clearPillars();
    controls.replaceChildren();
    const span = 7.2;
    list.forEach((value, i) => {
      const p = makePillar(value, { anisotropy: Math.min(8, renderer.capabilities.getMaxAnisotropy?.() || 4) });
      const x = list.length === 1 ? 0 : -span / 2 + (span * i) / (list.length - 1 || 1);
      p.position.set(x, 0, 0.6);
      p.userData.baseX = x;
      scene.add(p);
      pillars.push(p);
      // A new set of answers arriving mid-hop pops in after the chomp instead of
      // overlapping the disc being eaten.
      const popAt = inputLockedUntil + 120;
      if (!reducedMotion && performanceClock.now() < popAt && p.userData.label) {
        const disc = p.userData.label;
        disc.scale.setScalar(0.001);
        effects.push(now => {
          if (!disc.parent) return false;
          const k = Math.max(0, Math.min(1, (now - popAt) / 260));
          disc.scale.setScalar(Math.max(0.001, k < 1 ? 1.15 * Math.sin(k * Math.PI / 2) : 1));
          return k < 1;
        });
      }
      // With the authored pillar kit installed, the procedural stone is hidden but the
      // disc stays: it is the answer surface.
      if (pillarAsset) p.traverse(child => { if (child.isMesh && child.name !== 'answerDisc') child.visible = false; });
      const button = document.createElement('button');
      button.type = 'button'; button.textContent = value; button.dataset.value = value;
      button.addEventListener('click', () => { if (!disposed && performanceClock.now() >= inputLockedUntil) onSelect?.(value); });
      controls.appendChild(button);
    });
    // The authored plate is a blank plaque on the column face; the wooden disc on top is
    // the answer surface, so plate, label and gem stay hidden.
    // The exported kit has four slots; reposition and hide unused slots to match
    // the actual question instead of leaving decorative but clickable answers.
    pillarAsset?.traverse(child => {
      const index = 'ABCD'.indexOf(child.userData.answer_slot);
      if (index < 0) return;
      child.visible = index < list.length && !/answer_pillar_(label|plate|gem)/.test(child.userData.brainbite_kind || '');
      const x = list.length <= 1 ? 0 : -span / 2 + span * index / (list.length - 1);
      child.position.x = x / pillarAsset.scale.x;
    });
    host.dataset.answerDiscs = String(pillars.filter(p => p.userData.label).length);
    placeNibbler();
    applyRescue();
    applyBossState();
    layoutAnswerButtons();
    if (focusedIndex >= 0) {
      const buttons = [...controls.children];
      const next = !buttons[focusedIndex]?.disabled ? buttons[focusedIndex] : null;
      const focusTarget = next || buttons.slice(focusedIndex + 1).find(button => !button.disabled) || buttons.find(button => !button.disabled);
      if (focusTarget) focusTarget.focus({ preventScroll: true });
      else {
        const fallback = document.getElementById('feedback') || host;
        fallback.tabIndex = -1;
        fallback.focus({ preventScroll: true });
      }
    }
    if (reducedMotion) renderFrame();
  }

  // UI Phase 2.4: on tablets and desktops the accessible answer buttons become invisible
  // hit targets laid over each disc, so tapping the disc works and keyboard focus draws a
  // ring around it. Phones keep the labelled button row under the scene.
  const OVERLAY_MIN_WIDTH = 768;
  const projected = new THREE.Vector3();
  const projectedEdge = new THREE.Vector3();
  function layoutAnswerButtons() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    const overlay = w >= OVERLAY_MIN_WIDTH && pillars.length > 0;
    controls.classList.toggle('webgl-answer-controls--overlay', overlay);
    const buttons = [...controls.children];
    if (!overlay) {
      buttons.forEach(button => { button.style.left = ''; button.style.top = ''; button.style.width = ''; button.style.height = ''; });
      return;
    }
    camera.updateMatrixWorld();
    pillars.forEach((pillar, i) => {
      const button = buttons[i];
      if (!button) return;
      projected.set(pillar.position.x, DISC_Y, pillar.position.z + 0.2).project(camera);
      projectedEdge.set(pillar.position.x + 0.62, DISC_Y, pillar.position.z + 0.2).project(camera);
      const cx = (projected.x + 1) / 2 * w;
      const cy = (1 - projected.y) / 2 * h;
      const size = Math.max(56, Math.abs(projectedEdge.x - projected.x) * w * 1.15);
      button.style.left = `${Math.round(cx - size / 2)}px`;
      button.style.top = `${Math.round(cy - size / 2)}px`;
      button.style.width = `${Math.round(size)}px`;
      button.style.height = `${Math.round(size)}px`;
    });
  }

  // ---- The Nibbler (gameplay G4) --------------------------------------------------------
  // A small mischief-maker that sits in front of one pillar; a glowing paw print marks the
  // pillar it will hop to next, so its move is always readable before the child answers.
  const nibbler = new THREE.Group();
  nibbler.name = 'nibbler';
  {
    // Body and ears share one material, so they are baked into one mesh: the battle scene
    // sits near the 200-draw-call budget and each separate shadow caster costs two draws.
    const fur = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.6 });
    const bodyGeometry = new THREE.SphereGeometry(0.34, 16, 12).scale(1, 0.85, 0.9);
    const ear = (x, tilt) => new THREE.ConeGeometry(0.1, 0.24, 8).toNonIndexed().rotateZ(tilt).translate(x, 0.3, 0);
    const furGeometry = mergeGeometries([bodyGeometry.toNonIndexed(), ear(-0.17, 0.3), ear(0.17, -0.3)]);
    bodyGeometry.dispose();
    const body = new THREE.Mesh(furGeometry, fur);
    body.castShadow = true;
    const eyes = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, 0.02), new THREE.MeshBasicMaterial({ color: 0xfff7cc }));
    eyes.position.set(0, 0.06, 0.3);
    nibbler.add(body, eyes);
  }
  nibbler.visible = false;
  scene.add(nibbler);
  const paw = new THREE.Group();
  {
    // Pad and toes are one flat mesh (one draw instead of four).
    const glow = new THREE.MeshBasicMaterial({ color: 0xffb020, transparent: true, opacity: 0.95, depthWrite: false });
    const parts = [new THREE.CircleGeometry(0.3, 20)];
    for (const [x, z] of [[-0.27, -0.3], [0, -0.42], [0.27, -0.3]]) parts.push(new THREE.CircleGeometry(0.11, 12).translate(x, -z, 0));
    const print = new THREE.Mesh(mergeGeometries(parts), glow);
    parts.forEach(geometry => geometry.dispose());
    print.rotation.x = -Math.PI / 2;
    paw.add(print);
  }
  paw.visible = false;
  scene.add(paw);
  let nibblerState = null;
  function placeNibbler() {
    const at = nibblerState ? pillars[nibblerState.slot] : null;
    const to = nibblerState ? pillars[nibblerState.next] : null;
    nibbler.visible = Boolean(at);
    paw.visible = Boolean(to) && nibblerState.next !== nibblerState.slot;
    if (at) nibbler.position.set(at.position.x, 0.62, at.position.z + 1.05);
    if (to) paw.position.set(to.position.x, 0.46, to.position.z + 1.05);
    host.dataset.nibblerSlot = nibblerState ? String(nibblerState.slot) : '';
    host.dataset.nibblerNext = nibblerState ? String(nibblerState.next) : '';
  }
  function setNibbler(state) {
    nibblerState = state && Number.isInteger(state.slot) ? { slot: state.slot, next: state.next } : null;
    placeNibbler();
    if (reducedMotion) renderFrame();
  }

  // ---- Boss phases (G5): a tentacle wraps one wrong pillar; ink hides the discs ----------
  const coil = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.1, 10, 28), new THREE.MeshStandardMaterial({ color: 0x7c3aed, roughness: 0.5, emissive: 0x2e1065, emissiveIntensity: 0.4 }));
  coil.name = 'tentacleCoil';
  coil.visible = false;
  scene.add(coil);
  let bossState = null;
  function applyBossState() {
    const blocked = bossState?.blocked != null ? String(bossState.blocked) : null;
    const blockedPillar = blocked ? pillars.find(p => String(p.userData.value) === blocked) : null;
    coil.visible = Boolean(blockedPillar);
    if (blockedPillar) coil.position.set(blockedPillar.position.x, DISC_Y, blockedPillar.position.z + 0.25);
    if (bossState) for (const pillar of pillars) pillar.userData.label?.userData.setState?.(bossState.inked ? 'ink' : 'idle');
    [...controls.children].forEach(button => {
      const isBlocked = blocked !== null && button.dataset.value === blocked;
      button.disabled = isBlocked;
      button.setAttribute('aria-disabled', String(isBlocked));
      button.title = isBlocked ? 'Wrapped in a tentacle' : '';
    });
    host.dataset.bossPhase = bossState?.phase || '';
    host.dataset.inked = String(Boolean(bossState?.inked));
  }
  // Rescue pillar (G6.3): a golden disc marks a target from a skill that is due for review.
  let rescueValue = null;
  function applyRescue() {
    for (const pillar of pillars) {
      const disc = pillar.userData.label;
      if (!disc) continue;
      const on = rescueValue !== null && String(pillar.userData.value) === rescueValue;
      disc.userData.rescue = on;
      disc.userData.setState?.(on ? 'rescue' : 'idle');
    }
    host.dataset.rescue = rescueValue ?? '';
  }
  function setRescue(value) {
    rescueValue = value === null || value === undefined ? null : String(value);
    applyRescue();
    if (reducedMotion) renderFrame();
  }
  function setBossState(state) {
    bossState = state || null;
    applyBossState();
    if (reducedMotion) renderFrame();
  }

  function setEncounter(next = {}) {
    encounter = { boss: Boolean(next.boss), bossName: String(next.bossName || ''), world: String(next.world || '') };
    // Do not mislabel the legacy math/language bosses as Fraction Kraken.
    kraken.visible = encounter.boss && encounter.bossName === 'Fraction Kraken';
    host.dataset.encounter = kraken.visible ? 'fraction-kraken' : encounter.boss ? 'boss' : 'activity';
    if (reducedMotion) renderFrame();
  }

  function highlight(value) {
    for (const p of pillars) {
      const on = String(p.userData.value) === String(value);
      const ring = p.getObjectByName('ring');
      if (ring) ring.material.emissiveIntensity = on ? 1.1 : 0;
      const col = p.getObjectByName('hit');
      if (col) {
        col.material.emissive = new THREE.Color(on ? 0x14532d : 0x000000);
        col.material.emissiveIntensity = on ? 0.28 : 0;
      }
    }
    pillarAsset?.traverse(child => {
      const index = 'ABCD'.indexOf(child.userData.answer_slot);
      if (index < 0 || !/pillar_(ring|shaft)/.test(child.userData.brainbite_kind || '')) return;
      const on = String(currentChoices[index]) === String(value);
      if (child.material?.emissive) {
        child.material.emissive.setHex(on ? 0x14532d : 0x000000);
        child.material.emissiveIntensity = on ? 0.75 : 0;
      }
    });
  }

  // ---- Answer moments (UI Phase 2.2 + gameplay G2) -------------------------------------
  // app.js decides correctness and dispatches `bb:answer` before it redraws; the scene only
  // reacts. Correct: Bite hops to the pillar, chomps the disc (sparkles, small camera bump)
  // and hops back. Wrong: the disc shakes and flashes red. Reduced motion: no hop or
  // particles; the disc shows a green or red state for 600 ms instead.
  const MASCOT_HOME = new THREE.Vector3(0, 0.42, 4.8);
  const HOP_OUT_MS = 450;
  const HOP_BACK_MS = 300;
  const hop = { active: false, start: 0, from: MASCOT_HOME.clone(), to: MASCOT_HOME.clone(), offset: new THREE.Vector3() };
  const effects = [];
  let inputLockedUntil = 0;
  let cameraBumpUntil = 0;

  function pillarFor(value) {
    return pillars.find(p => String(p.userData.value) === String(value)) || null;
  }
  function makeSparkles(origin) {
    const count = 24;
    const positions = new Float32Array(count * 3);
    const velocities = [];
    for (let i = 0; i < count; i += 1) {
      positions.set([origin.x, origin.y, origin.z], i * 3);
      const a = (i / count) * Math.PI * 2;
      velocities.push(new THREE.Vector3(Math.cos(a) * (0.9 + (i % 3) * 0.35), 1.2 + (i % 4) * 0.45, Math.sin(a) * 0.6));
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color: 0xfff27a, size: 0.16, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false });
    const points = new THREE.Points(geometry, material);
    points.name = 'sparkles';
    scene.add(points);
    const started = performanceClock.now();
    effects.push(now => {
      const t = (now - started) / 800;
      if (t >= 1) { scene.remove(points); geometry.dispose(); material.dispose(); return false; }
      const attr = geometry.getAttribute('position');
      for (let i = 0; i < count; i += 1) {
        const v = velocities[i];
        attr.setXYZ(i, origin.x + v.x * t, origin.y + v.y * t - 2.2 * t * t, origin.z + v.z * t);
      }
      attr.needsUpdate = true;
      material.opacity = 1 - t;
      return true;
    });
  }
  function detachDisc(pillar) {
    const holder = pillar?.userData?.label;
    if (!holder) return null;
    scene.attach(holder);
    pillar.userData.label = null;
    return holder;
  }
  function removeDisc(holder) {
    scene.remove(holder);
    disposeObject(holder);
  }
  function onAnswer(event) {
    if (disposed || webglContextLost) return;
    const { value, correct } = event.detail || {};
    const pillar = pillarFor(value);
    host.dataset.lastAnswer = correct ? 'correct' : 'wrong';
    if (!pillar) return;
    const now = performanceClock.now();
    if (correct) {
      const holder = detachDisc(pillar);
      holder?.userData.setState?.('correct');
      if (reducedMotion) {
        renderFrame();
        setTimeout(() => { if (holder) removeDisc(holder); renderFrame(); }, 600);
        return;
      }
      const target = pillar.getWorldPosition(new THREE.Vector3());
      hop.active = true;
      hop.start = now;
      hop.to.set(target.x * 0.55, MASCOT_HOME.y, 2.1);
      inputLockedUntil = now + HOP_OUT_MS + 150;
      const chompAt = now + HOP_OUT_MS;
      effects.push(t => {
        if (t < chompAt || !holder) return true;
        const k = Math.min(1, (t - chompAt) / 150);
        holder.scale.setScalar(Math.max(0.001, 1 - k));
        if (k >= 1) {
          if (!holder.userData.sparkled) {
            holder.userData.sparkled = true;
            makeSparkles(holder.getWorldPosition(new THREE.Vector3()));
            cameraBumpUntil = t + 120;
          }
          removeDisc(holder);
          return false;
        }
        return true;
      });
    } else {
      const holder = pillar.userData.label;
      if (!holder) return;
      holder.userData.setState?.('wrong');
      if (reducedMotion) {
        renderFrame();
        setTimeout(() => { holder.userData.setState?.('idle'); renderFrame(); }, 600);
        return;
      }
      const baseX = holder.position.x;
      effects.push(t => {
        const k = (t - now) / 300;
        if (k >= 1 || !holder.parent) {
          holder.position.x = baseX;
          setTimeout(() => holder.userData?.setState?.('idle'), 300);
          return false;
        }
        holder.position.x = baseX + Math.sin(k * Math.PI * 6) * 0.08;
        return true;
      });
    }
  }
  window.addEventListener('bb:answer', onAnswer);
  function hopOffset(now) {
    if (!hop.active) return hop.offset.set(0, 0, 0);
    const elapsed = now - hop.start;
    const total = HOP_OUT_MS + 150 + HOP_BACK_MS;
    if (elapsed >= total) { hop.active = false; return hop.offset.set(0, 0, 0); }
    let k; let from; let to;
    if (elapsed < HOP_OUT_MS) { k = elapsed / HOP_OUT_MS; from = MASCOT_HOME; to = hop.to; }
    else if (elapsed < HOP_OUT_MS + 150) { k = 1; from = hop.to; to = hop.to; }
    else { k = (elapsed - HOP_OUT_MS - 150) / HOP_BACK_MS; from = hop.to; to = MASCOT_HOME; }
    const x = from.x + (to.x - from.x) * k;
    const z = from.z + (to.z - from.z) * k;
    const y = 4 * 0.9 * k * (1 - k);
    return hop.offset.set(x - MASCOT_HOME.x, y, z - MASCOT_HOME.z);
  }

  function onPointer(event) {
    if (performanceClock.now() < inputLockedUntil) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(pillarAsset ? [...pillars, pillarAsset] : pillars, true)
      .filter(hit => {
        for (let object = hit.object; object; object = object.parent) if (!object.visible) return false;
        return true;
      });
    if (!hits.length) return;
    const mesh = hits[0].object;
    const slotIndex = 'ABCD'.indexOf(mesh.userData.answer_slot);
    if (slotIndex >= 0 && currentChoices[slotIndex] !== undefined) {
      onSelect?.(currentChoices[slotIndex]);
      return;
    }
    let picked = mesh;
    while (picked && !pillars.includes(picked)) picked = picked.parent;
    if (picked) {
      onSelect?.(picked.userData.value);
    }
  }
  renderer.domElement.addEventListener('pointerdown', onPointer);

  let raf = 0;
  // A transient GPU reset should keep the child in 3D. Ask the browser to restore the
  // context and only fall back to the DOM presentation if restoration never arrives.
  let restoreTimer = 0;
  function contextLost(event) {
    event.preventDefault();
    if (disposed || webglContextLost) return;
    webglContextLost = true;
    cancelAnimationFrame(raf);
    restoreTimer = setTimeout(() => {
      if (!disposed && webglContextLost) onContextLost?.();
    }, CONTEXT_RESTORE_WINDOW_MS);
  }
  function contextRestored() {
    if (disposed || !webglContextLost) return;
    clearTimeout(restoreTimer);
    webglContextLost = false;
    applyQuality();
    frame();
    onContextRestored?.();
  }
  renderer.domElement.addEventListener('webglcontextlost', contextLost);
  renderer.domElement.addEventListener('webglcontextrestored', contextRestored);
  const clock = new THREE.Clock();
  let lastFrameAt = null;
  let frameCount = 0;
  let characterAnimation = null;
  let pendingCharacterReaction = null;
  let pendingAssetLoads = 0;
  let sceneReadyRecorded = false;
  let frameTimingActive = false;
  const gltfRoots = new Set();
  const gltfOwnedMaterials = new Set();
  const assetVisualDisposers = [];
  const applyQuality = createQualityController(renderer, scene, sun, host);
  applyQuality();
  const classObserver = new MutationObserver(() => {
    applyQuality();
    syncMotionState();
    if (reducedMotion) renderFrame();
  });
  classObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  const onSurfaceReady = () => { if (reducedMotion) renderFrame(); };
  window.addEventListener('bb:surface-ready', onSurfaceReady);

  function installAsset(asset, fallback, options, onInstall) {
    pendingAssetLoads += 1;
    const assetStartedAt = performanceClock.now();
    void loadGltfAsset(asset, options).then(root => {
      performanceBudget.recordAssetTiming({
        name: asset,
        duration: Math.max(0, performanceClock.now() - assetStartedAt),
      });
      if (disposed || webglContextLost) return disposeGltfAsset(root);
      assetVisualDisposers.push(polishAuthoredAsset(root));
      fallback?.traverse?.(child => { child.visible = false; });
      gltfRoots.add(root);
      scene.add(root);
      onInstall?.(root);
      host.dispatchEvent(new CustomEvent('bb:webgl-asset-loaded', { detail: { asset } }));
      if (reducedMotion) renderFrame();
    }).catch(error => {
      performanceBudget.recordAssetTiming({
        name: asset,
        duration: Math.max(0, performanceClock.now() - assetStartedAt),
      });
      console.warn(`[BrainBite] ${asset} GLB unavailable; keeping procedural fallback.`, error.message);
    }).finally(() => {
      pendingAssetLoads -= 1;
      recordSceneReady();
    });
  }

  function recordSceneReady() {
      if (!sceneReadyRecorded && pendingAssetLoads === 0) {
        sceneReadyRecorded = true;
        frameTimingActive = true;
        lastFrameAt = performanceClock.now();
        performanceBudget.sampleMemory();
        performanceBudget.sampleRenderer();
        performanceBudget.recordSceneLoad(Math.max(0, performanceClock.now() - sceneStartedAt));
      }
  }

  // Shadows (UI Phase 2.5): only Bite and the answer pillars cast, onto the pier and water,
  // so the shadow pass stays inside the 200 draw-call budget. The quality controller turns
  // the shadow map off on the performance and mobile tiers.
  const castShadows = root => root.traverse(child => { if (child.isMesh) child.castShadow = true; });
  castShadows(mascotFallback);
  installAsset('mascot', mascotFallback, {
    position: [0, 0.42, 4.8], rotation: [0, Math.PI, 0], scale: 0.52,
  }, root => {
    castShadows(root);
    mascot = root;
    characterAnimation = createCharacterAnimation(root);
    host.dataset.characterAnimated = String(characterAnimation.animated);
    characterAnimation.update(0, reducedMotion);
    if (pendingCharacterReaction) {
      characterAnimation.react(pendingCharacterReaction);
      characterAnimation.update(reducedMotion ? 0 : clock.getElapsedTime(), reducedMotion);
      host.dataset.characterPoseY = String(mascot.position.y);
      pendingCharacterReaction = null;
    }
  });
  if (constructionProfile.optionalProps) {
    installAsset('kraken', krakenFallback, {
      position: [0, 0.1, -3], scale: 1.05,
    }, root => { kraken = root; setEncounter(encounter); });
    installAsset('pillars', null, {
      position: [0, 0, 0.6], scale: 4 / 3,
    }, root => {
      pillarAsset = root;
      root.userData.slotChildren = [];
      root.traverse(child => {
        if ('ABCD'.includes(child.userData.answer_slot || '_')) root.userData.slotChildren.push(child);
        if (child.isMesh) { child.castShadow = true; child.receiveShadow = true; }
        if (child.userData.brainbite_kind === 'answer_pillar_label') child.visible = false;
        if (/pillar_(ring|shaft|base|cap|top|plate)/.test(child.userData.brainbite_kind || '') && child.material) {
          child.material = child.material.clone();
          gltfOwnedMaterials.add(child.material);
          child.material.color.setHex(/shaft/.test(child.userData.brainbite_kind) ? 0xb8bba0 : /top|plate/.test(child.userData.brainbite_kind) ? 0xd6cfab : 0xc6c7a2);
          child.material.map = cliff.map;
          child.material.bumpMap = cliff.bumpMap;
          child.material.bumpScale = 0.025;
          child.material.roughness = /top|plate/.test(child.userData.brainbite_kind) ? 0.78 : 0.91;
        }
      });
      setChoices(currentChoices, true);
    });
  }
  const onResize = () => {
    const w = Math.max(host.clientWidth || width, 1);
    const h = Math.max(host.clientHeight || height, 1);
    if (disposed || webglContextLost) return;
    fitSceneCamera(camera, w / h, battleFraming(w / h));
    cameraBaseY = camera.position.y;
    renderer.setSize(w, h);
    layoutAnswerButtons();
    if (reducedMotion) renderFrame();
  };
  window.addEventListener('resize', onResize);
  const resizeObserver = new ResizeObserver(onResize);
  resizeObserver.observe(host);

  const onMotionChange = event => {
    if (disposed || webglContextLost) return;
    reducedMotion = event.matches || shouldReduceMotion();
    cancelAnimationFrame(raf);
    if (reducedMotion) clock.stop();
    else clock.start();
    frame();
  };
  motion.addEventListener('change', onMotionChange);

  function syncMotionState() {
    if (disposed || webglContextLost) return;
    const next = shouldReduceMotion();
    if (next === reducedMotion) return;
    reducedMotion = next;
    cancelAnimationFrame(raf);
    if (reducedMotion) clock.stop();
    else clock.start();
    frame();
  }

  // Rendering consults the renderer's live context state, not only our own flag: a context
  // can already be lost before `webglcontextlost` is dispatched, and rendering inside that
  // window makes three.js read a null uniform name and throw. That exception used to escape
  // the frame loop as an unhandled error. Skipping the frame keeps the loop alive and the
  // event still arrives to start the restore window.
  function renderFrame() {
    if (disposed || webglContextLost || renderer.getContext().isContextLost()) return;
    renderer.render(scene, camera);
    recordSceneReady();
  }

  function frame() {
    if (disposed || webglContextLost) return;
    const now = performanceClock.now();
    if (frameTimingActive && lastFrameAt !== null) performanceBudget.recordFrame(Math.max(0, now - lastFrameAt));
    lastFrameAt = now;
    frameCount += 1;
    const t = reducedMotion ? 0 : clock.getElapsedTime();
    fallMat.uniforms.time.value = t;
    characterAnimation?.update(t, reducedMotion);
    programmableBit.update(t, reducedMotion);
    kraken.position.y = 0.1 + Math.sin(t * 1.3) * 0.12;
    kraken.rotation.y = Math.sin(t * 0.4) * 0.08;
    const bob = Math.sin(t * 2) * 0.03;
    if (characterAnimation) mascot.position.y += bob;
    else mascot.position.y = 0.42 + bob;
    const offset = hopOffset(now);
    mascot.position.x = MASCOT_HOME.x + offset.x;
    mascot.position.z = MASCOT_HOME.z + offset.z;
    mascot.position.y += offset.y;
    for (let i = effects.length - 1; i >= 0; i -= 1) if (!effects[i](now)) effects.splice(i, 1);
    // From the second world on the pillars drift slowly (G4.3). It is only visual: answers
    // never expire, and reduced motion keeps them still.
    const drifting = encounter.world === 'words' || encounter.world === 'spanish';
    pillars.forEach((pillar, i) => {
      const disc = pillar.userData.label;
      if (disc) disc.position.y = DISC_Y + Math.sin((t / 2.4) * Math.PI * 2 + i * 0.9) * 0.04;
      if (drifting && pillar.userData.baseX !== undefined) pillar.position.x = pillar.userData.baseX + Math.sin(t * 0.6 + i * 1.7) * 0.14;
    });
    if (drifting && pillarAsset) {
      for (const child of pillarAsset.userData.slotChildren || []) {
        const pillar = pillars['ABCD'.indexOf(child.userData.answer_slot)];
        if (pillar) child.position.x = pillar.position.x / pillarAsset.scale.x;
      }
    }
    if (drifting && frameCount % 20 === 0) { layoutAnswerButtons(); placeNibbler(); }
    camera.position.y = cameraBaseY + (now < cameraBumpUntil ? 0.05 : 0);
    if (nibbler.visible) nibbler.rotation.y = Math.sin(t * 3) * 0.35;
    if (paw.visible) paw.children.forEach(child => { child.material.opacity = 0.7 + Math.sin(t * 4) * 0.25; });
    water.position.y = Math.sin(t * 1.2) * 0.015;
    water.material.map.offset.y = t * 0.008;
    renderFrame();
    if (frameCount % 60 === 0) {
      performanceBudget.sampleMemory();
      performanceBudget.sampleRenderer();
    }
    if (!reducedMotion) raf = requestAnimationFrame(frame);
  }
  frame();

  return {
    kind: 'battle',
    getPerformanceReport() { return performanceBudget.report(); },
    setChoices,
    setEncounter,
    setNibbler,
    setBossState,
    setRescue,
    highlight,
    react(state) {
      if (characterAnimation) {
        const next = characterAnimation.react?.(state);
        if (next) {
          characterAnimation.update(reducedMotion ? 0 : clock.getElapsedTime(), reducedMotion);
          host.dataset.characterState = next;
          host.dataset.characterPoseY = String(mascot.position.y);
        }
      } else if (state) {
        pendingCharacterReaction = state;
        host.dataset.characterState = state;
      }
      if (reducedMotion) renderFrame();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(raf);
      longTaskObserver?.disconnect?.();
      characterAnimation?.dispose();
      programmableBit.dispose();
      window.removeEventListener('bb:bit-event', onBitEvent);
      window.removeEventListener('bb:answer', onAnswer);
      effects.length = 0;
      clearPillars();
      window.removeEventListener('resize', onResize);
      motion.removeEventListener('change', onMotionChange);
      classObserver.disconnect();
      window.removeEventListener('bb:surface-ready', onSurfaceReady);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointer);
      renderer.domElement.removeEventListener('webglcontextlost', contextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', contextRestored);
      clearTimeout(restoreTimer);
      controls.remove();
      delete host.dataset.encounter;
      for (const key of ['characterAnimated', 'characterState', 'characterPoseY', 'graphicsTier', 'shadowSize', 'pixelRatio', 'programmableBit', 'sceneDetail', 'foliageTrees', 'answerDiscs', 'lastAnswer', 'nibblerSlot', 'nibblerNext', 'bossPhase', 'inked', 'rescue']) delete host.dataset[key];
      // GLTF geometry, original materials, and textures belong to the parse cache. Release
      // clone-owned Skeleton/bone textures and detach cached roots before generic traversal;
      // only the highlight materials cloned locally above belong to this scene.
      for (const material of gltfOwnedMaterials) material.dispose();
      gltfOwnedMaterials.clear();
      cliff.map.dispose();
      cliff.dispose();
      for (const root of gltfRoots) disposeGltfAsset(root);
      assetVisualDisposers.forEach(dispose => dispose());
      gltfRoots.clear();
      disposeObject(scene);
      sun.shadow.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
