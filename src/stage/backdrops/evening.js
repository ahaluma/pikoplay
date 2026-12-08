// The end of the day, after the goodbye (docs/frame.md#play-time): three quiet pictures. First Piko at home in
// the treehouse, playing on the floor with a big gym ball; then the child's character at home, doing the same;
// then the starry sky over the treehouse and the child's house. This file does not touch the DOM: it only
// returns SVG as text.
//
// Each picture is 1200 x 675 and is meant to fill the screen (preserveAspectRatio "xMidYMid slice"), so the
// edges may be cut and nothing important stands near them.
import { DRAWING, SCALE, HALF_WIDTH } from '../figures.js';
import { CHARACTERS } from '../../../content/characters.js';

export const W = 1200, H = 675;
const FLOOR = 560; // where the character stands
// How tall a character of drawing height 200 (Piko) stands in a room.
const ROOM_SCALE = 1.35;

// A small random generator that gives the same numbers for the same seed.
function random(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// The dusk outside a window: from deep blue to a warm glow above the hills, a thin moon and the first stars.
const dusk = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26346e"/><stop offset=".6" stop-color="#7a6aa6"/><stop offset="1" stop-color="#f6b37a"/></linearGradient>`;

// The big gym ball, rolling away from the character and back. r: the radius; colour and stripe give each home
// its own ball. The ball touches the character's side at the start of each roll.
function ball(x, r, colour, stripe, distance) {
  const spin = Math.round((distance / r) * (180 / Math.PI));
  return `<g transform="translate(${x} ${FLOOR})"><g class="ball-roll" style="--roll:${distance}px"><ellipse cx="0" cy="0" rx="${r * 0.9}" ry="${r * 0.16}" fill="#3b241640"/></g>
    <g class="ball-roll" style="--roll:${distance}px"><g transform="translate(0 ${-r})"><g class="ball-spin" style="--spin:${spin}deg">
      <circle r="${r}" fill="${colour}"/>
      <path d="M${-r} 0 A${r} ${r * 0.34} 0 0 0 ${r} 0 A${r} ${r * 0.18} 0 0 1 ${-r} 0Z" fill="${stripe}"/>
      <circle r="${r * 0.13}" cx="${r * 0.05}" cy="${-r * 0.62}" fill="${stripe}"/>
      <circle r="${r}" fill="url(#ball-shade)"/></g>
      <ellipse cx="${-r * 0.36}" cy="${-r * 0.42}" rx="${r * 0.24}" ry="${r * 0.14}" transform="rotate(-35 ${-r * 0.36} ${-r * 0.42})" fill="#fff" opacity=".55"/></g></g></g>`;
}

// A character on the floor at x, with a little hop each time the ball comes back.
function player(who, x) {
  const k = SCALE[who] * ROOM_SCALE;
  return `<g transform="translate(${x} ${FLOOR})"><ellipse cx="0" cy="0" rx="${70 * k}" ry="${12 * k}" fill="#3b241633"/>
    <g class="ball-play"><g transform="scale(${k})">${DRAWING[who]()}</g></g></g>`;
}

// The ball's size for a character: big, a good third of how tall the character stands, never tiny.
const ballRadius = (who) => Math.round(Math.min(110, Math.max(70, CHARACTERS[who].height * ROOM_SCALE * 0.38)));

function playing(who, ballColour, stripe) {
  const x = 470, r = ballRadius(who), start = x + HALF_WIDTH[who] * SCALE[who] * ROOM_SCALE + r + 4;
  return player(who, x) + ball(start, r, ballColour, stripe, 170);
}

const DEFS = `<radialGradient id="ball-shade" cx=".35" cy=".3" r=".8"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>
  <radialGradient id="lamp-glow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>`;

// Piko's room in the treehouse: round wooden walls, a round window, a lantern, a shelf and a nest to sleep in.
export function pikoRoom() {
  let grain = '';
  const r = random(7);
  for (let i = 0; i < 14; i += 1) {
    const x = 40 + i * 85 + r() * 30;
    grain += `<path d="M${x.toFixed(0)} 0 Q${(x + 30 - r() * 60).toFixed(0)} 250 ${(x + 10).toFixed(0)} 500" fill="none" stroke="#8a5530" stroke-width="${(2 + r() * 3).toFixed(1)}" opacity=".35"/>`;
  }
  const window = `<g transform="translate(270 220)"><circle r="112" fill="#6e4429"/><circle r="96" fill="url(#dusk-p)"/>
    <path d="M-96 60 Q-40 20 10 50 T96 40 V96 H-96Z" fill="#3a4a6e" clip-path="url(#round-window)"/>
    <g fill="#fff6c8"><circle cx="-40" cy="-50" r="3"/><circle cx="30" cy="-62" r="2.4"/><circle cx="60" cy="-20" r="2"/></g>
    <path d="M38 -46 a26 26 0 1 0 22 40 a20 20 0 1 1 -22 -40z" fill="#fff1b8"/>
    <path d="M-96 0 H96 M0 -96 V96" stroke="#6e4429" stroke-width="10"/></g>`;
  const shelf = `<g transform="translate(820 250)"><rect x="0" y="0" width="230" height="14" rx="5" fill="#6e4429"/>
    <rect x="16" y="-64" width="22" height="64" rx="3" fill="#3f8a6a"/><rect x="40" y="-56" width="18" height="56" rx="3" fill="#e9782f"/><rect x="60" y="-70" width="24" height="70" rx="3" fill="#4a7bd1"/>
    <rect x="86" y="-50" width="16" height="50" rx="3" transform="rotate(14 94 0)" fill="#c58be0"/>
    <path d="M150 0 h44 v-34 q0 -18 -22 -18 q-22 0 -22 18z" fill="#e6f2ff" opacity=".8"/><g fill="#a86b3c"><ellipse cx="164" cy="-14" rx="8" ry="10"/><ellipse cx="180" cy="-20" rx="8" ry="10"/></g>
    <path d="M144 -52 h56" stroke="#8a5a3c" stroke-width="6" stroke-linecap="round"/></g>`;
  const lantern = `<circle cx="640" cy="170" r="190" fill="url(#lamp-glow)"/><path d="M640 0 V110" stroke="#5a3a22" stroke-width="4"/>
    <g transform="translate(640 110)"><path d="M-20 0 h40 l8 14 h-56z" fill="#5a3a22"/><rect x="-22" y="14" width="44" height="54" rx="10" fill="#ffe08a" stroke="#5a3a22" stroke-width="5"/>
    <circle cy="40" r="10" fill="#fff6d0"/><path d="M-26 68 h52" stroke="#5a3a22" stroke-width="6" stroke-linecap="round"/></g>`;
  const nest = `<g transform="translate(1010 ${FLOOR})"><path d="M-120 -40 Q-120 8 0 8 Q120 8 120 -40Z" fill="#8a5a3c"/>
    <path d="M-110 -40 Q-60 -66 0 -50 Q60 -70 110 -40 Q60 -28 0 -38 Q-60 -26 -110 -40Z" fill="#7cc4e8"/>
    <g fill="none" stroke="#6e4429" stroke-width="4" stroke-linecap="round"><path d="M-112 -30 q40 14 80 4"/><path d="M-20 -22 q40 10 90 -6"/><path d="M-100 -12 q60 18 120 6"/><path d="M30 -6 q40 4 76 -18"/></g></g>`;
  const floor = `<rect x="-200" y="500" width="1600" height="300" fill="#b5793f"/>
    <g stroke="#9a6233" stroke-width="3">${[530, 575, 630].map((y) => `<path d="M-200 ${y} H1400"/>`).join('')}</g>
    <ellipse cx="560" cy="598" rx="330" ry="62" fill="#e9c46a"/><ellipse cx="560" cy="598" rx="290" ry="48" fill="none" stroke="#d4a24a" stroke-width="8"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>${DEFS}${dusk('dusk-p')}<clipPath id="round-window"><circle r="96"/></clipPath>
    <radialGradient id="tree-wall" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#d79a62"/><stop offset="1" stop-color="#8f5a31"/></radialGradient></defs>
    <rect x="-200" y="-100" width="1600" height="700" fill="url(#tree-wall)"/>${grain}
    <path d="M-200 -100 H1400 V40 Q600 -40 -200 40Z" fill="#7a4a2a"/>
    ${window}${shelf}${lantern}${floor}${nest}
    ${playing('piko', '#e8504a', '#ffd23f')}</svg>`;
}

// The child's room: wallpaper with little dots, a window with curtains, a picture, a bed and a bedside lamp.
export function playerRoom(who) {
  let dots = '';
  for (let y = 30; y < 480; y += 60) for (let x = (y / 60) % 2 ? 0 : 30; x < 1260; x += 60) dots += `<circle cx="${x}" cy="${y}" r="5"/>`;
  const window = `<g transform="translate(150 110)"><rect x="-14" y="-14" width="268" height="248" rx="12" fill="#fff"/>
    <rect width="240" height="220" fill="url(#dusk-c)"/>
    <path d="M0 170 Q70 130 130 160 T240 150 V220 H0Z" fill="#3a5a6e"/>
    <g fill="#fff6c8"><circle cx="40" cy="40" r="3"/><circle cx="160" cy="30" r="2.4"/><circle cx="200" cy="80" r="2"/><circle cx="90" cy="70" r="2"/></g>
    <path d="M0 110 H240 M120 0 V220" stroke="#fff" stroke-width="10"/>
    <path d="M-30 -30 H90 Q60 100 20 236 H-30Z" fill="#ff8fb3"/><path d="M270 -30 H150 Q180 100 220 236 H270Z" fill="#ff8fb3"/>
    <rect x="-40" y="-40" width="320" height="16" rx="8" fill="#c96a2e"/></g>`;
  const picture = `<g transform="translate(560 120)"><rect width="150" height="120" rx="8" fill="#fff" stroke="#c96a2e" stroke-width="10"/>
    <path d="M10 110 Q60 60 100 90 T140 80 V110Z" fill="#78c460"/><circle cx="105" cy="40" r="18" fill="#ffd23f"/></g>`;
  const bed = `<g transform="translate(900 ${FLOOR})"><rect x="0" y="-150" width="22" height="160" rx="8" fill="#4a7bd1"/><rect x="300" y="-110" width="22" height="120" rx="8" fill="#4a7bd1"/>
    <rect x="10" y="-80" width="306" height="60" rx="14" fill="#fff"/><ellipse cx="80" cy="-92" rx="56" ry="22" fill="#fff" stroke="#e7d6b8" stroke-width="4"/>
    <path d="M110 -96 Q220 -110 316 -90 V-20 H96Z" fill="#ffd23f"/><g fill="#ff8fb3">${[0, 1, 2, 3].map((i) => `<circle cx="${150 + i * 44}" cy="${-70 + (i % 2) * 22}" r="8"/>`).join('')}</g></g>`;
  const lamp = `<circle cx="820" cy="380" r="170" fill="url(#lamp-glow)"/><g transform="translate(820 ${FLOOR})"><rect x="-40" y="-100" width="80" height="100" rx="8" fill="#c96a2e"/>
    <path d="M-4 -100 V-150 M4 -100 V-150" stroke="#5a3a22" stroke-width="4"/><path d="M-34 -150 h68 l-14 -46 h-40z" fill="#ffe08a" stroke="#e7a93a" stroke-width="4"/></g>`;
  const floor = `<rect x="-200" y="470" width="1600" height="16" fill="#fff"/><rect x="-200" y="486" width="1600" height="300" fill="#d9a066"/>
    <g stroke="#c48a52" stroke-width="3">${[520, 565, 620].map((y) => `<path d="M-200 ${y} H1400"/>`).join('')}</g>
    <rect x="250" y="560" width="520" height="80" rx="40" fill="#8fd0a8"/><rect x="270" y="574" width="480" height="52" rx="26" fill="none" stroke="#fffaf0" stroke-width="6" stroke-dasharray="20 14"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>${DEFS}${dusk('dusk-c')}</defs>
    <rect x="-200" y="-100" width="1600" height="600" fill="#ffe9c9"/><g fill="#f6d3a0">${dots}</g>
    ${window}${picture}${floor}${lamp}${bed}
    ${playing(who, '#3fa7d6', '#fffaf0')}</svg>`;
}

// A star with five rounded points.
const star = (x, y, r) => {
  let d = '';
  for (let i = 0; i < 10; i += 1) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, l = i % 2 ? r * 0.48 : r;
    d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * l).toFixed(1)} ${(y + Math.sin(a) * l).toFixed(1)}`;
  }
  return `<path d="${d}Z" stroke-linejoin="round" stroke-width="${(r * 0.3).toFixed(1)}"/>`;
};

// The starry sky over the hills: many small stars that twinkle, a few big ones, the moon, a shooting star, and
// below, the treehouse and the child's house with their windows still warm.
export function starrySky() {
  const r = random(11);
  let small = '';
  for (let i = 0; i < 150; i += 1) {
    const x = r() * 1400 - 100, y = r() * 470 - 40, s = 0.8 + r() * 2.2;
    small += `<circle class="twinkle" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${s.toFixed(1)}" style="animation-delay:-${(r() * 4).toFixed(2)}s;animation-duration:${(2.5 + r() * 3).toFixed(1)}s"/>`;
  }
  const big = [[180, 90, 14], [420, 60, 10], [560, 170, 12], [760, 70, 16], [300, 230, 9], [1080, 280, 11], [880, 210, 8], [80, 300, 9]]
    .map(([x, y, s], i) => `<g class="twinkle big" style="animation-delay:-${i * 0.7}s">${star(x, y, s)}</g>`).join('');
  const fireflies = [[300, 560], [420, 610], [820, 590], [980, 620], [640, 640]]
    .map(([x, y], i) => `<circle class="firefly" cx="${x}" cy="${y}" r="4" style="animation-delay:-${i * 1.3}s"/>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1640"/><stop offset=".55" stop-color="#1d2f6b"/><stop offset=".8" stop-color="#3b4f8f"/></linearGradient>
    <radialGradient id="moon-glow"><stop offset=".3" stop-color="#fff4c9" stop-opacity=".45"/><stop offset="1" stop-color="#fff4c9" stop-opacity="0"/></radialGradient>
    <radialGradient id="warm-window"><stop offset="0" stop-color="#ffd98a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
    <radialGradient id="milky"><stop offset="0" stop-color="#a9bbff" stop-opacity=".16"/><stop offset="1" stop-color="#a9bbff" stop-opacity="0"/></radialGradient>
    <linearGradient id="shooting" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>
    <rect x="-200" y="-100" width="1600" height="900" fill="url(#night)"/>
    <ellipse cx="600" cy="220" rx="820" ry="120" transform="rotate(-14 600 220)" fill="url(#milky)"/>
    <g fill="#fffaf0">${small}</g><g fill="#fff3b0" stroke="#fff3b0">${big}</g>
    <circle cx="980" cy="130" r="130" fill="url(#moon-glow)"/><path d="M990 70 a62 62 0 1 0 44 104 a50 50 0 1 1 -44 -104z" fill="#fff4c9"/>
    <g class="shooting"><path d="M0 0 H120" stroke="url(#shooting)" stroke-width="4" stroke-linecap="round" transform="translate(240 120) rotate(18)"/></g>
    <path d="M-200 520 Q100 430 360 480 T820 450 T1400 480 V800 H-200Z" fill="#1f3550"/>
    <path d="M-200 570 Q200 520 520 560 T1000 540 T1400 560 V800 H-200Z" fill="#183326"/>
    <g transform="translate(200 560)"><path d="M-14 0 Q-10 -120 -16 -200 H16 Q10 -120 14 0Z" fill="#11241b"/>
      <g fill="#13291f"><circle cx="0" cy="-250" r="90"/><circle cx="-80" cy="-210" r="62"/><circle cx="80" cy="-210" r="62"/><circle cx="0" cy="-320" r="60"/></g>
      <circle cx="12" cy="-218" r="56" fill="url(#warm-window)"/><path d="M-26 -200 h76 v-30 l-38 -26 l-38 26z" fill="#2a1a10"/><rect x="2" y="-226" width="20" height="18" rx="3" fill="#ffcf6b"/></g>
    <g transform="translate(940 560)"><circle cx="0" cy="-38" r="60" fill="url(#warm-window)"/><path d="M-60 0 V-60 L0 -104 L60 -60 V0Z" fill="#14223a"/><rect x="28" y="-100" width="14" height="24" fill="#14223a"/>
      <rect x="-14" y="-50" width="28" height="24" rx="3" fill="#ffcf6b"/></g>
    <g fill="#ffe27a">${fireflies}</g></svg>`;
}
