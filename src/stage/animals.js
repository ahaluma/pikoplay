// The animals on the meadow (docs/station-plans.md, the meadow): sheep, cows and blackbirds as SVG text, origin in
// the middle, seen from the side with the head on the left. This file does not touch the DOM.
//
//   animalPicture(kind, { flying, right, straw })   kind: 'sheep' | 'cows' | 'blackbirds' (the meadow's kinds) or
//                                            'sheep' | 'cow' | 'blackbird'; flying: a blackbird with open wings;
//                                            right: the head points right (it walks or flies that way);
//                                            straw: a bit of straw on its back (a leaf for a blackbird)
//   ANIMAL_SIZE[kind]                        [half width, half height] for tapping and pointing

const SHADOW = (rx) => `<ellipse cx="0" cy="24" rx="${rx}" ry="5" fill="#0002"/>`;

// A sheep: a woolly cloud on four dark legs, a dark face with ears.
const sheep = () => `${SHADOW(34)}
  <g fill="#3b3330"><rect x="-20" y="8" width="6" height="16" rx="3"/><rect x="-8" y="10" width="6" height="14" rx="3"/><rect x="8" y="10" width="6" height="14" rx="3"/><rect x="18" y="8" width="6" height="16" rx="3"/></g>
  <g fill="#fbf8f1" stroke="#ddd5c6" stroke-width="2"><circle cx="-14" cy="-2" r="13"/><circle cx="0" cy="-8" r="14"/><circle cx="14" cy="-4" r="13"/><circle cx="22" cy="4" r="10"/><circle cx="4" cy="6" r="14"/><circle cx="-12" cy="8" r="11"/></g>
  <ellipse cx="-30" cy="-6" rx="10" ry="12" fill="#3b3330"/><ellipse cx="-38" cy="-12" rx="6" ry="3" fill="#3b3330" transform="rotate(-25 -38 -12)"/>
  <circle cx="-33" cy="-9" r="2.2" fill="#fff"/><circle cx="-33" cy="-9" r="1.1" fill="#2b1a10"/>
  <g fill="#fbf8f1"><circle cx="-28" cy="-17" r="5"/><circle cx="-23" cy="-15" r="4"/></g>`;

// A cow: white with brown patches, a pink nose, small horns and a tail.
const cow = () => `${SHADOW(46)}
  <g fill="#f4efe6" stroke="#cfc6b6" stroke-width="2"><rect x="-30" y="10" width="8" height="18" rx="3"/><rect x="-14" y="12" width="8" height="16" rx="3"/><rect x="14" y="12" width="8" height="16" rx="3"/><rect x="28" y="10" width="8" height="18" rx="3"/></g>
  <path d="M40 -10 Q52 0 48 14" fill="none" stroke="#cfc6b6" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="15" r="3.5" fill="#7a4a2a"/>
  <rect x="-34" y="-20" width="76" height="38" rx="16" fill="#fffdf8" stroke="#cfc6b6" stroke-width="2"/>
  <g fill="#8a5a36"><path d="M-6 -20 Q8 -22 12 -10 Q6 0 -6 -6Z"/><ellipse cx="26" cy="4" rx="10" ry="8"/><ellipse cx="-20" cy="8" rx="7" ry="6"/></g>
  <path d="M-34 -22 Q-50 -26 -54 -10 Q-56 6 -46 10 Q-36 12 -32 0Z" fill="#fffdf8" stroke="#cfc6b6" stroke-width="2"/>
  <ellipse cx="-50" cy="4" rx="10" ry="8" fill="#f2b6b0"/><circle cx="-53" cy="3" r="1.6" fill="#8a4a44"/><circle cx="-47" cy="3" r="1.6" fill="#8a4a44"/>
  <circle cx="-44" cy="-12" r="2.4" fill="#2b1a10"/>
  <path d="M-40 -24 q-2 -8 4 -10 M-48 -24 q-4 -6 -10 -6" fill="none" stroke="#e8d9a8" stroke-width="3.5" stroke-linecap="round"/>
  <ellipse cx="-34" cy="-20" rx="6" ry="3" fill="#8a5a36" transform="rotate(20 -34 -20)"/>`;

// A blackbird: all black with a soft sheen, a yellow-orange beak and a yellow ring round the eye, a medium tail.
const blackbird = (flying) => (flying
  ? `<path d="M10 0 L28 -5 L30 3 Z" fill="#15181c"/>
    <path d="M-4 -4 Q-14 -30 -30 -34 Q-16 -14 -10 0Z" fill="#1d2228"/>
    <ellipse cx="0" cy="0" rx="16" ry="8" fill="#1d2228"/><ellipse cx="2" cy="2" rx="9" ry="4" fill="#2a3038"/>
    <path d="M2 -4 Q12 -28 24 -30 Q16 -12 10 0Z" fill="#262b32"/>
    <circle cx="-16" cy="-3" r="7" fill="#1d2228"/><path d="M-22 -4 L-31 -1 L-22 1Z" fill="#f2a516"/>
    <circle cx="-18" cy="-5" r="2.2" fill="#f2c230"/><circle cx="-18" cy="-5" r="1.1" fill="#000"/>`
  : `${SHADOW(16).replace('cy="24"', 'cy="16"')}
    <path d="M10 0 L28 -8 L30 0 L14 6Z" fill="#15181c"/>
    <path d="M-4 10 V16 M2 10 V16" stroke="#3a2a1a" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="0" cy="0" rx="15" ry="11" fill="#1d2228"/><ellipse cx="-2" cy="4" rx="9" ry="6" fill="#2a3038"/>
    <path d="M2 -6 Q12 -6 14 2 Q8 6 2 2Z" fill="#262b32"/>
    <circle cx="-12" cy="-10" r="7" fill="#1d2228"/><path d="M-18 -11 L-27 -8 L-18 -6Z" fill="#f2a516"/>
    <circle cx="-14" cy="-12" r="2.2" fill="#f2c230"/><circle cx="-14" cy="-12" r="1.1" fill="#000"/>`);

const KIND = { sheep: 'sheep', cows: 'cow', cow: 'cow', blackbirds: 'blackbird', blackbird: 'blackbird' };
const DRAW = { sheep, cow, blackbird: () => blackbird(false) };

// A bit of straw on the back (a leaf for a blackbird): the ones that just came out of the shed (or the bush).
const STRAW = {
  sheep: '<path d="M-16 -20 L10 -28 M-8 -16 L18 -26 M-12 -26 L4 -12 M0 -28 L14 -16" stroke="#e2b93b" stroke-width="4" stroke-linecap="round"/>',
  cow: '<path d="M-10 -20 L18 -28 M-2 -16 L26 -26 M-4 -28 L10 -14 M8 -30 L22 -18" stroke="#e2b93b" stroke-width="4.5" stroke-linecap="round"/>',
  blackbird: '<path d="M-8 -9 Q4 -24 14 -10 Q4 -3 -8 -9Z M-8 -9 L14 -10" fill="#6fae3c" stroke="#3f7a22" stroke-width="1.4"/>',
};

export function animalPicture(kind, { flying = false, right = false, straw = false } = {}) {
  const k = KIND[kind];
  if (!k) throw new Error(`Unknown animal ${kind}`);
  const body = (k === 'blackbird' && flying ? blackbird(true) : DRAW[k]()) + (straw ? STRAW[k] : '');
  return right ? `<g transform="scale(-1 1)">${body}</g>` : body;
}

export const ANIMAL_SIZE = { sheep: [38, 28], cows: [52, 34], blackbirds: [22, 18], cow: [52, 34], blackbird: [22, 18] };
