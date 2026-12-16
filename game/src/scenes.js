// scenes.js — the three twin halls, painted in SVG by code.
// Each painter receives (p, twin): p prefixes gradient ids so the two
// panels never share defs, twin flips exactly the eight listed changes.

const leaf = (x, y, s, r, fill) =>
  `<path d="M0 0 Q ${26 * s} ${-34 * s} ${58 * s} ${-8 * s} Q ${30 * s} ${22 * s} 0 0 Z"
     fill="${fill}" transform="translate(${x} ${y}) rotate(${r})"/>`;

const flower = (x, y, s, petal, core = "#ffd166") => {
  let petals = "";
  for (let i = 0; i < 6; i++) {
    petals += `<ellipse cx="0" cy="${-9 * s}" rx="${5.5 * s}" ry="${9 * s}" fill="${petal}"
      transform="rotate(${i * 60})"/>`;
  }
  return `<g transform="translate(${x} ${y})">${petals}<circle r="${5 * s}" fill="${core}"/></g>`;
};

const star = (x, y, s, fill = "#fff3c4", opacity = 1) =>
  `<path d="M0 ${-9 * s} L${2.4 * s} ${-2.4 * s} L${9 * s} 0 L${2.4 * s} ${2.4 * s}
     L0 ${9 * s} L${-2.4 * s} ${2.4 * s} L${-9 * s} 0 L${-2.4 * s} ${-2.4 * s} Z"
     fill="${fill}" opacity="${opacity}" transform="translate(${x} ${y})"/>`;

const bubble = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(210,240,255,0.22)" stroke="rgba(230,250,255,0.75)" stroke-width="1.6"/>
   <circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.28}" fill="rgba(255,255,255,0.8)"/>`;

function glasshouse(p, twin) {
  const lampGlow = twin ? "#5a6b5e" : "#ffe9a3";
  const potColor = twin ? "#7b5ea7" : "#c96f4a";
  const canColor = twin ? "#e4572e" : "#2a9d8f";
  const butterflyWing = twin ? "#4cc9f0" : "#ff8fab";
  const signArrow = twin ? "M-16 0 H14 M6 -8 L15 0 L6 8" : "M16 0 H-14 M-6 -8 L-15 0 L-6 8";
  const catBow = twin ? "" : `<path d="M-8 -6 L0 0 L-8 6 Z M8 -6 L0 0 L8 6 Z" fill="#e63946"/>`;
  const bird = twin ? "" : `
    <g transform="translate(492 96)">
      <ellipse rx="15" ry="10" fill="#457b9d"/>
      <circle cx="13" cy="-7" r="7.5" fill="#457b9d"/>
      <path d="M20 -7 L29 -4 L20 -1 Z" fill="#ffb703"/>
      <circle cx="15" cy="-8" r="1.8" fill="#10222e"/>
      <path d="M-13 0 L-27 -7 L-24 4 Z" fill="#1d3557"/>
      <path d="M-4 9 V16 M4 9 V16" stroke="#6b4f2a" stroke-width="2"/>
    </g>`;
  const fountainFish = twin
    ? `<path d="M-16 0 Q0 -11 16 0 Q0 11 -16 0 Z" fill="#f4a261"/><path d="M16 0 L27 -8 V8 Z" fill="#e76f51"/><circle cx="-8" cy="-2" r="2.2" fill="#263238"/>`
    : `<path d="M-16 0 Q0 -11 16 0 Q0 11 -16 0 Z" fill="#90e0a8"/><path d="M16 0 L27 -8 V8 Z" fill="#57cc99"/><circle cx="-8" cy="-2" r="2.2" fill="#263238"/>`;
  let panes = "";
  for (let i = 0; i <= 8; i++) {
    const x = 40 + i * 70;
    panes += `<path d="M${x} 452 V150 Q${x} 60 320 34" fill="none" stroke="rgba(230,255,244,0.35)" stroke-width="3"/>`;
  }
  let pots = "";
  const potXs = [70, 150, 470, 552];
  potXs.forEach((x, i) => {
    const c = i === 1 ? potColor : ["#b5654d", "#c96f4a", "#a85751", "#b5654d"][i];
    pots += `
      <g transform="translate(${x} 398)">
        <path d="M-26 0 H26 L19 44 H-19 Z" fill="${c}"/>
        <rect x="-29" y="-9" width="58" height="12" rx="4" fill="${c}" stroke="rgba(0,0,0,0.18)"/>
        ${leaf(-6, -8, 0.85, -128, "#2d6a4f")}${leaf(4, -10, 0.95, -72, "#40916c")}${leaf(10, -6, 0.8, -28, "#74c69d")}
        ${flower(-16, -34, 0.9, ["#ff8fab", "#ffd166", "#c77dff", "#ff9770"][i])}
        ${flower(14, -46, 0.75, ["#ffd166", "#ff8fab", "#ff9770", "#c77dff"][i])}
      </g>`;
  });
  let grass = "";
  for (let i = 0; i < 26; i++) {
    const x = 18 + i * 24 + ((i * 37) % 11);
    grass += `<path d="M${x} 470 q3 -16 8 -22 M${x + 6} 470 q-2 -13 -7 -19" stroke="#40916c" stroke-width="2.4" fill="none"/>`;
  }
  return `
  <defs>
    <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#aee7ff"/><stop offset="0.55" stop-color="#d9f6e3"/><stop offset="1" stop-color="#fef9d8"/>
    </linearGradient>
    <radialGradient id="${p}sun"><stop offset="0" stop-color="#fff6bf"/><stop offset="1" stop-color="#ffd166"/></radialGradient>
  </defs>
  <rect width="640" height="480" fill="url(#${p}sky)"/>
  <circle cx="96" cy="82" r="34" fill="url(#${p}sun)"/>
  <g fill="rgba(255,255,255,0.85)">
    <ellipse cx="210" cy="76" rx="52" ry="17"/><ellipse cx="244" cy="64" rx="36" ry="15"/>
    <ellipse cx="452" cy="58" rx="46" ry="15"/><ellipse cx="482" cy="48" rx="30" ry="13"/>
  </g>
  ${panes}
  <path d="M40 452 V150 Q40 34 320 34 Q600 34 600 150 V452" fill="none" stroke="#38604c" stroke-width="9"/>
  <path d="M40 214 H600 M40 330 H600" stroke="rgba(56,96,76,0.45)" stroke-width="4"/>
  <rect y="448" width="640" height="32" fill="#7fb069"/>
  <path d="M0 448 H640" stroke="#588157" stroke-width="5"/>
  ${grass}
  <g transform="translate(320 150)">
    <path d="M0 -116 V-58" stroke="#38604c" stroke-width="4"/>
    <path d="M-24 -58 H24 L14 -26 H-14 Z" fill="#2f5233"/>
    <circle cy="-14" r="15" fill="${lampGlow}"/>
    ${twin ? "" : `<circle cy="-14" r="30" fill="rgba(255,233,163,0.35)"/>`}
  </g>
  ${bird}
  <g transform="translate(150 150)">
    <ellipse cx="-17" cy="-10" rx="18" ry="11" fill="${butterflyWing}" transform="rotate(-28)"/>
    <ellipse cx="17" cy="-10" rx="18" ry="11" fill="${butterflyWing}" transform="rotate(28)"/>
    <ellipse cx="-13" cy="10" rx="13" ry="8" fill="${butterflyWing}" opacity="0.75" transform="rotate(24)"/>
    <ellipse cx="13" cy="10" rx="13" ry="8" fill="${butterflyWing}" opacity="0.75" transform="rotate(-24)"/>
    <rect x="-3" y="-16" width="6" height="34" rx="3" fill="#3a2e39"/>
    <path d="M-2 -16 Q-14 -30 -20 -30 M2 -16 Q14 -30 20 -30" stroke="#3a2e39" stroke-width="2.4" fill="none"/>
  </g>
  <g transform="translate(520 238)">
    ${leaf(-30, 60, 1.7, -140, "#1b4332")}${leaf(0, 66, 1.9, -96, "#2d6a4f")}${leaf(30, 60, 1.6, -42, "#40916c")}
    <path d="M-34 66 H34 L26 118 H-26 Z" fill="#8a5a44"/>
  </g>
  <g transform="translate(96 252)">
    ${leaf(-24, 54, 1.45, -138, "#2d6a4f")}${leaf(2, 60, 1.6, -88, "#40916c")}${leaf(26, 54, 1.35, -40, "#74c69d")}
    <path d="M-30 58 H30 L23 104 H-23 Z" fill="#96614a"/>
  </g>
  <g transform="translate(320 352)">
    <ellipse cy="66" rx="118" ry="26" fill="#a8dadc"/>
    <ellipse cy="60" rx="118" ry="26" fill="#caf0f8"/>
    <ellipse cy="58" rx="96" ry="19" fill="#90e0ef"/>
    <path d="M-14 60 L-8 6 H8 L14 60 Z" fill="#b08968"/>
    <ellipse cy="2" rx="46" ry="12" fill="#caf0f8"/>
    <path d="M0 2 C-34 -34 -58 -30 -66 8 M0 2 C0 -42 0 -52 0 -64 M0 2 C34 -34 58 -30 66 8"
      stroke="#48cae4" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${bubble(-66, 16, 6)}${bubble(0, -72, 7)}${bubble(66, 16, 6)}
    <g transform="translate(-44 58)">${fountainFish}</g>
    <g transform="translate(48 66) scale(-0.8 0.8)"><path d="M-16 0 Q0 -11 16 0 Q0 11 -16 0 Z" fill="#ffd166"/><path d="M16 0 L27 -8 V8 Z" fill="#f4a261"/><circle cx="-8" cy="-2" r="2.2" fill="#263238"/></g>
  </g>
  ${pots}
  <g transform="translate(238 430)">
    <rect x="-58" y="-16" width="116" height="12" rx="5" fill="#8a5a44"/>
    <path d="M-48 -4 V22 M48 -4 V22" stroke="#6f4633" stroke-width="7"/>
    <g transform="translate(-8 -34)">
      <ellipse rx="30" ry="17" fill="#f2f2f2"/>
      <circle cx="27" cy="-11" r="14" fill="#f2f2f2"/>
      <path d="M17 -22 L20 -34 L28 -24 M31 -24 L38 -34 L39 -21" fill="#f2f2f2"/>
      <path d="M-28 -4 Q-48 -26 -38 -40" stroke="#e8e8e8" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="31" cy="-12" r="2.4" fill="#263238"/>
      <path d="M40 -6 h7 M39 -1 l6 3" stroke="#9aa5a1" stroke-width="1.8"/>
      <g transform="translate(24 2)">${catBow}</g>
      <path d="M-14 -15 q6 8 0 16 M2 -17 q6 9 0 18" stroke="#c9c9c9" stroke-width="5" fill="none"/>
    </g>
  </g>
  <g transform="translate(414 424)">
    <path d="M-24 -8 H24 L19 28 H-19 Z" fill="${canColor}"/>
    <path d="M24 -2 L52 -20 L58 -12 L28 8 Z" fill="${canColor}"/>
    <circle cx="57" cy="-16" r="8" fill="${canColor}"/>
    <path d="M-24 -4 Q-46 -22 -30 -34" stroke="${canColor}" stroke-width="7" fill="none"/>
    <path d="M52 2 q8 10 4 20 M62 0 q10 12 6 24" stroke="#48cae4" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  </g>
  <g transform="translate(566 300)">
    <rect x="-5" y="0" width="10" height="96" fill="#6f4633"/>
    <rect x="-46" y="-34" width="92" height="40" rx="8" fill="#fefae0" stroke="#8a5a44" stroke-width="4"/>
    <path d="${signArrow}" stroke="#38604c" stroke-width="6" fill="none" stroke-linecap="round" transform="translate(0 -14)"/>
  </g>
  ${flower(196, 452, 1, "#ff8fab")}${flower(452, 456, 0.9, "#c77dff")}${flower(36, 430, 0.85, "#ffd166")}`;
}

function observatory(p, twin) {
  const planetBand = twin ? "#ff8fab" : "#ffd166";
  const bookColor = twin ? "#2a9d8f" : "#c1121f";
  const comet = twin ? "" : `
    <path d="M96 92 L168 52" stroke="rgba(190,240,255,0.85)" stroke-width="5" stroke-linecap="round"/>
    <path d="M96 92 L150 66 M96 92 L142 84" stroke="rgba(190,240,255,0.45)" stroke-width="3" stroke-linecap="round"/>
    <circle cx="92" cy="94" r="9" fill="#e0fbff"/>`;
  const owlEyes = twin
    ? `<path d="M-13 -4 q6 6 12 0 M5 -4 q6 6 12 0" stroke="#263238" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : `<circle cx="-8" cy="-4" r="5" fill="#263238"/><circle cx="11" cy="-4" r="5" fill="#263238"/>
       <circle cx="-6.5" cy="-5.5" r="1.6" fill="#fff"/><circle cx="12.5" cy="-5.5" r="1.6" fill="#fff"/>`;
  const candleFlame = twin
    ? `<path d="M0 -8 q3 -10 -2 -16" stroke="rgba(200,200,200,0.8)" stroke-width="3" fill="none"/>`
    : `<path d="M0 -26 C9 -12 7 -2 0 0 C-7 -2 -9 -12 0 -26 Z" fill="#ffb703"/>
       <circle cy="-12" r="16" fill="rgba(255,183,3,0.28)"/>`;
  const moonPath = twin
    ? "M28 -34 A38 38 0 1 0 28 34 A29 29 0 1 1 28 -34 Z"
    : "M-28 -34 A38 38 0 1 1 -28 34 A29 29 0 1 0 -28 -34 Z";
  const lensGlint = twin ? "" : star(0, 0, 1.15, "#ffffff");
  const constellation = twin
    ? `<path d="M70 210 L118 182 L164 202 L208 168" stroke="rgba(255,243,196,0.55)" stroke-width="2" fill="none"/>
       ${star(70, 210, 0.8)}${star(118, 182, 0.95)}${star(164, 202, 0.8)}${star(208, 168, 1.05)}`
    : `<path d="M70 210 L118 182 L164 202" stroke="rgba(255,243,196,0.55)" stroke-width="2" fill="none"/>
       ${star(70, 210, 0.8)}${star(118, 182, 0.95)}${star(164, 202, 0.8)}`;
  let stars = "";
  for (let i = 0; i < 46; i++) {
    const x = 24 + ((i * 137) % 592);
    const y = 22 + ((i * 83) % 250);
    stars += star(x, y, 0.42 + ((i * 7) % 5) * 0.11, "#fff8dc", 0.55 + ((i * 13) % 40) / 100);
  }
  let books = "";
  const bookCols = ["#4361ee", "#7209b7", bookColor, "#f77f00", "#06d6a0", "#ef476f"];
  bookCols.forEach((c, i) => {
    books += `<g transform="translate(${i * 27} 0) rotate(${i === 5 ? 9 : 0})">
      <rect x="-11" y="${-58 - (i % 3) * 7}" width="22" height="${58 + (i % 3) * 7}" rx="3" fill="${c}"/>
      <path d="M-11 ${-44 - (i % 3) * 7} H11" stroke="rgba(255,255,255,0.55)" stroke-width="3"/></g>`;
  });
  return `
  <defs>
    <linearGradient id="${p}night" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b1026"/><stop offset="0.6" stop-color="#1b2a52"/><stop offset="1" stop-color="#2c3e70"/>
    </linearGradient>
    <radialGradient id="${p}planet"><stop offset="0" stop-color="#ffe5b4"/><stop offset="1" stop-color="#e76f51"/></radialGradient>
  </defs>
  <rect width="640" height="480" fill="url(#${p}night)"/>
  ${stars}
  ${comet}
  ${constellation}
  <g transform="translate(528 92)"><path d="${moonPath}" fill="#f7ead1"/></g>
  <g transform="translate(392 128)">
    <ellipse rx="88" ry="20" fill="none" stroke="${planetBand}" stroke-width="9" transform="rotate(-14)"/>
    <circle r="42" fill="url(#${p}planet)"/>
    <path d="M-42 -12 Q0 4 42 -12 M-40 12 Q0 26 40 12" stroke="rgba(160,70,40,0.45)" stroke-width="7" fill="none"/>
    <ellipse rx="88" ry="20" fill="none" stroke="${planetBand}" stroke-width="9" stroke-dasharray="140 420" transform="rotate(-14)"/>
  </g>
  <path d="M30 480 V300 Q30 120 250 74 L322 190 L392 74 Q610 120 610 300 V480 Z" fill="rgba(16,24,48,0.35)"/>
  <path d="M30 480 V300 Q30 120 250 74 M392 74 Q610 120 610 300 V480" fill="none" stroke="#8d99c9" stroke-width="10"/>
  <path d="M250 74 L322 196 L392 74" fill="none" stroke="#8d99c9" stroke-width="7"/>
  <rect y="440" width="640" height="40" fill="#141c38"/>
  <path d="M0 440 H640" stroke="#3d4a7a" stroke-width="5"/>
  <g transform="translate(318 330)">
    <path d="M-8 110 L-58 110 M8 110 L58 110 M0 30 V110" stroke="#5a4632" stroke-width="11" stroke-linecap="round"/>
    <g transform="rotate(-38)">
      <rect x="-26" y="-168" width="52" height="196" rx="16" fill="#b08968"/>
      <rect x="-26" y="-168" width="52" height="30" rx="14" fill="#7f5539"/>
      <rect x="-30" y="-96" width="60" height="18" fill="#ffd166"/>
      <rect x="-30" y="-30" width="60" height="18" fill="#ffd166"/>
      <circle cy="-160" r="19" fill="#a8dadc"/>
      <g transform="translate(8 -166)">${lensGlint}</g>
      <rect x="-9" y="24" width="18" height="34" rx="6" fill="#7f5539"/>
    </g>
    <circle r="21" fill="#5a4632"/><circle r="10" fill="#ffd166"/>
  </g>
  <g transform="translate(118 352)">
    <rect x="-72" y="52" width="186" height="14" rx="5" fill="#5a4632"/>
    <g transform="translate(-38 52)">${books}</g>
    <g transform="translate(84 52)">
      <rect x="-11" y="-44" width="22" height="44" rx="4" fill="#f1fa8c"/>
      <path d="M-11 -30 H11" stroke="#e0c46a" stroke-width="4"/>
      ${candleFlame}
    </g>
  </g>
  <g transform="translate(512 330)">
    <circle cy="-34" r="47" fill="#2a9d8f"/>
    <path d="M-47 -34 H47 M0 -81 V13 M-34 -68 Q0 -34 -34 0 M34 -68 Q0 -34 34 0" stroke="#b7e4c7" stroke-width="3.4" fill="none"/>
    <path d="M-30 -58 q18 -12 34 0 q-16 14 -34 0 M8 -22 q22 -8 30 8 q-18 12 -30 -8 M-38 -6 q16 -6 24 8 q-14 10 -24 -8" fill="#95d5b2"/>
    <path d="M0 13 V44 M-34 58 H34" stroke="#8a5a44" stroke-width="9" stroke-linecap="round"/>
    <path d="M-47 -34 A47 47 0 0 1 47 -34" fill="none" stroke="#ffd166" stroke-width="5"/>
  </g>
  <g transform="translate(142 232)">
    <rect x="-52" y="-72" width="104" height="132" rx="8" fill="#f4ecd9" stroke="#8a5a44" stroke-width="6"/>
    <circle cy="-22" r="27" fill="none" stroke="#4361ee" stroke-width="3"/>
    <circle cy="-22" r="15" fill="none" stroke="#7209b7" stroke-width="2.4"/>
    ${star(0, -22, 0.8, "#f77f00")}
    <path d="M-42 26 H42 M-42 42 H26" stroke="#9a8c98" stroke-width="5" stroke-linecap="round"/>
    <circle cx="34" cy="-52" r="8" fill="#ef476f"/>
  </g>
  <g transform="translate(452 238)">
    <ellipse rx="34" ry="42" fill="#8a5a44"/>
    <ellipse cy="12" rx="23" ry="27" fill="#e6ccb2"/>
    <circle cx="-13" cy="-18" r="15" fill="#f4ecd9"/><circle cx="13" cy="-18" r="15" fill="#f4ecd9"/>
    <g transform="translate(-2 -14)">${owlEyes}</g>
    <path d="M-6 -2 L6 -2 L0 8 Z" fill="#ffb703"/>
    <path d="M-32 -34 L-20 -52 L-8 -38 M32 -34 L20 -52 L8 -38" fill="#8a5a44"/>
    <path d="M-34 4 Q-52 26 -36 44 M34 4 Q52 26 36 44" stroke="#6f4633" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M-14 46 h-6 M14 46 h6" stroke="#ffb703" stroke-width="5" stroke-linecap="round"/>
  </g>
  <path d="M392 296 H560" stroke="#5a4632" stroke-width="9" stroke-linecap="round"/>
  <g transform="translate(84 442)">
    <circle r="24" fill="none" stroke="#ffd166" stroke-width="9" stroke-dasharray="11 8"/>
    <circle r="8" fill="#ffd166"/>
  </g>
  <g transform="translate(572 430)">
    <circle r="17" fill="none" stroke="#c77dff" stroke-width="8" stroke-dasharray="9 7"/>
    <circle r="6" fill="#c77dff"/>
  </g>
  ${star(258, 96, 0.9)}${star(150, 300, 0.7, "#cdb4ff", 0.8)}${star(586, 210, 0.8)}`;
}

function aquarium(p, twin) {
  const stripeColor = twin ? "#7209b7" : "#ffd166";
  const jellyColor = twin ? "#4cc9f0" : "#ff8fab";
  const coralColor = twin ? "#06d6a0" : "#ff9770";
  const clamPearl = twin
    ? `<path d="M-34 8 Q0 -30 34 8 Q0 22 -34 8 Z" fill="#c77dff"/><path d="M-34 8 Q0 34 34 8 Q0 20 -34 8 Z" fill="#9d4edd"/>`
    : `<path d="M-34 10 Q-6 -44 30 -34 Q18 -2 34 10 Q0 24 -34 10 Z" fill="#c77dff"/>
       <circle cx="2" cy="2" r="11" fill="#ffffff"/><circle cx="-2" cy="-2" r="4" fill="#ffe5ec"/>
       <path d="M-34 10 Q0 36 34 10 Q0 22 -34 10 Z" fill="#9d4edd"/>`;
  const turtleSpot = twin ? "" : `<circle cx="-6" cy="-8" r="8" fill="#1b4332"/><circle cx="16" cy="6" r="6" fill="#1b4332"/>`;
  const seahorseFlip = twin ? "scale(-1 1)" : "";
  const starfish = twin
    ? `<g transform="translate(548 398) rotate(24)">${star(0, 0, 2.5, "#ffd166")}<circle r="5" fill="#f77f00"/></g>`
    : `<g transform="translate(92 402) rotate(-14)">${star(0, 0, 2.5, "#ffd166")}<circle r="5" fill="#f77f00"/></g>`;
  const topBubble = twin ? "" : bubble(486, 84, 13);
  let rays = "";
  for (let i = 0; i < 5; i++) {
    rays += `<path d="M${70 + i * 118} 0 L${150 + i * 118} 0 L${96 + i * 118} 480 L${10 + i * 118} 480 Z"
      fill="rgba(190,242,255,0.07)"/>`;
  }
  let weed = "";
  [52, 150, 300, 452, 588].forEach((x, i) => {
    weed += `<path d="M${x} 462 C ${x - 22} 400 ${x + 24} 356 ${x - 6} 292"
      stroke="${i % 2 ? "#2a9d8f" : "#40916c"}" stroke-width="13" fill="none" stroke-linecap="round"/>
      <path d="M${x + 26} 462 C ${x + 48} 414 ${x + 4} 372 ${x + 30} 322"
      stroke="#57cc99" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  });
  const fish = (x, y, s, body, fin, flip = 1) => `
    <g transform="translate(${x} ${y}) scale(${s * flip} ${s})">
      <path d="M-34 0 Q0 -24 38 0 Q0 24 -34 0 Z" fill="${body}"/>
      <path d="M36 0 L58 -18 V18 Z" fill="${fin}"/>
      <path d="M-6 -18 Q8 -34 22 -16" fill="${fin}"/>
      <circle cx="-20" cy="-4" r="4" fill="#10222e"/>
      <path d="M-30 6 q8 5 16 0" stroke="#10222e" stroke-width="2.6" fill="none"/>
    </g>`;
  return `
  <defs>
    <linearGradient id="${p}sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#48cae4"/><stop offset="0.55" stop-color="#0077b6"/><stop offset="1" stop-color="#023e8a"/>
    </linearGradient>
  </defs>
  <rect width="640" height="480" fill="url(#${p}sea)"/>
  ${rays}
  <path d="M0 34 Q80 14 160 34 T320 34 T480 34 T640 34 V0 H0 Z" fill="rgba(224,251,255,0.55)"/>
  <ellipse cx="320" cy="492" rx="380" ry="58" fill="#e9d8a6"/>
  <ellipse cx="120" cy="470" rx="90" ry="20" fill="#f4e4b8"/>
  <ellipse cx="520" cy="474" rx="110" ry="22" fill="#f4e4b8"/>
  ${weed}
  <g transform="translate(128 118)">
    <path d="M-42 12 A46 40 0 0 1 42 12 Q20 26 0 24 Q-20 26 -42 12 Z" fill="${jellyColor}" opacity="0.92"/>
    <circle cx="-16" cy="-8" r="6" fill="rgba(255,255,255,0.55)"/><circle cx="14" cy="-14" r="4.5" fill="rgba(255,255,255,0.55)"/>
    <path d="M-30 22 q-10 34 4 58 M-10 26 q-8 38 6 66 M12 26 q10 36 -4 62 M30 22 q12 30 0 54"
      stroke="${jellyColor}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.8"/>
  </g>
  <g transform="translate(520 150) scale(0.72)">
    <path d="M-42 12 A46 40 0 0 1 42 12 Q20 26 0 24 Q-20 26 -42 12 Z" fill="#c77dff" opacity="0.9"/>
    <path d="M-28 22 q-8 34 4 56 M0 26 q-6 38 6 64 M28 22 q10 30 0 52"
      stroke="#c77dff" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.8"/>
  </g>
  <g transform="translate(300 150)">
    <path d="M-52 0 Q0 -34 56 0 Q0 34 -52 0 Z" fill="#ff9770"/>
    <path d="M54 0 L86 -26 V26 Z" fill="#e76f51"/>
    <path d="M-18 -26 L-4 26 M8 -29 L20 26" stroke="${stripeColor}" stroke-width="11"/>
    <circle cx="-34" cy="-6" r="5.5" fill="#10222e"/>
    <path d="M-48 9 q10 7 20 1" stroke="#10222e" stroke-width="3" fill="none"/>
  </g>
  ${fish(150, 268, 0.82, "#ffd166", "#f77f00")}
  ${fish(500, 286, 0.9, "#90e0a8", "#2a9d8f", -1)}
  ${fish(404, 92, 0.62, "#ff8fab", "#e63946")}
  ${fish(196, 352, 0.66, "#a2d2ff", "#4361ee", -1)}
  <g transform="translate(392 330)">
    <ellipse rx="62" ry="40" fill="#40916c"/>
    <ellipse rx="50" ry="31" fill="#74c69d"/>
    <path d="M-50 0 H50 M-24 -28 V28 M14 -30 V30" stroke="#2d6a4f" stroke-width="4"/>
    ${turtleSpot}
    <circle cx="72" cy="-8" r="17" fill="#95d5b2"/>
    <circle cx="78" cy="-13" r="3.4" fill="#10222e"/>
    <path d="M82 0 q7 4 12 0" stroke="#2d6a4f" stroke-width="3" fill="none"/>
    <path d="M-38 34 Q-58 56 -78 48 Q-62 28 -42 22 M34 36 Q44 60 64 56 Q52 34 38 26" fill="#95d5b2"/>
    <path d="M-62 0 L-82 -8 L-76 10 Z" fill="#95d5b2"/>
  </g>
  <g transform="translate(96 330) ${seahorseFlip}">
    <path d="M6 -58 Q38 -44 30 -12 Q24 12 40 26 Q54 40 38 52 Q20 64 8 48 Q18 40 24 46"
      stroke="#ffb703" stroke-width="17" fill="none" stroke-linecap="round"/>
    <circle cx="2" cy="-62" r="17" fill="#ffb703"/>
    <path d="M-12 -66 L-38 -58 L-13 -50 Z" fill="#fb8500"/>
    <circle cx="6" cy="-66" r="3.6" fill="#10222e"/>
    <path d="M-2 -78 l-6 -14 M8 -79 l2 -15 M16 -74 l10 -11" stroke="#fb8500" stroke-width="5" stroke-linecap="round"/>
    <path d="M28 -22 Q52 -34 50 -8 Q36 2 26 -6 Z" fill="#ffd166" opacity="0.9"/>
  </g>
  <g transform="translate(238 428)">
    <path d="M0 34 V-18 M0 6 Q-30 -8 -38 -38 M0 -2 Q30 -18 36 -48 M-38 -38 q-14 -4 -18 -20 M36 -48 q14 -6 16 -22"
      stroke="${coralColor}" stroke-width="13" fill="none" stroke-linecap="round"/>
    <circle cx="-56" cy="-62" r="9" fill="${coralColor}"/><circle cx="52" cy="-74" r="9" fill="${coralColor}"/>
    <circle cy="-24" r="9" fill="${coralColor}"/>
  </g>
  <g transform="translate(560 428)">
    <path d="M0 34 V-10 M0 8 Q-26 -4 -32 -32 M0 0 Q26 -14 30 -42" stroke="#ff8fab" stroke-width="12" fill="none" stroke-linecap="round"/>
    <circle cx="-32" cy="-38" r="8" fill="#ff8fab"/><circle cx="30" cy="-48" r="8" fill="#ff8fab"/>
  </g>
  <g transform="translate(452 424)">${clamPearl}</g>
  ${starfish}
  <g transform="translate(318 428)">
    <path d="M0 -34 V30 M-24 -18 H24" stroke="#6c757d" stroke-width="9" stroke-linecap="round"/>
    <circle cy="-44" r="11" fill="none" stroke="#6c757d" stroke-width="7"/>
    <path d="M-34 8 Q-32 38 0 40 Q32 38 34 8 L20 16 L28 30 M-20 16 L-28 30" stroke="#6c757d" stroke-width="8" fill="none"/>
  </g>
  ${bubble(486, 196, 8)}${bubble(506, 146, 10)}${topBubble}
  ${bubble(238, 210, 7)}${bubble(256, 164, 9)}${bubble(70, 222, 8)}${bubble(590, 330, 9)}`;
}

export const SCENES = [
  {
    id: "glasshouse",
    name: "The Glasshouse",
    blurb: "Morning light, one cat, and a fountain that cannot keep a secret.",
    paint: glasshouse,
    differences: [
      { x: 150, y: 150, r: 42, label: "The butterfly changed its wings" },
      { x: 320, y: 136, r: 40, label: "The hanging lamp went dark" },
      { x: 492, y: 96, r: 40, label: "The little bird flew away" },
      { x: 150, y: 410, r: 44, label: "A flowerpot turned violet" },
      { x: 276, y: 410, r: 44, label: "The fountain fish changed colour" },
      { x: 254, y: 398, r: 42, label: "The cat lost its red bow" },
      { x: 430, y: 420, r: 48, label: "The watering can turned orange" },
      { x: 566, y: 286, r: 46, label: "The garden sign points the other way" },
    ],
  },
  {
    id: "observatory",
    name: "The Observatory",
    blurb: "A quiet dome, a patient owl, and stars that rearrange themselves.",
    paint: observatory,
    differences: [
      { x: 128, y: 72, r: 52, label: "The comet vanished" },
      { x: 528, y: 92, r: 46, label: "The moon flipped its crescent" },
      { x: 392, y: 128, r: 62, label: "The planet's ring changed colour" },
      { x: 208, y: 168, r: 36, label: "A new star joined the constellation" },
      { x: 222, y: 194, r: 44, label: "The telescope lens lost its glint" },
      { x: 134, y: 376, r: 44, label: "A book on the shelf changed colour" },
      { x: 202, y: 362, r: 40, label: "The candle blew out" },
      { x: 452, y: 224, r: 46, label: "The owl closed its eyes" },
    ],
  },
  {
    id: "aquarium",
    name: "The Aquarium Hall",
    blurb: "Blue light, slow turtles, and one pearl with stage fright.",
    paint: aquarium,
    differences: [
      { x: 128, y: 128, r: 52, label: "The jellyfish turned blue" },
      { x: 300, y: 150, r: 58, label: "The big fish changed its stripes" },
      { x: 486, y: 84, r: 34, label: "The topmost bubble popped" },
      { x: 96, y: 330, r: 52, label: "The seahorse turned around" },
      { x: 392, y: 330, r: 60, label: "The turtle lost its shell spots" },
      { x: 238, y: 392, r: 54, label: "The coral turned green" },
      { x: 452, y: 414, r: 46, label: "The clam hid its pearl" },
      { x: 92, y: 402, x2: 548, y2: 398, r: 46, label: "The starfish wandered across the sand" },
    ],
  },
];
