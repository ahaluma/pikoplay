// Registers the service worker (sw.js), so the game works offline once it has been opened.
export function registerOffline() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
