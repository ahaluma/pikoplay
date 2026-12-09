// The game always plays full screen and in landscape (docs/frame.md#full-screen-and-landscape).
//
// 1. On the child's first tap the frame asks for full screen and locks the orientation to landscape. Browsers
//    only allow both after a tap, and only some allow the lock (Android Chrome, installed apps). Where the
//    lock is refused (iPhone, iPad, desktop), nothing breaks.
// 2. If the device is still held upright, the game turns itself by 90 degrees (css/stage.css, #app in
//    portrait), so it is always landscape. There is no second layout.
// 3. The screen stays on while the game runs: a child often listens for a long time without tapping.

export const isStandalone = () => globalThis.matchMedia?.('(display-mode: fullscreen), (display-mode: standalone)').matches
  || globalThis.navigator?.standalone === true;

export async function enterFullscreen(el = document.documentElement) {
  try {
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      const ask = el.requestFullscreen ?? el.webkitRequestFullscreen;
      await ask?.call(el, { navigationUI: 'hide' });
    }
  } catch {
    // refused (iPhone, or not after a tap): the game still fills the window
  }
  try {
    await screen.orientation?.lock?.('landscape');
  } catch {
    // no lock on this device: the page turns itself when held upright
  }
}

// The website pages (landing page, parents' area, install page) follow the device: upright when it is held
// upright. In case a landscape lock from the game is still in place, they drop it when they open.
export function followDevice() {
  try { globalThis.screen?.orientation?.unlock?.(); } catch { /* nothing locked */ }
}

export async function leaveFullscreen() {
  try { screen.orientation?.unlock?.(); } catch { /* nothing locked */ }
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (document.webkitFullscreenElement) document.webkitExitFullscreen?.();
  } catch { /* already out */ }
}

// The screen stays on while the game wants it. The lock is dropped by the browser when the page is hidden;
// it is taken again when the page comes back.
export class KeepAwake {
  constructor(nav = globalThis.navigator, doc = globalThis.document) {
    Object.assign(this, { nav, doc, wanted: false, lock: null });
    doc?.addEventListener?.('visibilitychange', () => { if (this.wanted && doc.visibilityState === 'visible') this.take(); });
  }

  on() { this.wanted = true; return this.take(); }

  async off() {
    this.wanted = false;
    const l = this.lock;
    this.lock = null;
    await l?.release?.().catch(() => {});
  }

  async take() {
    if (!this.nav?.wakeLock?.request || (this.lock && !this.lock.released)) return;
    if (this.doc && this.doc.visibilityState !== 'visible') return;
    try {
      const l = await this.nav.wakeLock.request('screen');
      if (!this.wanted) { await l.release().catch(() => {}); return; }
      this.lock = l;
    } catch {
      // refused (battery saver): the screen dims as usual
    }
  }
}
