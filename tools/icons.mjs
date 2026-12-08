// Draws the app icons from Piko's drawing (src/stage/figures.js): icons/piko.svg, and the PNGs for home
// screens with a headless browser. Run after Piko's drawing changes:
//   node tools/icons.mjs            the SVG only
//   node tools/icons.mjs --png      also the PNGs (needs Playwright and Chrome on the machine)
import { writeFileSync } from 'node:fs';
import { DRAWING } from '../src/stage/figures.js';

// Square, with room around Piko so a round or rounded mask (maskable icons) cuts nothing off.
export const iconSvg = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<style>.lid{display:none}</style><rect width="512" height="512" fill="#9fd8ff"/><circle cx="256" cy="560" r="260" fill="#78c460"/>
<g transform="translate(256 430) scale(1.25)">${DRAWING.piko()}</g></svg>`;

writeFileSync('icons/piko.svg', iconSvg());
if (process.argv.includes('--png')) {
  const { chromium } = await import('playwright');
  const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
  const page = await browser.newPage();
  for (const size of [180, 192, 512]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<style>html,body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${iconSvg()}`);
    await page.screenshot({ path: `icons/piko-${size}.png`, omitBackground: false });
  }
  await browser.close();
}
