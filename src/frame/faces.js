// The characters as small pictures for the frame: the child's card, the character picker, the landing page.
// The one place where the frame reads the stage's drawings.
import { CHARACTERS, PICKABLE } from '../../content/characters.js';
import { DRAWING, HEAD_Y } from '../stage/figures.js';
import { language } from '../core/languages.js';
import DE from '../../content/lang/de/names.js';

export { PICKABLE };

// How the website writes a character's name, in the language of the page: 'Bear', 'Bär'.
const NAMES = { de: (c) => DE[c]?.name };
export const nameOf = (c, code = language()) => {
  const own = NAMES[code]?.(c);
  if (own) return own;
  const n = CHARACTERS[c]?.name ?? c;
  return n.replace(/^the /, '').replace(/^./, (x) => x.toUpperCase());
};

// The head in a round frame, as an <svg>. Its own clip path id, so several on a page do not clash.
let n = 0;
export function face(c, { label = nameOf(c) } = {}) {
  const id = `face${(n += 1)}`;
  const y = HEAD_Y[c] ?? 100;
  return `<svg class="face" viewBox="-30 -30 60 60" role="img" aria-label="${label}"><defs><clipPath id="${id}"><circle r="27"/></clipPath></defs>
    <g clip-path="url(#${id})"><circle r="27" fill="#f3ece0"/><g transform="scale(${c === 'piko' ? 0.3 : 0.36}) translate(0 ${y})">${DRAWING[c]?.() ?? ''}</g></g>
    <circle r="27" fill="none" stroke="#e7d6b8" stroke-width="3"/></svg>`;
}

// The whole character standing, as an <svg>.
export function figure(c, { label = nameOf(c) } = {}) {
  return `<svg class="figure-pic" viewBox="-130 -265 260 275" role="img" aria-label="${label}">${DRAWING[c]?.() ?? ''}</svg>`;
}
