// Version label, service worker registration and update prompt
(function () {
  const label = document.getElementById('app-version');
  const banner = document.getElementById('update-banner');
  label.textContent = 'v' + self.APP_VERSION;

  let registration = null;
  let reloadRequested = false;

  function showBanner() {
    banner.classList.remove('hidden');
    banner.classList.add('flex');
  }

  window.dismissUpdate = function () {
    banner.classList.add('hidden');
    banner.classList.remove('flex');
  };

  window.applyUpdate = function () {
    if (registration && registration.waiting) {
      reloadRequested = true;
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
    } else {
      location.reload();
    }
  };

  window.checkForUpdate = async function () {
    const current = 'v' + self.APP_VERSION;
    if (!registration) return showToast('目前版本 ' + current);
    if (registration.waiting) return showBanner();
    try {
      await registration.update();
      if (registration.waiting) showBanner();
      else if (registration.installing) showToast('正在下載新版本...');
      else showToast('已是最新版本 ' + current);
    } catch (e) {
      showToast('未能檢查更新 · ' + current, 'warn');
    }
  };

  if (!('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloadRequested) location.reload();
  });

  window.addEventListener('load', async () => {
    try {
      registration = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
    } catch (e) {
      console.warn('Service worker registration failed:', e);
      return;
    }
    const watch = (worker) => {
      if (!worker) return;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) showBanner();
      });
    };
    if (registration.waiting && navigator.serviceWorker.controller) showBanner();
    watch(registration.installing);
    registration.addEventListener('updatefound', () => watch(registration.installing));

    // Check again whenever the app returns to the foreground
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') registration.update().catch(() => {});
    });
  });
})();
