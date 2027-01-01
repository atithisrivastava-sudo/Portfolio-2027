// Original artwork: stickers, service icons, ribbons and placeholder pictures, all inline SVG.
let uid = 0;

// A sticker is drawn twice: once as a thick coloured halo, once as the black line art on top.
function sticker(cls, box, halo, shapes, fill = halo, w = 4) {
  return `<svg class="sticker ${cls}" viewBox="${box}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
    <g fill="${halo}" stroke="${halo}" stroke-width="${w + 10}" class="halo">${shapes}</g>
    <g fill="${fill}" stroke="#000" stroke-width="${w}">${shapes}</g></svg>`;
}
const STICKERS = {
  rocket: () => sticker("rocket", "0 0 100 140", "#ffc2fb", `
    <path d="M32 74 12 92l-2 20 22-10M70 74l18 18 2 20-22-10"/>
    <path d="M51 8C76 32 78 70 68 104H34C24 70 26 32 51 8Z"/>
    <path d="M36 30h30"/><circle cx="51" cy="54" r="11"/>
    <path d="M40 104h22v9H40z"/><path d="M41 122v10M51 122v14M61 122v10" fill="none"/>`),
  pen: () => sticker("pen", "0 0 130 130", "#ffc04d", `
    <path d="M28 30C14 52 20 88 58 100M102 30c14 22 8 58-30 70" fill="none"/>
    <path d="M52 8h26v15H52z"/><path d="M52 23h26l13 33-26 42-26-42Z"/>
    <path d="M65 96V62" fill="none"/><circle cx="65" cy="56" r="6"/>
    <path d="M57 92h16v16H57zM10 92h16v16H10zM104 92h16v16h-16z"/><path d="M26 100h31M73 100h31" fill="none"/>
    <circle cx="28" cy="23" r="7"/><circle cx="102" cy="23" r="7"/>`),
  bulb: () => sticker("bulb", "0 0 120 120", "#b9ecff", `
    <path d="M44 84c0-14-16-20-16-42a32 32 0 0 1 64 0c0 22-16 28-16 42Z"/>
    <path d="M52 82V56l-8-9M68 82V56l8-9M52 56h16" fill="none"/>
    <path d="M45 84h30v10H45zM49 94h22v9H49z"/>
    <path d="M12 42H6M114 42h-6M20 14l-5-5M100 14l5-5" fill="none"/>`),
  brain: () => sticker("brain", "0 0 120 110", "#ff9ccb", `
    <path d="M60 16C50 4 32 8 31 22 16 22 10 38 18 48 6 58 12 78 27 79c2 16 24 20 33 8 9 12 31 8 33-8 15-1 21-21 9-31 8-10 2-26-13-26C88 8 70 4 60 16Z"/>
    <path d="M60 16v71M31 22c0 8 5 12 12 12M18 48c8-5 16-3 20 4M27 79c0-8 6-13 14-12M60 42c-8 0-12 5-12 11M60 66c-7 0-10 4-10 9M89 22c0 8-5 12-12 12M102 48c-8-5-16-3-20 4M93 79c0-8-6-13-14-12M60 42c8 0 12 5 12 11M60 66c7 0 10 4 10 9" fill="none"/>`),
};

const CURSOR = `<path d="m0 0 11 34 8-10 11 12 7-6-11-12 11-6Z"`;
const SERVICE_ICONS = {
  interaction: () => sticker("svc", "0 0 180 150", "#fff", `
    <path d="M36 50C40 24 62 18 104 18M36 82c0 16 10 26 24 30 24 6 22 24 54 24" fill="none"/>
    <rect x="12" y="46" width="146" height="40" rx="5"/><circle cx="36" cy="66" r="10"/><path d="M58 66h40"/>
    <path d="m114 54 6 7M130 50v9M146 55l-6 6" fill="none"/>
    <circle cx="116" cy="18" r="12"/><circle cx="58" cy="112" r="9"/><path d="M108 126h19v19h-19z"/>
    ${CURSOR} transform="translate(126 72)"/>`, "#fff", 5),
  research: () => sticker("svc", "0 0 190 150", "#fff", `
    <path d="m10 22 54-12 14 74-54 12Z"/><circle cx="32" cy="36" r="7"/><path d="m46 34 14-3M48 44l14-3M28 60l38-8M30 70l38-8" fill="none"/>
    <path d="M16 96h44v28H36l-12 12v-12h-8Z"/><path d="M28 110h.1M38 110h.1M48 110h.1"/>
    <path d="m126 98 32 32-12 12-32-32Z"/><circle cx="102" cy="76" r="38"/>
    <circle cx="102" cy="64" r="10" fill="#000"/><path d="M82 96c2-22 38-22 40 0-10 9-30 9-40 0Z" fill="#000"/>
    <path d="M150 92h10v14h-10zM164 80h10v26h-10zM178 66h8v40h-8z"/>
    <path d="m130 28 8-16M144 38l16-12M150 54l18-5" fill="none"/>`, "#fff", 5),
  ai: () => sticker("svc", "0 0 190 150", "#fff", `
    <circle cx="96" cy="92" r="46" fill="none" stroke-dasharray="7 9"/>
    <path d="M12 12h62v38H50l-10 12-4-12H12Z"/><path d="m28 21 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="#000" stroke-width="1"/>
    <path d="m46 40 6-18 6 18M48 35h8M66 22v18" fill="none" stroke-width="4"/>
    <path d="M44 84v-10"/><circle cx="44" cy="70" r="5"/><path d="M6 100h8v18H6zM74 100h8v18h-8z"/>
    <rect x="14" y="84" width="60" height="46" rx="20"/><rect x="22" y="94" width="44" height="24" rx="11" fill="#000"/>
    <path d="M32 107q4-6 8 0M48 107q4-6 8 0" fill="none" stroke="#fff" stroke-width="3"/>
    <path d="m108 24 62 8-12 92-62-8Z"/><path d="m106 40 62 8M110 52l48 6-4 30-48-6Zl44 36m4-30-48 24M104 94l28 4M102 104l22 3" fill="none"/>
    ${CURSOR} transform="translate(138 92)"/>`, "#fff", 5),
  motion: () => sticker("svc", "0 0 200 140", "#fff", `
    <rect x="66" y="26" width="106" height="68" rx="7"/><path d="m108 44 28 16-28 16Z" fill="#000"/>
    <path d="M34 38h58M24 54h54M44 70h40M18 38h.1M30 70h.1" fill="none"/>
    <path d="m14 74 5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#000" stroke-width="1" transform="translate(8)"/>
    <path d="M44 122h100" fill="none"/><path d="m54 113 9 9-9 9-9-9ZM94 112l10 10-10 10-10-10ZM134 113l9 9-9 9-9-9Z"/>
    <path d="m178 20 5-14M184 32l12-8M186 46h12" fill="none"/>
    ${CURSOR} transform="translate(144 78)"/>`, "#fff", 5),
};

// Ribbons are drawn against a 1437 x 810 screen, one SVG pinned to each side.
const RIBBONS = {
  loop: { side: "left", box: "0 0 620 810", w: 48, d: "M-50 449C130 440 326 335 325 172 324 78 268 5 206 5 150 5 120 56 120 110 121 222 246 308 372 308 486 308 536 150 544-60", stops: ["#f1642f", "#f38a33", "#f3b032", "#f6a94c"] },
  swoop: { side: "right", box: "1017 0 420 810", w: 42, d: "M1206-50C1152 130 1168 400 1470 540", stops: ["#1fce66", "#29d76f", "#47ed8c", "#4df294"], vertical: true },
  tail: { side: "left", box: "0 0 620 810", w: 48, d: "M-60 720C60 620 110 480 88 352", stops: ["#f67a48", "#f6964f", "#f4ad58", "#f1bf66"] },
  hook: { side: "right", box: "1017 0 420 810", w: 42, d: "M1500 300C1440 290 1360 330 1330 400 1300 480 1360 560 1480 590", stops: ["#4df294", "#29d76f", "#29d76f", "#1fce66"] },
};
function ribbon(name, mode, dark) {
  const r = RIBBONS[name], id = "rb" + ++uid;
  const stops = dark ? ["#454545", "#333", "#1d1d1d", "#050505"] : r.stops;
  const dir = r.vertical ? 'x1="0" y1="0" x2="0" y2="1"' : 'x1="0" y1="0" x2="1" y2="0"';
  return `<svg class="ribbon ${r.side}" viewBox="${r.box}" aria-hidden="true"><defs><linearGradient id="${id}" ${dir}>${stops.map((c, i) => `<stop offset="${i / 3}" stop-color="${c}"/>`).join("")}</linearGradient></defs>
    <path data-draw="${mode}" pathLength="1" d="${r.d}" fill="none" stroke="url(#${id})" stroke-width="${r.w}" stroke-linecap="round"/></svg>`;
}

// Placeholder pictures, shown until content.js has a real image path.
const rect = (x, y, w, h, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const pic = (box, body) => `<svg viewBox="${box}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;
function person(tone) {
  const id = "p" + ++uid;
  const [sky, far, near, body, head] = tone === "warm" ? ["#d9b48a", "#8d8a72", "#4d5a3c", "#23402c", "#8a5638"] : ["#a9a9a9", "#7d7d7d", "#575757", "#242424", "#3a3a3a"];
  return pic("0 0 350 410", `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="${far}"/></linearGradient></defs>
    <path fill="url(#${id})" d="M0 0h350v410H0z"/><circle cx="262" cy="92" r="34" fill="#fff" opacity=".35"/>
    <path fill="${far}" d="m0 210 70-84 60 62 74-104 146 150v176H0Z"/><path fill="${near}" d="m0 296 60-44 70 36 90-58 130 70v110H0Z"/>
    <path fill="${body}" d="M30 410c4-78 54-104 110-110h70c56 6 106 32 110 110Z"/><path fill="${head}" d="M145 250h60v62c-14 18-46 18-60 0Z"/><ellipse cx="175" cy="200" rx="58" ry="70" fill="${head}"/>`);
}
const ART = {
  portrait: () => person(),
  photo0: () => person("warm"),
  photo1: () => pic("0 0 350 350", `${rect(0, 0, 350, 350, "#f29b6a")}<circle cx="240" cy="150" r="46" fill="#ffe2a8"/><path fill="#a8566b" d="m0 230 90-90 70 70 60-50 130 110v80H0Z"/><path fill="#4b2f57" d="m0 290 120-50 100 50 130-40v100H0Z"/>`),
  photo2: () => pic("0 0 350 350", `${rect(0, 0, 350, 350, "#0083ed")}<circle cx="130" cy="150" r="74" fill="#fff"/>${rect(170, 150, 120, 120, "#ec9c1d")}<path fill="#781edb" d="m90 300 70-120 70 120Z"/>`),
  phone: () => pic("0 0 456 534", `${rect(0, 0, 456, 534, "#ee3a22")}<circle cx="228" cy="280" r="215" fill="#f65a3c"/>
    <g transform="rotate(7 228 267)">${rect(128, 44, 206, 440, "#0c0c0e", 34)}${rect(138, 54, 186, 420, "#17171a", 26)}${rect(200, 64, 62, 14, "#000", 7)}
    <circle cx="231" cy="160" r="52" fill="none" stroke="#45110b" stroke-width="10"/><path d="M231 108a52 52 0 1 1-49 70" fill="none" stroke="#ff4a30" stroke-width="10" stroke-linecap="round"/>${rect(207, 153, 48, 14, "#fff", 7)}
    <path d="M156 280c14-4 16-22 28-16s10 14 20 4 12-40 24-30 10 36 22 30 14-18 24-10 14 14 32 10" fill="none" stroke="#ff4a30" stroke-width="4" stroke-linecap="round"/>
    ${[308, 364].map(y => rect(154, y, 154, 46, "#26262b", 12) + rect(168, y + 18, 46, 9, "#77777f", 4) + rect(256, y + 16, 38, 13, "#fff", 6)).join("")}
    ${[170, 210, 250, 290].map((x, i) => `<circle cx="${x}" cy="440" r="8" fill="${i ? "#4b4b52" : "#ff4a30"}"/>`).join("")}</g>`),
  desktop: () => pic("0 0 456 534", `${rect(0, 0, 456, 534, "#8fa595")}${rect(0, 390, 456, 144, "#c99a68")}
    <path fill="#b8bfb9" d="M206 330h44l10 96h-64Z"/>${rect(164, 420, 128, 12, "#dfe4e0", 6)}
    ${rect(48, 92, 360, 250, "#14181d", 12)}${rect(60, 104, 336, 226, "#1f262e", 4)}${rect(60, 104, 76, 226, "#171c22")}
    ${Array.from({ length: 12 }, (_, i) => rect(70, 118 + i * 17, 30 + i * 13 % 28, 6, i == 3 ? "#0083ed" : "#3b4653", 3)).join("")}
    ${Array.from({ length: 12 }, (_, i) => rect(152 + i * 2 % 4 * 14, 118 + i * 17, 40 + i * 37 % 70, 6, ["#7fd4a5", "#8fb4ff", "#f0b45a", "#55616f"][i % 4], 3) + rect(290, 118 + i * 17, 20 + i * 29 % 70, 6, "#44505d", 3)).join("")}
    ${rect(132, 462, 192, 34, "#f2f2ee", 7)}${[0, 1].map(r => Array.from({ length: 12 }, (_, i) => rect(139 + i * 15, 468 + r * 12, 11, 8, "#cfd1cb", 2)).join("")).join("")}${rect(346, 464, 24, 34, "#f2f2ee", 12)}`),
  boards: () => pic("0 0 456 534", `${rect(0, 0, 456, 534, "#e4dccf")}
    <g transform="rotate(4 228 267)">${rect(210, -10, 280, 400, "#fbfaf7", 10)}${[0, 1, 2].map(r => [0, 1, 2].map(c => rect(286 + c * 58, 30 + r * 70, 46, 46, ["#f6b26b", "#9cc3f5", "#d9d4ca"][(r + c) % 3], 5)).join("")).join("")}
    ${rect(-40, 104, 380, 300, "#fff", 12)}${rect(-40, 104, 380, 34, "#f4f1eb", 12)}
    ${[0, 1, 2, 3].map(i => rect(18 + i * 76, 156, 64, 78, ["#d8c3a5", "#b7c4b1", "#e8b89a", "#a9b8c9"][i], 6) + rect(18 + i * 76, 242, 40, 6, "#bdb8ae", 3)).join("")}
    ${[0, 1, 2, 3].map(i => rect(18, 274 + i * 28, 126, 18, "#f2efe9", 5) + rect(166, 274 + i * 28, 150, 18, i == 1 ? "#dbe9ff" : "#f2efe9", 5) + rect(172, 280 + i * 28, 6, 6, ["#0083ed", "#ec9c1d", "#028c48", "#781edb"][i], 2)).join("")}
    ${rect(150, 430, 260, 160, "#fffdf9", 6)}${[0, 1, 2, 3].map(i => rect(168, 450 + i * 18, 200 - i * 30, 3, "#d6d0c4")).join("")}</g>`),
  tablet: () => pic("0 0 456 534", `${rect(0, 0, 456, 534, "#c9d3cf")}<path fill="#b7c3be" d="M0 360 456 200v334H0Z"/>
    <g transform="rotate(-9 228 267)">${rect(66, 76, 324, 420, "#16181a", 24)}${rect(80, 90, 296, 392, "#fbfbfa", 12)}${rect(100, 114, 120, 14, "#1b1b1b", 7)}${rect(100, 136, 180, 8, "#c3c6c4", 4)}
    ${rect(100, 166, 256, 132, "#028c48", 10)}<path d="M116 270c30-60 50 10 80-30s40-50 70-20 40-20 74-30" fill="none" stroke="#9df5c2" stroke-width="5" stroke-linecap="round"/>
    ${[0, 1, 2].map(i => rect(100, 318 + i * 48, 256, 36, "#eef0ee", 9) + `<circle cx="120" cy="${336 + i * 48}" r="9" fill="${["#ec9c1d", "#0083ed", "#781edb"][i]}"/>` + rect(140, 332 + i * 48, 90 + i * 20, 8, "#b4b9b6", 4)).join("")}</g>`),
};

// Simple abstract marks for the career cards.
const MARKS = [
  `<path d="M24 5 44 38H4Z" fill="none" stroke-width="8" stroke-linejoin="round"/>`,
  Array.from({ length: 4 }, (_, i) => `<ellipse cx="24" cy="24" rx="21" ry="9" fill="none" stroke-width="2.5" transform="rotate(${i * 45} 24 24)"/>`).join(""),
  `<path d="M22 6a18 18 0 0 0 0 36M22 15a9 9 0 0 0 0 18M28 6a18 18 0 0 1 0 36M28 15a9 9 0 0 1 0 18" fill="none" stroke-width="5"/>`,
  `<path d="M6 6h15v15H6zM27 27h15v15H27z" fill="currentColor"/><circle cx="34" cy="14" r="8" fill="currentColor"/><circle cx="14" cy="34" r="8" fill="none" stroke-width="4"/>`,
  `<path d="M4 38C8 14 22 6 30 8c10 2 14 12 14 30-8-10-22-10-40 0Z" fill="currentColor"/>`,
];

const line = (d, s = 24) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  home: line('<path d="M3 10.5 12 3l9 7.5V21H3ZM9 21v-8h6v8"/>'),
  user: line('<circle cx="12" cy="7.5" r="4.5"/><path d="M4 21c0-9 16-9 16 0"/>'),
  list: line('<path d="M9 6h12M9 12h12M9 18h12M3.5 6h.1M3.5 12h.1M3.5 18h.1"/>'),
  down: line('<circle cx="12" cy="12" r="9.5"/><path d="M12 7v10m-4-4 4 4 4-4"/>'),
  right: line('<path d="M4 12h16m-6-6 6 6-6 6"/>', 18),
  left: line('<path d="M20 12H4m6-6-6 6 6 6"/>', 22),
  next: line('<path d="M4 12h16m-6-6 6 6-6 6"/>', 22),
  copy: line('<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>', 18),
  comp: '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="m10 1.5 3 3-3 3-3-3ZM10 12.5l3 3-3 3-3-3ZM4.5 7l3 3-3 3-3-3ZM15.500 7l3 3-3 3-3-3Z"/></svg>',
  pointer: '<svg class="ptr" viewBox="0 0 24 24" width="24" height="24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="m3 3 18 8-9 2-3 8Z"/></svg>',
  X: line('<path d="M4 4h4l12 16h-4ZM20 4l-6.500 7.200M10.500 12.800 4 20"/>'),
  YouTube: line('<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z"/>'),
  LinkedIn: line('<path d="M3 3h18v18H3zM8 11v5M8 7.500v.1M12 16v-5m0 2c1-3 5-2 5 0v3"/>'),
  Instagram: line('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.1"/>'),
};
