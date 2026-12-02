const CACHE = 'brainbite-v2.0-shell-runtime-74c7e849203749fcf150cd7853d6a7ba8102ccf1aeb46dc9da5c30c2b15627d1';
const FALLBACK = './index.html';
const CORE = [
  './',
  './index.html',
  './styles.css',
  './fonts.css',
  './sw-register.js',
  './app.js',
  './assets/fonts/fredoka-variable.woff2',
  './assets/fonts/nunito-variable.woff2',
  './content/storage-copies.js',
  './content/explainers.js',
  './content/run-builder.js',
  './content/boss-phases.js',
  './content/experience-registry.js',
  './content/content-review-manifest.js',
  './content/content-control-gate.js',
  './content/code-bridge.mjs',
  './content/code-bridge-curriculum.mjs',
  './content/code-lab.mjs',
  './content/programmable-bits.mjs',
  './content/programmable-bit-curriculum.mjs',
  './content/typing-progression.mjs',
  './brainbite-core.mjs',
  './manifest.webmanifest',
  './privacy.html',
  './terms.html',
  './support.html',
  './assets/art/nib.svg',
  './assets/art/zip.svg',
  './assets/art/bloop.svg',
  './assets/art/scout.svg',
  './assets/art/bite-village.svg',
  './assets/art/number-nebula.svg',
  './assets/art/wordwood.svg',
  './assets/art/language-portals.svg',
  './presentation/platform.js',
  './presentation/boot.mjs',
  './presentation/expedition-ui.mjs',
  './presentation/expedition.css',
  './presentation/presentation-adapter.mjs',
  './presentation/capability.mjs',
  './presentation/performance-budget.mjs',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './audio/AUDIO_MANIFEST.json',
  './audio/AUDIO_MANIFEST_v1.8.json',
  './audio/AUDIO_FILES_v6.json',
];
const OFFLINE_CONTENT = [
  './content/concept-morph-v1.8.json',
  './content/content-manifest.json',
  './content/curriculum-map-v1.4.json',
  './content/french-core-v1.json',
  './content/german-core-v1.json',
  './content/italian-core-v1.json',
  './content/japanese-core-v1.json',
  './content/language-depth-v1.8.json',
  './content/language-question-bank-v1.7.json',
  './content/language-question-bank-v1.9.json',
  './content/math-35-v1.json',
  './content/math-6-v1.json',
  './content/math-core-v1.json',
  './content/math-curated-v3.json',
  './content/math-expanded-v2.json',
  './content/math-k2-v1.json',
  './content/math-question-bank-v1.7.json',
  './content/math-question-bank-v1.9.json',
  './content/skill-links.v1.json',
  './content/spanish-core-v1.json',
  './content/spanish-curated-v3.json',
  './content/spanish-expanded-v2.json',
  './content/words-35-v1.json',
  './content/words-6-v1.json',
  './content/words-core-v1.json',
  './content/words-curated-v3.json',
  './content/words-expanded-v2.json',
  './content/words-k2-v1.json',
  './content/words-question-bank-v1.7.json',
  './content/words-question-bank-v1.9.json',
];
const OPTIONAL_3D = [
  './presentation/expedition-scene.mjs',
  './assets/art/jungle-stone-albedo-v1.png',
  './assets/art/jungle-ground-albedo-v1.png',
  "./presentation/webgl-home.mjs",
  "./presentation/webgl-battle.mjs",
  './presentation/gltf-assets.mjs',
  './presentation/jungle-environment.mjs',
  './presentation/character-animation.mjs',
  './presentation/graphics-quality.mjs',
  './presentation/surface-textures.mjs',
  './presentation/props.mjs',
  './presentation/programmable-bit.mjs',
  './presentation/world-profiles.mjs',
  './presentation/bubble-reef-kit.mjs',
  './presentation/bubble-reef-route-kit.mjs',
  './presentation/bubble-reef-base-contribution.mjs',
  './presentation/match-plates.mjs',
  './assets/art/match-home-plate.jpg',
  './assets/art/match-battle-plate.jpg',
  './content/bubble-reef/rewards.mjs',
  './vendor/three/three.module.js',
  './vendor/three/addons/loaders/GLTFLoader.js',
  './vendor/three/addons/utils/BufferGeometryUtils.js',
  './vendor/three/addons/utils/SkeletonUtils.js',
  './assets/generated/blender/glb/brainbite_mascot.glb',
  './assets/generated/blender/glb/brainbite_jungle_props.glb',
  './assets/generated/blender/glb/brainbite_portal.glb',
  './assets/generated/blender/glb/brainbite_answer_pillars.glb',
  './assets/generated/blender/glb/brainbite_kraken.glb',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(async cache => {
    // Do not mark this revision complete until every runtime dependency is present.
    // A rejected addAll keeps the previous worker active and its cache untouched.
    await cache.addAll([...CORE, ...OFFLINE_CONTENT]);
    await cache.put(
      new URL('__brainbite_precache_complete__', self.registration.scope).href,
      new Response(CACHE, { headers: { 'Content-Type': 'text/plain' } }),
    );
    await Promise.allSettled(OPTIONAL_3D.map(url => cache.add(url)));
  }));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.open(CACHE).then(async cache => {
    const complete = await cache.match(new URL('__brainbite_precache_complete__', self.registration.scope).href);
    if (!complete) return;
    // An older worker can still control an open mission after this revision activates.
    // Keep its revision-scoped cache until an activation occurs with no window clients.
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (windows.length) return;
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)));
  }));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => response.ok ? response : Promise.reject()).catch(async () => {
      const cache = await caches.open(CACHE);
      return cache.match(FALLBACK);
    }));
    return;
  }
  event.respondWith(caches.open(CACHE).then(cache => cache.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok && response.type === 'basic') cache.put(request, response.clone());
    return response;
  }))));
});
