// The characters: Piko the owl, the Smiley and twelve animals (docs/concept.md). Each drawing has the parts
// breathe, head, lid and mouth; Piko also has wings. The origin is the ground under the character.
// This file does not touch the DOM: it only returns SVG as text. Drawings taken over from the first game,
// with kangaroo, penguin and unicorn new.
export const FIG = {
  piko: () => `<g class="breathe"><ellipse cx="0" cy="-118" rx="92" ry="116" fill="#8a5a3c"/>
    <g class="wing l"><path d="M-84 -170 Q-128 -110 -92 -40 Q-70 -90 -60 -150Z" fill="#6e4429"/></g>
    <g class="wing r"><path d="M84 -170 Q128 -110 92 -40 Q70 -90 60 -150Z" fill="#6e4429"/></g>
    <ellipse cx="0" cy="-92" rx="58" ry="74" fill="#f3dfc1"/>
    <g fill="none" stroke="#c9a27a" stroke-width="4" stroke-linecap="round"><path d="M-24 -110 q8 8 16 0"/><path d="M8 -110 q8 8 16 0"/><path d="M-16 -82 q8 8 16 0"/><path d="M-30 -56 q8 8 16 0"/><path d="M14 -56 q8 8 16 0"/></g>
    <g class="head"><path d="M-70 -206 L-58 -250 L-34 -214Z M70 -206 L58 -250 L34 -214Z" fill="#6e4429"/>
    <circle cx="-38" cy="-168" r="36" fill="#fff"/><circle cx="38" cy="-168" r="36" fill="#fff"/>
    <circle cx="-34" cy="-166" r="22" fill="#f2a33a"/><circle cx="34" cy="-166" r="22" fill="#f2a33a"/>
    <circle cx="-32" cy="-166" r="13" fill="#2b1a10"/><circle cx="32" cy="-166" r="13" fill="#2b1a10"/>
    <circle cx="-27" cy="-172" r="5" fill="#fff"/><circle cx="37" cy="-172" r="5" fill="#fff"/>
    <rect class="lid" x="-76" y="-206" width="76" height="76" rx="36" fill="#8a5a3c"/><rect class="lid" x="0" y="-206" width="76" height="76" rx="36" fill="#8a5a3c"/>
    <path class="mouth" d="M-12 -142 L12 -142 L0 -118Z" fill="#f08a24"/></g>
    <g fill="#f08a24"><ellipse cx="-30" cy="-2" rx="20" ry="8"/><ellipse cx="30" cy="-2" rx="20" ry="8"/></g></g>`,
  hare: () => `<g class="breathe"><ellipse cx="0" cy="-54" rx="52" ry="56" fill="#d9d4cc"/><ellipse cx="0" cy="-44" rx="30" ry="38" fill="#f4f1ea"/>
    <g class="head"><ellipse cx="-18" cy="-206" rx="13" ry="46" transform="rotate(-8 -18 -206)" fill="#d9d4cc"/><ellipse cx="18" cy="-206" rx="13" ry="46" transform="rotate(8 18 -206)" fill="#d9d4cc"/>
    <ellipse cx="-18" cy="-204" rx="6" ry="32" transform="rotate(-8 -18 -204)" fill="#f4b6c2"/><ellipse cx="18" cy="-204" rx="6" ry="32" transform="rotate(8 18 -204)" fill="#f4b6c2"/>
    <circle cx="0" cy="-130" r="44" fill="#d9d4cc"/><ellipse cx="0" cy="-116" rx="22" ry="15" fill="#f4f1ea"/>
    <circle cx="-15" cy="-138" r="6" fill="#2b1a10"/><circle cx="15" cy="-138" r="6" fill="#2b1a10"/>
    <rect class="lid" x="-22" y="-145" width="14" height="14" rx="7" fill="#d9d4cc"/><rect class="lid" x="8" y="-145" width="14" height="14" rx="7" fill="#d9d4cc"/>
    <path class="mouth" d="M-6 -124 h12 l-6 7z" fill="#e98aa0"/><circle cx="-26" cy="-120" r="7" fill="#f4b6c2" opacity=".7"/><circle cx="26" cy="-120" r="7" fill="#f4b6c2" opacity=".7"/></g>
    <ellipse cx="-24" cy="-4" rx="20" ry="10" fill="#f4f1ea"/><ellipse cx="24" cy="-4" rx="20" ry="10" fill="#f4f1ea"/></g>`,
  bear: () => `<g class="breathe"><ellipse cx="0" cy="-60" rx="62" ry="62" fill="#a86b3c"/><ellipse cx="0" cy="-50" rx="36" ry="40" fill="#d9a877"/>
    <g class="head"><circle cx="-38" cy="-180" r="17" fill="#a86b3c"/><circle cx="38" cy="-180" r="17" fill="#a86b3c"/><circle cx="-38" cy="-180" r="8" fill="#d9a877"/><circle cx="38" cy="-180" r="8" fill="#d9a877"/>
    <circle cx="0" cy="-140" r="50" fill="#a86b3c"/><ellipse cx="0" cy="-124" rx="24" ry="17" fill="#e3c193"/><ellipse class="mouth" cx="0" cy="-132" rx="9" ry="6" fill="#3b2416"/>
    <circle cx="-18" cy="-152" r="6" fill="#2b1a10"/><circle cx="18" cy="-152" r="6" fill="#2b1a10"/>
    <rect class="lid" x="-25" y="-159" width="14" height="14" rx="7" fill="#a86b3c"/><rect class="lid" x="11" y="-159" width="14" height="14" rx="7" fill="#a86b3c"/></g>
    <ellipse cx="-30" cy="-4" rx="22" ry="11" fill="#8f5a31"/><ellipse cx="30" cy="-4" rx="22" ry="11" fill="#8f5a31"/></g>`,
  hedgehog: () => {
    let st = '';
    for (let i = 0; i <= 12; i++) { const a = Math.PI + (i / 12) * Math.PI, r1 = 66, r2 = 96; st += `M${(Math.cos(a - .12) * r1).toFixed(1)} ${(Math.sin(a - .12) * r1 - 60).toFixed(1)} L${(Math.cos(a) * r2).toFixed(1)} ${(Math.sin(a) * r2 - 60).toFixed(1)} L${(Math.cos(a + .12) * r1).toFixed(1)} ${(Math.sin(a + .12) * r1 - 60).toFixed(1)}Z `; }
    return `<g class="breathe"><path d="${st}" fill="#6b4a32"/><ellipse cx="0" cy="-48" rx="70" ry="50" fill="#6b4a32"/>
    <g class="head"><ellipse cx="0" cy="-62" rx="42" ry="38" fill="#ecd5b0"/><circle cx="-14" cy="-72" r="5" fill="#2b1a10"/><circle cx="14" cy="-72" r="5" fill="#2b1a10"/>
    <rect class="lid" x="-20" y="-78" width="12" height="12" rx="6" fill="#ecd5b0"/><rect class="lid" x="8" y="-78" width="12" height="12" rx="6" fill="#ecd5b0"/>
    <circle class="mouth" cx="0" cy="-56" r="6" fill="#2b1a10"/><circle cx="-24" cy="-54" r="6" fill="#f4b6c2" opacity=".7"/><circle cx="24" cy="-54" r="6" fill="#f4b6c2" opacity=".7"/></g>
    <ellipse cx="-24" cy="-4" rx="16" ry="8" fill="#ecd5b0"/><ellipse cx="24" cy="-4" rx="16" ry="8" fill="#ecd5b0"/></g>`;
  },
  fox: () => `<g class="breathe"><path d="M40 -30 Q130 -40 110 -120 Q96 -60 40 -64Z" fill="#e9782f"/><path d="M104 -104 Q120 -120 110 -126 Q98 -112 96 -100Z" fill="#fff"/>
    <ellipse cx="0" cy="-58" rx="52" ry="58" fill="#e9782f"/><ellipse cx="0" cy="-50" rx="28" ry="40" fill="#fff4ea"/>
    <g class="head"><path d="M-40 -150 L-34 -204 L-6 -168Z M40 -150 L34 -204 L6 -168Z" fill="#e9782f"/><path d="M-34 -160 L-30 -192 L-14 -170Z M34 -160 L30 -192 L14 -170Z" fill="#3b2416"/>
    <circle cx="0" cy="-132" r="42" fill="#e9782f"/><path d="M-36 -122 Q0 -84 36 -122 Q0 -112 -36 -122Z" fill="#fff4ea"/>
    <circle cx="-15" cy="-140" r="6" fill="#2b1a10"/><circle cx="15" cy="-140" r="6" fill="#2b1a10"/>
    <rect class="lid" x="-22" y="-147" width="14" height="14" rx="7" fill="#e9782f"/><rect class="lid" x="8" y="-147" width="14" height="14" rx="7" fill="#e9782f"/>
    <ellipse class="mouth" cx="0" cy="-112" rx="7" ry="5" fill="#2b1a10"/></g>
    <ellipse cx="-24" cy="-4" rx="18" ry="9" fill="#3b2416"/><ellipse cx="24" cy="-4" rx="18" ry="9" fill="#3b2416"/></g>`,
};
FIG.dino = () => `<g class="breathe">
    <path d="M40 -22 Q112 -14 122 -62 Q126 -78 114 -74 Q104 -36 44 -48Z" fill="#4aa84d"/>
    <g fill="#ff7a2f" stroke="#c9561a" stroke-width="3" stroke-linejoin="round"><path d="M-16 -196 Q-6 -226 0 -232 Q6 -226 16 -196Z"/><path d="M-44 -184 Q-42 -208 -36 -214 Q-28 -206 -22 -190Z"/><path d="M44 -184 Q42 -208 36 -214 Q28 -206 22 -190Z"/></g>
    <ellipse cx="0" cy="-58" rx="56" ry="60" fill="#5cbf5a"/><ellipse cx="0" cy="-48" rx="34" ry="42" fill="#d8f0b8"/>
    <g fill="none" stroke="#b5d894" stroke-width="4" stroke-linecap="round"><path d="M-22 -66 h44"/><path d="M-26 -46 h52"/><path d="M-22 -26 h44"/></g>
    <ellipse cx="-52" cy="-62" rx="12" ry="22" transform="rotate(18 -52 -62)" fill="#4aa84d"/><ellipse cx="52" cy="-62" rx="12" ry="22" transform="rotate(-18 52 -62)" fill="#4aa84d"/>
    <g class="head"><ellipse cx="0" cy="-146" rx="52" ry="46" fill="#5cbf5a"/>
    <ellipse cx="0" cy="-126" rx="34" ry="22" fill="#6fd06c"/>
    <circle cx="-20" cy="-156" r="11" fill="#fff"/><circle cx="20" cy="-156" r="11" fill="#fff"/>
    <circle cx="-18" cy="-155" r="6" fill="#2b1a10"/><circle cx="22" cy="-155" r="6" fill="#2b1a10"/>
    <rect class="lid" x="-32" y="-168" width="24" height="24" rx="12" fill="#5cbf5a"/><rect class="lid" x="8" y="-168" width="24" height="24" rx="12" fill="#5cbf5a"/>
    <circle cx="-8" cy="-132" r="3" fill="#2f7a33"/><circle cx="8" cy="-132" r="3" fill="#2f7a33"/>
    <path class="mouth" d="M-16 -118 Q0 -106 16 -118" fill="none" stroke="#2f7a33" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-34" cy="-132" r="7" fill="#f4b6c2" opacity=".6"/><circle cx="34" cy="-132" r="7" fill="#f4b6c2" opacity=".6"/></g>
    <ellipse cx="-26" cy="-4" rx="20" ry="10" fill="#4aa84d"/><ellipse cx="26" cy="-4" rx="20" ry="10" fill="#4aa84d"/></g>`;
const EYE = "#2b1a10", PINK = "#f4b6c2";
const lids = (x, y, g, colour) => `<rect class="lid" x="${-x - g / 2}" y="${y - g / 2}" width="${g}" height="${g}" rx="${g / 2}" fill="${colour}"/><rect class="lid" x="${x - g / 2}" y="${y - g / 2}" width="${g}" height="${g}" rx="${g / 2}" fill="${colour}"/>`;
const eyes = (x, y, r = 6) => `<circle cx="${-x}" cy="${y}" r="${r}" fill="${EYE}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${EYE}"/>`;
const cheeks = (x, y) => `<circle cx="${-x}" cy="${y}" r="7" fill="${PINK}" opacity=".7"/><circle cx="${x}" cy="${y}" r="7" fill="${PINK}" opacity=".7"/>`;
FIG.cat = () => `<g class="breathe"><path d="M36 -20 Q104 -18 100 -84 Q98 -104 86 -98 Q92 -44 38 -44Z" fill="#f08a4b"/><path d="M88 -98 q10 -8 12 6 q-6 -4 -12 2z" fill="#c96a2e"/>
    <ellipse cx="0" cy="-52" rx="46" ry="52" fill="#f08a4b"/><ellipse cx="0" cy="-44" rx="26" ry="36" fill="#fce6d2"/>
    <g fill="none" stroke="#c96a2e" stroke-width="5" stroke-linecap="round"><path d="M-42 -66 h14"/><path d="M-44 -46 h14"/><path d="M28 -66 h14"/><path d="M30 -46 h14"/></g>
    <g class="head"><path d="M-40 -140 L-36 -186 L-8 -156Z M40 -140 L36 -186 L8 -156Z" fill="#f08a4b"/><path d="M-33 -150 L-31 -172 L-18 -156Z M33 -150 L31 -172 L18 -156Z" fill="${PINK}"/>
    <circle cx="0" cy="-122" r="42" fill="#f08a4b"/><g fill="none" stroke="#c96a2e" stroke-width="5" stroke-linecap="round"><path d="M0 -162 v12"/><path d="M-12 -159 v9"/><path d="M12 -159 v9"/></g>
    <ellipse cx="0" cy="-108" rx="22" ry="15" fill="#fce6d2"/>${eyes(16, -130)}${lids(16, -130, 14, '#f08a4b')}
    <path d="M-5 -116 h10 l-5 6z" fill="#e98aa0"/><ellipse class="mouth" cx="0" cy="-103" rx="6" ry="4" fill="#3b2416"/>
    <g stroke="#fff" stroke-width="2.5" stroke-linecap="round"><path d="M-24 -108 l-22 -4"/><path d="M-24 -102 l-22 4"/><path d="M24 -108 l22 -4"/><path d="M24 -102 l22 4"/></g></g>
    <ellipse cx="-22" cy="-4" rx="17" ry="9" fill="#fce6d2"/><ellipse cx="22" cy="-4" rx="17" ry="9" fill="#fce6d2"/></g>`;
FIG.squirrel = () => `<g class="breathe"><path d="M26 -14 Q96 -4 104 -76 Q108 -138 62 -150 Q34 -150 36 -122 Q70 -124 62 -78 Q56 -46 26 -44Z" fill="#a94f22"/><path d="M48 -132 Q70 -138 80 -112" fill="none" stroke="#c9713d" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="0" cy="-46" rx="40" ry="46" fill="#c4622d"/><ellipse cx="0" cy="-40" rx="23" ry="32" fill="#f6e2c8"/>
    <ellipse cx="-34" cy="-56" rx="9" ry="17" transform="rotate(20 -34 -56)" fill="#a94f22"/><ellipse cx="34" cy="-56" rx="9" ry="17" transform="rotate(-20 34 -56)" fill="#a94f22"/>
    <g class="head"><path d="M-30 -130 L-30 -170 L-10 -140Z M30 -130 L30 -170 L10 -140Z" fill="#a94f22"/>
    <circle cx="0" cy="-108" r="36" fill="#c4622d"/><ellipse cx="0" cy="-94" rx="20" ry="14" fill="#f6e2c8"/>${eyes(14, -114)}${lids(14, -114, 14, '#c4622d')}
    <circle cx="0" cy="-101" r="4" fill="#3b2416"/><ellipse class="mouth" cx="0" cy="-90" rx="6" ry="4" fill="#3b2416"/>${cheeks(24, -96)}</g>
    <ellipse cx="-20" cy="-4" rx="16" ry="8" fill="#a94f22"/><ellipse cx="20" cy="-4" rx="16" ry="8" fill="#a94f22"/></g>`;
FIG.frog = () => `<g class="breathe"><ellipse cx="-48" cy="-22" rx="22" ry="26" fill="#5fae3a"/><ellipse cx="48" cy="-22" rx="22" ry="26" fill="#5fae3a"/>
    <ellipse cx="0" cy="-44" rx="54" ry="44" fill="#8fd14f"/><ellipse cx="0" cy="-36" rx="34" ry="30" fill="#e6f5b8"/>
    <g class="head"><ellipse cx="0" cy="-90" rx="52" ry="32" fill="#8fd14f"/><circle cx="-26" cy="-120" r="19" fill="#8fd14f"/><circle cx="26" cy="-120" r="19" fill="#8fd14f"/>
    <circle cx="-26" cy="-122" r="12" fill="#fff"/><circle cx="26" cy="-122" r="12" fill="#fff"/>${eyes(26, -122, 6)}${lids(26, -122, 26, '#8fd14f')}
    <path class="mouth" d="M-30 -84 Q0 -66 30 -84" fill="none" stroke="#3f7f25" stroke-width="5" stroke-linecap="round"/>${cheeks(38, -88)}</g>
    <path d="M-66 -2 h36 M-66 -2 l-8 -6 M-66 -2 l-8 6 M66 -2 h-36 M66 -2 l8 -6 M66 -2 l8 6" stroke="#5fae3a" stroke-width="9" stroke-linecap="round"/></g>`;
FIG.mouse = () => `<g class="breathe"><path d="M28 -10 Q78 -6 70 -44 Q66 -60 80 -66" fill="none" stroke="#e7a9b6" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="0" cy="-36" rx="34" ry="36" fill="#b9b4b0"/><ellipse cx="0" cy="-30" rx="20" ry="25" fill="#efeae6"/>
    <g class="head"><circle cx="-27" cy="-102" r="21" fill="#b9b4b0"/><circle cx="27" cy="-102" r="21" fill="#b9b4b0"/><circle cx="-27" cy="-102" r="12" fill="${PINK}"/><circle cx="27" cy="-102" r="12" fill="${PINK}"/>
    <circle cx="0" cy="-76" r="30" fill="#b9b4b0"/><ellipse cx="0" cy="-66" rx="16" ry="12" fill="#efeae6"/>${eyes(12, -82, 5)}${lids(12, -82, 12, '#b9b4b0')}
    <circle cx="0" cy="-72" r="4" fill="#e98aa0"/><ellipse class="mouth" cx="0" cy="-62" rx="5" ry="3.5" fill="#3b2416"/>
    <g stroke="#8f8a86" stroke-width="2" stroke-linecap="round"><path d="M-16 -68 l-18 -3"/><path d="M-16 -64 l-18 4"/><path d="M16 -68 l18 -3"/><path d="M16 -64 l18 4"/></g></g>
    <ellipse cx="-16" cy="-3" rx="13" ry="7" fill="#e7a9b6"/><ellipse cx="16" cy="-3" rx="13" ry="7" fill="#e7a9b6"/></g>`;
const YELLOW = '#ffd23f', RIM = '#e8a81c', GLASSES = '#1d1d22';
FIG.smiley = () => `<g class="breathe"><path d="M-18 -42 L-21 -10 M18 -42 L21 -10" stroke="#3b2416" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="-25" cy="-6" rx="16" ry="8" fill="#3b2416"/><ellipse cx="25" cy="-6" rx="16" ry="8" fill="#3b2416"/>
    <path d="M-52 -80 Q-76 -70 -80 -50 M52 -80 Q76 -70 80 -50" fill="none" stroke="#3b2416" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-80" cy="-46" r="10" fill="${YELLOW}" stroke="${RIM}" stroke-width="3"/><circle cx="80" cy="-46" r="10" fill="${YELLOW}" stroke="${RIM}" stroke-width="3"/>
    <g class="head"><circle cx="0" cy="-96" r="58" fill="${YELLOW}" stroke="${RIM}" stroke-width="4"/>${eyes(28, -108, 5)}${lids(28, -108, 20, YELLOW)}
    <rect x="-50" y="-124" width="42" height="30" rx="12" fill="${GLASSES}"/><rect x="8" y="-124" width="42" height="30" rx="12" fill="${GLASSES}"/>
    <path d="M-10 -114 Q0 -121 10 -114 M-50 -114 L-56 -117 M50 -114 L56 -117" fill="none" stroke="${GLASSES}" stroke-width="5" stroke-linecap="round"/>
    <path d="M-42 -116 l9 -3 M16 -116 l9 -3" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".75"/>
    <path d="M-36 -134 q8 -6 16 -2 M20 -136 q8 -4 16 2" fill="none" stroke="#b9851a" stroke-width="4" stroke-linecap="round"/>
    ${cheeks(42, -82)}<g class="mouth"><path d="M-30 -84 Q0 -80 30 -84 Q26 -58 0 -57 Q-26 -58 -30 -84Z" fill="#6b2416"/>
    <path d="M-27 -83 Q0 -79 27 -83 L25 -77 Q0 -74 -25 -77Z" fill="#fff"/><ellipse cx="0" cy="-63" rx="12" ry="5" fill="#f08a8a"/></g></g></g>`;

// Kangaroo: tall, with big feet, a long tail and a pouch.
FIG.kangaroo = () => `<g class="breathe"><path d="M34 -24 Q120 -10 150 -2 Q118 -36 44 -60Z" fill="#b7763f"/>
    <ellipse cx="-30" cy="-6" rx="38" ry="10" fill="#9a5f30"/><ellipse cx="30" cy="-6" rx="38" ry="10" fill="#9a5f30"/>
    <ellipse cx="0" cy="-76" rx="54" ry="76" fill="#c98b55"/><ellipse cx="0" cy="-62" rx="32" ry="54" fill="#efd3b0"/>
    <path d="M-24 -54 Q0 -34 24 -54 Q22 -20 0 -18 Q-22 -20 -24 -54Z" fill="#dcb88e" stroke="#b7763f" stroke-width="3"/>
    <ellipse cx="-36" cy="-112" rx="9" ry="20" transform="rotate(25 -36 -112)" fill="#b7763f"/><ellipse cx="36" cy="-112" rx="9" ry="20" transform="rotate(-25 36 -112)" fill="#b7763f"/>
    <g class="head"><ellipse cx="-22" cy="-212" rx="11" ry="30" transform="rotate(-14 -22 -212)" fill="#c98b55"/><ellipse cx="22" cy="-212" rx="11" ry="30" transform="rotate(14 22 -212)" fill="#c98b55"/>
    <ellipse cx="-22" cy="-210" rx="5" ry="20" transform="rotate(-14 -22 -210)" fill="${PINK}"/><ellipse cx="22" cy="-210" rx="5" ry="20" transform="rotate(14 22 -210)" fill="${PINK}"/>
    <ellipse cx="0" cy="-170" rx="38" ry="36" fill="#c98b55"/><ellipse cx="0" cy="-150" rx="22" ry="16" fill="#efd3b0"/>${eyes(15, -178)}${lids(15, -178, 14, '#c98b55')}
    <ellipse cx="0" cy="-158" rx="6" ry="4" fill="#3b2416"/><path class="mouth" d="M-8 -146 Q0 -138 8 -146" fill="none" stroke="#3b2416" stroke-width="3" stroke-linecap="round"/>${cheeks(26, -156)}</g></g>`;
// Penguin: a black oval with a white belly, orange feet and beak, small flippers.
FIG.penguin = () => `<g class="breathe"><ellipse cx="-20" cy="-4" rx="18" ry="8" fill="#f2a23a"/><ellipse cx="20" cy="-4" rx="18" ry="8" fill="#f2a23a"/>
    <path d="M-50 -90 Q-78 -60 -70 -30 Q-54 -54 -46 -70Z M50 -90 Q78 -60 70 -30 Q54 -54 46 -70Z" fill="#1f2933"/>
    <ellipse cx="0" cy="-62" rx="52" ry="62" fill="#1f2933"/><ellipse cx="0" cy="-52" rx="36" ry="48" fill="#fbfbf7"/>
    <g class="head"><circle cx="0" cy="-122" r="40" fill="#1f2933"/><ellipse cx="0" cy="-114" rx="28" ry="24" fill="#fbfbf7"/>
    ${eyes(12, -124, 5)}${lids(12, -124, 12, '#fbfbf7')}<path class="mouth" d="M-10 -110 L10 -110 L0 -98Z" fill="#f2a23a"/>${cheeks(22, -108)}</g></g>`;
// Unicorn: white with a golden horn and a colourful mane.
FIG.unicorn = () => `<g class="breathe"><path d="M38 -30 Q96 -20 98 -70 Q104 -100 86 -110 Q88 -60 42 -54Z" fill="#c58be0"/>
    <ellipse cx="-24" cy="-6" rx="18" ry="9" fill="#9a8fb0"/><ellipse cx="24" cy="-6" rx="18" ry="9" fill="#9a8fb0"/>
    <ellipse cx="0" cy="-62" rx="50" ry="62" fill="#fbf7ff"/><ellipse cx="0" cy="-54" rx="28" ry="40" fill="#f1e6fb"/>
    <ellipse cx="-44" cy="-70" rx="11" ry="22" transform="rotate(18 -44 -70)" fill="#efe6f7"/><ellipse cx="44" cy="-70" rx="11" ry="22" transform="rotate(-18 44 -70)" fill="#efe6f7"/>
    <g class="head"><path d="M-12 -186 L0 -246 L12 -186Z" fill="#ffd23f" stroke="#e0a81c" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-8 -200 L8 -206 M-6 -216 L6 -222 M-4 -232 L4 -236" stroke="#e0a81c" stroke-width="3"/>
    <path d="M-36 -176 L-30 -204 L-14 -182Z M36 -176 L30 -204 L14 -182Z" fill="#fbf7ff" stroke="#e5d8f2" stroke-width="2"/>
    <ellipse cx="0" cy="-146" rx="44" ry="42" fill="#fbf7ff"/><ellipse cx="0" cy="-124" rx="26" ry="16" fill="#f6d6e6"/>
    <path d="M34 -182 Q62 -160 54 -120 Q70 -140 66 -170 Q58 -190 34 -182Z" fill="#ff8fc7"/><path d="M40 -160 Q60 -140 50 -110" fill="none" stroke="#7cc6ff" stroke-width="7" stroke-linecap="round"/>
    <path d="M-24 -186 Q0 -200 30 -184 Q6 -176 -24 -186Z" fill="#ff8fc7"/>
    ${eyes(16, -152)}${lids(16, -152, 14, '#fbf7ff')}<circle cx="-7" cy="-126" r="3" fill="#b07a9a"/><circle cx="7" cy="-126" r="3" fill="#b07a9a"/>
    <path class="mouth" d="M-10 -116 Q0 -108 10 -116" fill="none" stroke="#8a4a6a" stroke-width="3" stroke-linecap="round"/>${cheeks(30, -134)}</g></g>`;

// The animals and the Smiley the player can choose from. Piko is everyone's friend and never the player.
export const CHOICES = ['smiley', 'bear', 'kangaroo', 'dino', 'unicorn', 'fox', 'hare', 'cat', 'squirrel', 'hedgehog', 'penguin', 'frog', 'mouse'];
export const NAMES = { piko: 'Piko', smiley: 'Smiley', bear: 'Bear', kangaroo: 'Kangaroo', dino: 'Dino', unicorn: 'Unicorn', fox: 'Fox', hare: 'Hare', cat: 'Cat', squirrel: 'Squirrel', hedgehog: 'Hedgehog', penguin: 'Penguin', frog: 'Frog', mouse: 'Mouse' };
// How tall each character stands on the stage, so they line up by size: bear tallest, Smiley smallest.
export const HEIGHT = { piko: 200, bear: 250, kangaroo: 235, dino: 232, unicorn: 225, fox: 215, hare: 200, cat: 185, squirrel: 170, hedgehog: 156, penguin: 150, frog: 140, mouse: 125, smiley: 110 };
// How tall the drawing really is, with ears, horn and spikes.
const DRAWN = { piko: 250, bear: 197, kangaroo: 242, dino: 232, unicorn: 246, fox: 204, hare: 252, cat: 186, squirrel: 170, hedgehog: 156, penguin: 162, frog: 140, mouse: 124, smiley: 154 };
export const SCALE = Object.fromEntries(Object.keys(HEIGHT).map((c) => [c, HEIGHT[c] / DRAWN[c]]));
// Where the head sits in drawing units (for the speaker badge).
export const HEAD_Y = { piko: 168, bear: 140, kangaroo: 168, dino: 146, unicorn: 146, fox: 132, hare: 128, cat: 124, squirrel: 108, hedgehog: 64, penguin: 118, frog: 100, mouse: 80, smiley: 96 };

for (const c of Object.keys(HEIGHT)) if (!FIG[c]) throw new Error(`No drawing for ${c}`);
