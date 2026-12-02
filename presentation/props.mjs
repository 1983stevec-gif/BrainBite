/** Shared procedural props for Batch 9 spike scenes */
import * as THREE from '../vendor/three/three.module.js';

export function makeMascot({ facing = 0, wave = true } = {}) {
  const g = new THREE.Group();
  const blue = new THREE.MeshStandardMaterial({ color: 0x3b9dff, roughness: 0.55, metalness: 0.05 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1f6fd4, roughness: 0.6 });
  const pack = new THREE.MeshStandardMaterial({ color: 0x3f9a4a, roughness: 0.7 });
  const shoe = new THREE.MeshStandardMaterial({ color: 0x2f6fd6, roughness: 0.45 });
  const accent = new THREE.MeshStandardMaterial({ color: 0xffd24a, roughness: 0.4 });
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
  const black = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5 });
  const blush = new THREE.MeshStandardMaterial({ color: 0xff8aa8, roughness: 0.6 });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.55, 28, 20), blue);
  body.scale.set(1, 1.08, 0.95);
  body.position.y = 0.95;
  g.add(body);

  // Spikes / quills
  for (let i = 0; i < 9; i++) {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.42, 7), dark);
    const a = -0.9 + i * 0.22;
    spike.position.set(Math.sin(a) * 0.38, 1.35 + Math.cos(a * 0.4) * 0.08, -0.28 + Math.cos(a) * 0.12);
    spike.rotation.z = a * 0.35;
    spike.rotation.x = -0.55;
    g.add(spike);
  }

  const earL = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), blue);
  earL.position.set(-0.38, 1.42, 0.05);
  const earR = earL.clone();
  earR.position.x = 0.38;
  g.add(earL, earR);

  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), white);
  eyeL.position.set(-0.18, 1.05, 0.42);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.18;
  const pupilL = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), black);
  pupilL.position.set(-0.16, 1.05, 0.5);
  const pupilR = pupilL.clone();
  pupilR.position.x = 0.16;
  const cheekL = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), blush);
  cheekL.position.set(-0.32, 0.9, 0.38);
  const cheekR = cheekL.clone();
  cheekR.position.x = 0.32;
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), black);
  nose.position.set(0, 0.92, 0.52);
  g.add(eyeL, eyeR, pupilL, pupilR, cheekL, cheekR, nose);

  const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.28), pack);
  backpack.position.set(0, 0.95, -0.52);
  const strapL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.06), pack);
  strapL.position.set(-0.22, 1.0, -0.2);
  const strapR = strapL.clone();
  strapR.position.x = 0.22;
  g.add(backpack, strapL, strapR);

  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.28, 4, 8), blue);
  armL.position.set(-0.62, 0.95, 0.1);
  armL.rotation.z = 0.35;
  const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.28, 4, 8), blue);
  armR.position.set(0.62, 1.15, 0.15);
  armR.rotation.z = wave ? -1.1 : -0.25;
  armR.name = 'waveArm';
  g.add(armL, armR);

  const legL = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.18, 4, 8), blue);
  legL.position.set(-0.2, 0.38, 0.05);
  const legR = legL.clone();
  legR.position.x = 0.2;
  const shoeL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.34), shoe);
  shoeL.position.set(-0.2, 0.12, 0.08);
  const shoeR = shoeL.clone();
  shoeR.position.x = 0.2;
  const toeL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.1), accent);
  toeL.position.set(-0.2, 0.12, 0.24);
  const toeR = toeL.clone();
  toeR.position.x = 0.2;
  g.add(legL, legR, shoeL, shoeR, toeL, toeR);

  g.rotation.y = facing;
  g.userData.waveArm = armR;
  return g;
}

let treeAssets;
const TREE_CACHE_GEOMETRIES = new WeakSet();
const TREE_CACHE_MATERIALS = new WeakSet();

// A crown of curved leaves, shared by every tree rather than a faceted solid blob.
function makeLeafCrownGeometry() {
  const positions = [], colors = [], indices = [];
  const transform = new THREE.Object3D();
  const point = new THREE.Vector3();
  // Rounded lobes need only a small mesh at their actual on-screen size. Keeping
  // this coarse avoids delaying UI timers during the first live scene renders.
  const leafCount = 8, lengthSegments = 5, radialSegments = 6;
  for (let leaf = 0; leaf < leafCount; leaf++) {
    const azimuth = leaf * 2.399963;
    const y = 1 - 2 * (leaf + 0.5) / leafCount;
    const radius = Math.sqrt(1 - y * y);
    transform.position.set(Math.cos(azimuth) * radius * 0.65, y * 0.7, Math.sin(azimuth) * radius * 0.65);
    transform.rotation.set(0.35 + y * 0.6, azimuth, Math.sin(azimuth) * 0.6);
    transform.updateMatrix();
    const start = positions.length / 3;
    for (let row = 0; row <= lengthSegments; row++) {
      const t = row / lengthSegments;
      const halfWidth = Math.pow(Math.sin(t * Math.PI), 0.6) * 0.4;
      for (let side = 0; side <= radialSegments; side++) {
        const angle = side / radialSegments * Math.PI * 2;
        point.set(Math.cos(angle) * halfWidth, (t - 0.4) * 0.75,
          Math.sin(angle) * halfWidth * 0.3 + Math.sin(t * Math.PI) * 0.07);
        point.applyMatrix4(transform.matrix);
        positions.push(point.x, point.y, point.z);
        const shade = new THREE.Color(0x95bc85).lerp(new THREE.Color(0xd5e7ab), t * 0.65 + (leaf % 3) * 0.08);
        colors.push(shade.r, shade.g, shade.b);
      }
    }
    for (let row = 0; row < lengthSegments; row++) for (let side = 0; side < radialSegments; side++) {
      const a = start + row * (radialSegments + 1) + side, b = a + radialSegments + 1;
      indices.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  // An irregular smooth core fills the envelope, so sparse broad lobes can retain
  // a full crown without dozens of overlapping surfaces at every pixel.
  const core = new THREE.SphereGeometry(0.72, 12, 8);
  const corePosition = core.getAttribute('position');
  const coreStart = positions.length / 3;
  for (let i = 0; i < corePosition.count; i++) {
    const x = corePosition.getX(i), y = corePosition.getY(i), z = corePosition.getZ(i);
    const variation = 1 + Math.sin(x * 8 + y * 6) * Math.sin(z * 9 - y * 4) * 0.08;
    positions.push(x * variation, y * variation * 0.93, z * variation);
    const shade = new THREE.Color(0x8fb380).lerp(new THREE.Color(0xc8dda2), Math.max(0, y * 0.55 + 0.4));
    colors.push(shade.r, shade.g, shade.b);
  }
  for (const index of core.index.array) indices.push(coreStart + index);
  core.dispose();
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

// GLB clones share cached resources. Every visual override here belongs to this mount.
export function polishAuthoredAsset(root) {
  const materials = new Map(), geometries = new Set();
  let crownTemplate = null;
  root.traverse(mesh => {
    if (!mesh.isMesh) return;
    const source = mesh.material;
    if (Array.isArray(source)) return;
    if (!materials.has(source)) {
      const material = source.clone();
      const name = source.name || '';
      if (/Bite_V2_(blue|cyan|crest)/.test(name)) material.roughness = 0.4;
      if (/Bite_V2_(iris|ink|white)/.test(name)) material.roughness = 0.19;
      if (/gold/i.test(name)) { material.metalness = 0.4; material.roughness = 0.32; }
      if (/Leaf/.test(name)) {
        material.color.setHex(/Light/.test(name) ? 0xb7d291 : /Dark/.test(name) ? 0x789c75 : 0x9fbd83);
        material.vertexColors = true;
        material.side = THREE.FrontSide;
        material.roughness = 0.8;
        material.flatShading = false;
        material.emissive.setHex(0x243a2c);
        material.emissiveIntensity = 0.12;
      }
      materials.set(source, material);
    }
    mesh.material = materials.get(source);
    if (/Canopy/.test(mesh.name)) {
      // BufferGeometry.boundingBox is mutable cache state. Measure a temporary clone so
      // authored polish never writes into the parsed GLTF document shared by every mount.
      const measuredGeometry = mesh.geometry.clone();
      measuredGeometry.computeBoundingBox();
      const bounds = measuredGeometry.boundingBox;
      if (!bounds) {
        measuredGeometry.dispose();
        return;
      }
      const size = bounds.getSize(new THREE.Vector3()).multiplyScalar(0.5);
      const center = bounds.getCenter(new THREE.Vector3());
      measuredGeometry.dispose();
      // Compute the template/normals once, not once for every loaded crown.
      crownTemplate ||= makeLeafCrownGeometry();
      const geometry = crownTemplate.clone();
      geometry.scale(size.x, size.y, size.z);
      geometry.translate(center.x, center.y, center.z);
      geometries.add(geometry);
      mesh.geometry = geometry;
      mesh.castShadow = false;
    }
  });
  crownTemplate?.dispose();
  return () => {
    materials.forEach(material => material.dispose());
    geometries.forEach(geometry => geometry.dispose());
  };
}

function getTreeAssets() {
  if (treeAssets) return treeAssets;

  const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 });
  const branchMaterial = new THREE.MeshStandardMaterial({ color: 0x81502a, roughness: 0.92 });
  const canopyMaterials = [
    new THREE.MeshStandardMaterial({ color: 0x789c75, vertexColors: true, roughness: 0.86, emissive: 0x243a2c, emissiveIntensity: 0.12 }),
    new THREE.MeshStandardMaterial({ color: 0x9fbd83, vertexColors: true, roughness: 0.82, emissive: 0x243a2c, emissiveIntensity: 0.12 }),
    new THREE.MeshStandardMaterial({ color: 0xb7d291, vertexColors: true, roughness: 0.78, emissive: 0x243a2c, emissiveIntensity: 0.12 }),
  ];
  const frondMaterials = [
    new THREE.MeshStandardMaterial({ color: 0x267541, roughness: 0.86, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0x4b9d43, roughness: 0.8, side: THREE.DoubleSide }),
  ];

  const frondShape = new THREE.Shape();
  frondShape.moveTo(0, -0.52);
  frondShape.quadraticCurveTo(0.17, -0.08, 0.06, 0.52);
  frondShape.quadraticCurveTo(-0.06, 0.18, 0, -0.52);

  treeAssets = {
    trunkGeometry: new THREE.CylinderGeometry(0.14, 0.22, 1.7, 9),
    branchGeometry: new THREE.CylinderGeometry(0.055, 0.09, 0.86, 7),
    canopyGeometry: makeLeafCrownGeometry(),
    frondGeometry: new THREE.ShapeGeometry(frondShape),
    trunkMaterial,
    branchMaterial,
    canopyMaterials,
    frondMaterials,
  };
  for (const value of Object.values(treeAssets)) {
    const values = Array.isArray(value) ? value : [value];
    for (const resource of values) {
      if (resource?.isBufferGeometry) TREE_CACHE_GEOMETRIES.add(resource);
      if (resource?.isMaterial) TREE_CACHE_MATERIALS.add(resource);
    }
  }
  return treeAssets;
}

export function makeTree(x, z, scale = 1) {
  const assets = getTreeAssets();
  const g = new THREE.Group();
  g.name = 'TropicalTree';
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);

  const trunk = new THREE.Mesh(assets.trunkGeometry, assets.trunkMaterial);
  trunk.position.y = 0.85;
  g.add(trunk);

  const branchSpecs = [
    [-0.28, 1.03, -0.08, -0.58, 0.2],
    [0.24, 1.13, -0.02, 0.54, -0.16],
    [-0.04, 1.28, -0.12, -0.2, 0.6],
  ];
  for (const [xOffset, y, zOffset, zRotation, xRotation] of branchSpecs) {
    const branch = new THREE.Mesh(assets.branchGeometry, assets.branchMaterial);
    branch.position.set(xOffset, y, zOffset);
    branch.rotation.set(xRotation, 0, zRotation);
    g.add(branch);
  }

  const variation = Math.abs(Math.sin(x * 4.71 + z * 2.17));
  const canopySpecs = [
    { position: [0, 1.52, 0.04], scale: [0.93, 0.48, 0.72], material: 0, rotation: 0.2 },
    { position: [-0.42, 1.88, 0.01], scale: [0.76, 0.6, 0.62], material: 1, rotation: -0.24 },
    { position: [0.39, 1.98, -0.1], scale: [0.72, 0.66, 0.58], material: 1, rotation: 0.36 },
    { position: [-0.12, 2.34, -0.04], scale: [0.57, 0.65, 0.5], material: 2, rotation: -0.12 },
  ];
  for (const spec of canopySpecs) {
    const canopy = new THREE.Mesh(assets.canopyGeometry, assets.canopyMaterials[spec.material]);
    canopy.position.set(...spec.position);
    canopy.scale.set(...spec.scale);
    canopy.rotation.y = spec.rotation + variation * 0.12;
    g.add(canopy);
  }

  const frondSpecs = [
    [-0.72, 1.72, 0.12, -0.92, -0.14, 0.86],
    [-0.5, 2.12, 0.1, -0.52, 0.16, 0.72],
    [0.58, 1.78, 0.14, 0.88, 0.12, 0.8],
    [0.42, 2.22, -0.02, 0.56, -0.12, 0.68],
    [0.03, 2.63, -0.04, 0.08, 0.06, 0.6],
  ];
  for (let index = 0; index < frondSpecs.length; index++) {
    const [xOffset, y, zOffset, zRotation, yRotation, length] = frondSpecs[index];
    const frond = new THREE.Mesh(assets.frondGeometry, assets.frondMaterials[index % 2]);
    frond.position.set(xOffset, y, zOffset);
    frond.rotation.set(0, yRotation + variation * 0.08, zRotation);
    frond.scale.set(0.72, length, 1);
    g.add(frond);
  }

  return g;
}

export function makeTreeGrove(placements) {
  const grove = new THREE.Group();
  grove.name = 'TropicalTreeGrove';
  const batches = new Map();
  for (const [x, z, scale] of placements) {
    const tree = makeTree(x, z, scale);
    tree.updateMatrixWorld(true);
    tree.traverse(mesh => {
      if (!mesh.isMesh) return;
      const key = `${mesh.geometry.uuid}:${mesh.material.uuid}`;
      if (!batches.has(key)) batches.set(key, { geometry: mesh.geometry, material: mesh.material, matrices: [] });
      batches.get(key).matrices.push(mesh.matrixWorld.clone());
    });
  }
  // Bake the original tree transforms, retaining every branch and frond.
  for (const { geometry, material, matrices } of batches.values()) {
    const batch = new THREE.InstancedMesh(geometry, material, matrices.length);
    matrices.forEach((matrix, index) => batch.setMatrixAt(index, matrix));
    batch.instanceMatrix.needsUpdate = true;
    batch.computeBoundingSphere();
    grove.add(batch);
  }
  return grove;
}

export function makeRock(x, z, s = 1) {
  const mesh = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.55 * s, 0),
    new THREE.MeshStandardMaterial({ color: 0x8b9088, roughness: 0.95 })
  );
  mesh.position.set(x, 0.28 * s, z);
  mesh.scale.set(1.2, 0.7, 1);
  mesh.rotation.y = x + z;
  return mesh;
}

export function makeLabelSprite(text, { w = 256, h = 128, font = 'bold 44px system-ui,sans-serif' } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(255, 245, 220, 0.96)';
  ctx.strokeStyle = '#3a2918';
  ctx.lineWidth = 10;
  roundRect(ctx, 14, 22, w - 28, h - 44, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1a120a';
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(text), w / 2, h / 2 + 2);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sprite.scale.set(1.7, 0.85, 1);
  return sprite;
}

// ---- Wooden answer discs (UI Phase 2.1) -----------------------------------------------
// The target shows answers as carved wooden medallions on the pillars. The disc face is a
// canvas texture so any answer (numbers, stacked fractions, words, Spanish phrases) can be
// drawn with the self-hosted display font; it is redrawn once that font has loaded.
const DISC_FONT = 'Fredoka, Nunito, system-ui, sans-serif';

function drawDiscFace(ctx, size, value, state) {
  const c = size / 2;
  const r = size * 0.45;
  ctx.clearRect(0, 0, size, size);
  const wood = ctx.createRadialGradient(c - r * 0.3, c - r * 0.35, r * 0.1, c, c, r);
  if (state === 'correct') { wood.addColorStop(0, '#d9ffc2'); wood.addColorStop(1, '#3a9c3f'); }
  else if (state === 'rescue') { wood.addColorStop(0, '#fff3b0'); wood.addColorStop(0.6, '#f5c518'); wood.addColorStop(1, '#b7791f'); }
  else if (state === 'wrong') { wood.addColorStop(0, '#ffd0c4'); wood.addColorStop(1, '#b8452c'); }
  else { wood.addColorStop(0, '#dcac6c'); wood.addColorStop(0.65, '#c08a4c'); wood.addColorStop(1, '#8a5a2b'); }
  ctx.fillStyle = '#5b3a1a';
  ctx.beginPath(); ctx.arc(c, c, r + size * 0.035, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = wood;
  ctx.beginPath(); ctx.arc(c, c, r, 0, Math.PI * 2); ctx.fill();
  // Grain: a few low-alpha arcs, deterministic per value so a disc never flickers.
  let seed = [...String(value)].reduce((sum, ch) => sum + ch.charCodeAt(0), 7);
  const rand = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  ctx.strokeStyle = 'rgba(70,40,15,0.18)';
  ctx.lineWidth = size * 0.008;
  for (let i = 0; i < 7; i += 1) {
    ctx.beginPath();
    ctx.arc(c + (rand() - 0.5) * r * 0.4, c + (rand() - 0.5) * r * 0.4, r * (0.25 + i * 0.1), rand() * 6, rand() * 6 + 1.6);
    ctx.stroke();
  }
  // Bevel highlight.
  ctx.strokeStyle = 'rgba(255,240,210,0.45)';
  ctx.lineWidth = size * 0.02;
  ctx.beginPath(); ctx.arc(c, c, r * 0.93, Math.PI * 1.05, Math.PI * 1.75); ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (state === 'ink') {
    // Ink cloud (boss phase 2): the answer is hidden under a dark blot.
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath();
    for (let i = 0; i < 9; i += 1) {
      const a = (i / 9) * Math.PI * 2;
      ctx.moveTo(c, c);
      ctx.arc(c + Math.cos(a) * r * 0.3, c + Math.sin(a) * r * 0.3, r * 0.62, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.fillStyle = '#e9d5ff';
    ctx.font = `700 ${Math.round(size * 0.3)}px ${DISC_FONT}`;
    ctx.fillText('?', c, c + size * 0.02);
    return;
  }
  ctx.fillStyle = '#2a1a0c';
  const text = String(value);
  const fraction = text.match(/^(\d+)\s*\/\s*(\d+)$/);
  const maxWidth = r * 1.55;
  if (fraction) {
    const px = Math.round(size * 0.23);
    ctx.font = `700 ${px}px ${DISC_FONT}`;
    ctx.fillText(fraction[1], c, c - size * 0.13);
    ctx.fillRect(c - size * 0.14, c - size * 0.012, size * 0.28, size * 0.024);
    ctx.fillText(fraction[2], c, c + size * 0.15);
    return;
  }
  let px = Math.round(size * (text.length <= 2 ? 0.34 : text.length <= 4 ? 0.26 : 0.2));
  const fits = () => { ctx.font = `700 ${px}px ${DISC_FONT}`; return ctx.measureText(text).width <= maxWidth; };
  while (!fits() && px > size * 0.11) px -= 2;
  if (fits()) { ctx.fillText(text, c, c + px * 0.04); return; }
  // Two lines for long phrases ("muchas gracias").
  const words = text.split(/\s+/);
  const half = Math.ceil(words.length / 2);
  const lines = words.length > 1 ? [words.slice(0, half).join(' '), words.slice(half).join(' ')] : [text];
  px = Math.round(size * 0.16);
  const linesFit = () => { ctx.font = `700 ${px}px ${DISC_FONT}`; return lines.every(line => ctx.measureText(line).width <= maxWidth); };
  while (!linesFit() && px > size * 0.08) px -= 2;
  lines.forEach((line, i) => ctx.fillText(line, c, c + (i - (lines.length - 1) / 2) * px * 1.05));
}

export function makeAnswerDisc(value, { size = 512, anisotropy = 4 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  // The cylinder cap's UVs run sideways once the disc is stood up; turn the face upright.
  texture.center.set(0.5, 0.5);
  texture.rotation = Math.PI / 2;
  let state = 'idle';
  const paint = () => { drawDiscFace(ctx, size, value, state); texture.needsUpdate = true; };
  paint();
  // Redraw with the display font once it is available (it is self-hosted and precached).
  document.fonts?.load?.(`700 64px Fredoka`).then(paint, () => {});
  const face = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.62, metalness: 0.02, emissive: 0x000000, alphaTest: 0.5 });
  // One material, one draw call per disc (the battle scene runs close to its 200-call
  // budget). CylinderGeometry groups are 0 side, 1 top cap, 2 bottom cap: the side's UVs are
  // pointed at the dark rim ring of the face texture so the edge reads as wood, not as a
  // smeared copy of the face. The top cap faces the camera once the disc is stood up.
  const geometry = new THREE.CylinderGeometry(0.62, 0.62, 0.14, 48);
  const uv = geometry.getAttribute('uv');
  const side = geometry.groups[0];
  for (let i = side.start; i < side.start + side.count; i += 1) uv.setXY(geometry.index.getX(i), 0.5, 0.968);
  geometry.clearGroups();
  const disc = new THREE.Mesh(geometry, face);
  disc.rotation.x = Math.PI / 2;
  disc.name = 'answerDisc';
  disc.castShadow = true;
  const holder = new THREE.Group();
  holder.add(disc);
  holder.userData = {
    value,
    disc,
    rescue: false,
    setState(next) {
      if (next === 'idle' && holder.userData.rescue) next = 'rescue';
      if (next === state) return;
      state = next;
      paint();
      const glow = next === 'correct' ? 0x3dff8a : next === 'wrong' ? 0xff5a5a : next === 'rescue' ? 0xffc93c : 0x000000;
      face.emissive.setHex(glow);
      face.emissiveIntensity = next === 'idle' || next === 'ink' ? 0 : next === 'rescue' ? 0.25 : 0.35;
    },
  };
  return holder;
}

export function makeWorldSign(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const wood = ctx.createLinearGradient(0, 16, 0, 112);
  wood.addColorStop(0, '#906137');
  wood.addColorStop(0.48, '#4e301d');
  wood.addColorStop(1, '#2b2116');
  ctx.fillStyle = wood;
  roundRect(ctx, 8, 16, 496, 96, 14);
  ctx.fill();
  ctx.strokeStyle = '#d7af61';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(242,205,130,0.18)';
  ctx.lineWidth = 2;
  for (const y of [34, 94]) {
    ctx.beginPath(); ctx.moveTo(28, y); ctx.lineTo(484, y - 4); ctx.stroke();
  }
  ctx.fillStyle = '#f9d890';
  ctx.shadowColor = '#171b10';
  ctx.shadowOffsetY = 3;
  ctx.shadowBlur = 3;
  ctx.font = 'bold 46px Trebuchet MS,sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 64);
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  for (const x of [30, 482]) {
    ctx.beginPath(); ctx.arc(x, 64, 6, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sprite.scale.set(2.6, 0.65, 1);
  return sprite;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function disposeObject(obj) {
  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();
  obj.traverse((child) => {
    if (child.isInstancedMesh) child.dispose();
    if (child.geometry && !TREE_CACHE_GEOMETRIES.has(child.geometry)) geometries.add(child.geometry);
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      for (const m of mats) {
        if (TREE_CACHE_MATERIALS.has(m)) continue;
        materials.add(m);
        for (const value of Object.values(m)) if (value?.isTexture) textures.add(value);
      }
    }
    if (child.skeleton?.boneTexture?.isTexture) textures.add(child.skeleton.boneTexture);
  });
  textures.forEach(texture => texture.dispose());
  materials.forEach(material => material.dispose());
  geometries.forEach(geometry => geometry.dispose());
}
