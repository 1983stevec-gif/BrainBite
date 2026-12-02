// Inside a native store shell (Capacitor/Tauri) every asset is bundled with the app, so a
// service worker can only serve stale copies after an app update. Skip it there and
// remove any worker an earlier build registered. The web/PWA build registers as before.
(function () {
  if (!('serviceWorker' in navigator)) return;
  const reportFailure = (error, phase) => {
    const failure = {
      name: String(error?.name || 'Error'),
      message: String(error?.message || error || 'Unknown service worker failure'),
      phase,
      at: Date.now(),
    };
    window.BrainBiteServiceWorker = 'registration-failed';
    window.BrainBiteServiceWorkerFailure = failure;
    const status = document.getElementById('updateStatus');
    if (status) status.textContent = `Offline install failed: ${failure.message}`;
    if (typeof window.recordDiagnostic === 'function') {
      window.recordDiagnostic('service-worker', failure.message, phase);
    }
    window.dispatchEvent(new CustomEvent('brainbite:service-worker-failure', { detail: failure }));
  };
  const observeInstall = registration => {
    const observed = new WeakSet();
    const observe = worker => {
      if (!worker || observed.has(worker)) return;
      observed.add(worker);
      const onStateChange = () => {
        if (worker.state === 'installed') {
          worker.removeEventListener('statechange', onStateChange);
        } else if (worker.state === 'redundant') {
          worker.removeEventListener('statechange', onStateChange);
          reportFailure(new Error('Required offline files could not be installed.'), 'install');
        }
      };
      worker.addEventListener('statechange', onStateChange);
      onStateChange();
    };
    registration.addEventListener('updatefound', () => observe(registration.installing));
    observe(registration.installing);
  };
  const native = window.BrainBitePlatform && window.BrainBitePlatform.isNativeShell();
  if (native) {
    window.BrainBiteServiceWorker = 'skipped-native';
    navigator.serviceWorker.getRegistrations?.().then(list => list.forEach(registration => registration.unregister())).catch(() => {});
    return;
  }
  window.BrainBiteServiceWorker = 'registered';
  window.BrainBiteServiceWorkerRegistration = navigator.serviceWorker.register('./service-worker.js')
    .then(registration => {
      observeInstall(registration);
      return registration;
    })
    .catch(error => {
      reportFailure(error, 'registration');
      return null;
    });
})();
