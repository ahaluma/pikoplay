// The files the service worker keeps for offline play (offline-files.json): every page, script, style, font
// and icon the site needs. Run after adding or removing such a file; a test fails while the list is stale.
//   node tools/offline-files.mjs
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIRS = ['content', 'src', 'css', 'fonts', 'icons'];
const ROOT_FILES = /\.(html|webmanifest)$/;
const KEEP = /\.(js|css|woff2|svg|png|html|webmanifest)$/;

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : KEEP.test(n) ? [p] : [];
  });
}

export function offlineFiles(root = '.') {
  const top = readdirSync(root).filter((n) => ROOT_FILES.test(n));
  const deep = DIRS.flatMap((d) => walk(join(root, d)).map((p) => p.slice(root === '.' ? 0 : root.length + 1)));
  return ['./', ...[...top, ...deep].map((p) => p.split('\\').join('/')).sort()];
}

if (import.meta.url === `file://${process.argv[1]}`) {
  writeFileSync('offline-files.json', `${JSON.stringify(offlineFiles(), null, 1)}\n`);
  console.log('offline-files.json written');
}
