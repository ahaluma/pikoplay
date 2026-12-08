// Installing PikoPlay on the home screen (install.html, and the button on the landing page). Where the browser
// offers its own install prompt (Chrome, Edge, Samsung Internet), the button uses it. Elsewhere the page shows
// the steps for that browser. Already installed: the page says so.
import { isStandalone } from './screen.js';

// Which steps to show, from the user agent. Pure.
export function platformOf(ua = '', touchPoints = 0) {
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && touchPoints > 1)) return 'ios';
  if (/Android/.test(ua)) return 'android';
  return 'desktop';
}

let prompt = null;

export function wireInstall() {
  const buttons = [...document.querySelectorAll('[data-install]')];
  const platform = platformOf(navigator.userAgent, navigator.maxTouchPoints);
  document.documentElement.dataset.platform = platform;
  if (isStandalone()) document.documentElement.dataset.installed = 'yes';
  const show = () => buttons.forEach((b) => { b.hidden = !prompt; });
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); prompt = e; show(); });
  addEventListener('appinstalled', () => { prompt = null; document.documentElement.dataset.installed = 'yes'; show(); });
  for (const b of buttons) {
    b.addEventListener('click', async () => {
      if (!prompt) return;
      prompt.prompt();
      await prompt.userChoice.catch(() => null);
      prompt = null;
      show();
    });
  }
  show();
}
