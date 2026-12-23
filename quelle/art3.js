/* ===== Teil 3: Figuren im Anime-Stil, Campus-Bilder (Themenkreis, Einführung, Übungen) ===== */
const O = '#2b2433';
Object.assign(LOOK.yui,   {iris:'#7a4a2c', eye:'big'});
Object.assign(LOOK.ken,   {iris:'#3b4466', eye:'sharp'});
Object.assign(LOOK.hana,  {iris:'#5a4636', eye:'smile'});
Object.assign(LOOK.tanaka,{iris:'#4a3a2a', eye:'soft'});
Object.assign(LOOK.tourist,{iris:'#3f7fb0', eye:'big'});
Object.assign(LOOK.passant,{iris:'#3a3236', eye:'soft'});
LOOK.miller = Object.assign({}, LOOK.tourist);

const limb = (d, c, w = 12) => `<path d="${d}" stroke="${O}" stroke-width="${w + 4}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="6.8" fill="${C.skin}" stroke="${O}" stroke-width="2"/>`;

function eyes(L){
  const e = L.eye || 'big';
  if (e === 'smile') return `<g fill="none" stroke="${O}" stroke-width="2.6" stroke-linecap="round"><path d="M-16 -129 Q-10 -136 -4 -129"/><path d="M4 -129 Q10 -136 16 -129"/></g>
    <g fill="none" stroke="#7a6a5a" stroke-width="1.8"><path d="M-17 -142 Q-10 -145 -4 -142"/><path d="M4 -142 Q10 -145 17 -142"/></g>`;
  const ry = e === 'sharp' ? 5.6 : e === 'soft' ? 5 : 7.4, rx = e === 'soft' ? 4.4 : 5.4;
  const one = (cx, f) => `<ellipse cx="${cx}" cy="-129" rx="${rx}" ry="${ry}" fill="#fff"/>
    <ellipse cx="${cx}" cy="${-128.5 + (e === 'big' ? .6 : 0)}" rx="${rx - 1}" ry="${ry - .8}" fill="${L.iris}"/>
    <ellipse cx="${cx}" cy="-128" rx="${rx * .42}" ry="${ry * .5}" fill="${O}"/>
    <circle cx="${cx - 1.8 * f}" cy="${-130.5 - ry * .25}" r="${e === 'big' ? 2 : 1.5}" fill="#fff"/><circle cx="${cx + 1.6 * f}" cy="-125.6" r=".9" fill="#fff" opacity=".85"/>
    <path d="M${cx - (rx + 2) * f} ${-128 - ry * .55} Q${cx} ${-130 - ry * 1.15} ${cx + (rx + 1.5) * f} ${-129 - ry * .7}" stroke="${O}" stroke-width="${e === 'big' ? 3 : 2.6}" fill="none" stroke-linecap="round"/>
    ${e === 'big' ? `<path d="M${cx + (rx + 1) * f} ${-129 - ry * .7} l${2.6 * f} -2" stroke="${O}" stroke-width="2" stroke-linecap="round"/>` : ''}`;
  const brow = e === 'sharp' ? [`M-17 -143 L-5 -140`, `M5 -140 L17 -143`] : [`M-16 -142 Q-10 -145 -5 -143`, `M5 -143 Q10 -145 16 -142`];
  return `${one(-10, 1)}${one(10, -1)}<g fill="none" stroke="${O}" stroke-width="2" stroke-linecap="round" opacity=".85"><path d="${brow[0]}"/><path d="${brow[1]}"/></g>`;
}
function hairBack(k, L){
  if (k === 'yui') return `<path d="M-31 -136 Q-35 -102 -27 -92 Q-14 -98 -10 -112 L10 -112 Q14 -98 27 -92 Q35 -102 31 -136 Q31 -170 0 -170 Q-31 -170 -31 -136Z" fill="${L.hair}" stroke="${O}" stroke-width="2"/>`;
  if (k === 'hana') return `<circle cx="0" cy="-168" r="13" fill="${L.hair}" stroke="${O}" stroke-width="2"/><path d="M-8 -176 Q0 -180 8 -176" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/><path d="M10 -176 L22 -186" stroke="#7a4d27" stroke-width="3" stroke-linecap="round"/>`;
  return '';
}
function hairFront(k, L){
  const hl = (d) => `<path d="${d}" stroke="#fff" stroke-opacity=".35" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  if (k === 'yui') return `<path d="M-30 -132 Q-32 -168 0 -169 Q32 -168 30 -132 L26 -140 L22 -131 L16 -146 L10 -134 L3 -150 L-4 -136 L-11 -149 L-17 -134 L-23 -145 L-26 -132Z" fill="${L.hair}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>${hl('M-18 -160 Q-4 -166 12 -161')}
    <path d="M26 -152 Q50 -150 44 -112 Q40 -100 32 -104 Q40 -126 24 -142Z" fill="${L.hair}" stroke="${O}" stroke-width="2"/><path d="M22 -156 l10 -6 l2 10z M30 -150 l10 4 l-6 8z" fill="${C.shu}" stroke="${O}" stroke-width="1.5"/>`;
  if (k === 'ken') return `<path d="M-30 -130 L-36 -144 L-27 -145 L-30 -162 L-15 -157 L-12 -175 L0 -162 L10 -177 L14 -160 L29 -167 L27 -151 L36 -146 L30 -130 L24 -141 L17 -133 L11 -147 L3 -136 L-5 -149 L-12 -136 L-20 -147Z" fill="${L.hair}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>${hl('M-14 -164 Q0 -170 14 -164')}`;
  if (k === 'hana') return `<path d="M-29 -126 Q-31 -166 0 -166 Q31 -166 29 -126 Q26 -150 8 -152 Q0 -146 -8 -152 Q-26 -150 -29 -126Z" fill="${L.hair}" stroke="${O}" stroke-width="2"/>${hl('M-16 -158 Q-4 -163 10 -159')}
    <g fill="none" stroke="#6a4a2a" stroke-width="2"><rect x="-18" y="-136" width="15" height="12" rx="5"/><rect x="3" y="-136" width="15" height="12" rx="5"/><path d="M-3 -131h6M-18 -131 l-9 -3M18 -131 l9 -3"/></g>`;
  if (k === 'tanaka') return `<path d="M-32 -118 Q-40 -150 -24 -166 Q0 -182 24 -166 Q40 -150 32 -118 Q28 -140 16 -147 Q8 -140 0 -146 Q-8 -140 -16 -147 Q-28 -140 -32 -118Z" fill="${L.hair}" stroke="${O}" stroke-width="2"/>
    ${[[-24,-156],[-10,-166],[6,-166],[22,-156],[-30,-138],[30,-138]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="2"/>`).join('')}`;
  if (k === 'tourist' || k === 'miller') return `<path d="M-29 -130 Q-31 -164 0 -165 Q31 -164 29 -130 L22 -146 L12 -138 L2 -150 L-8 -139 L-18 -148Z" fill="${L.hair}" stroke="${O}" stroke-width="2"/>
    <path d="M-38 -156 Q0 -150 38 -156 Q40 -162 30 -162 L24 -184 Q0 -192 -24 -184 L-30 -162 Q-40 -162 -38 -156Z" fill="#2f7d4f" stroke="${O}" stroke-width="2"/><path d="M-26 -166 H26" stroke="#c9a54a" stroke-width="4"/>`;
  return `<path d="M-29 -128 Q-31 -166 0 -167 Q31 -166 29 -128 Q22 -146 8 -148 Q-6 -142 -18 -148 Q-26 -142 -29 -128Z" fill="${L.hair}" stroke="${O}" stroke-width="2"/>`;
}

fig = function(k, x, y, s = 1, o = {}){
  const L = LOOK[k] || LOOK.passant, f = o.flip ? -1 : 1, arms = o.arms || 'down';
  const sh = L.topS, tp = L.top;
  let aL, aR;
  if (arms === 'wave') aL = limb('M-22 -92 Q-46 -112 -42 -140', tp) + hand(-42, -144);
  else if (arms === 'carry') aL = limb('M-22 -92 Q-30 -70 -12 -64', sh) + hand(-10, -64);
  else aL = limb('M-22 -92 Q-32 -66 -28 -46', sh) + hand(-28, -42);
  if (arms === 'hold' || arms === 'carry') aR = limb('M22 -92 Q32 -70 12 -64', tp) + hand(10, -64);
  else if (arms === 'point') aR = limb('M22 -92 Q46 -102 60 -110', tp) + hand(64, -112);
  else if (arms === 'think') aR = limb('M22 -92 Q34 -80 12 -112', tp) + hand(10, -114);
  else aR = limb('M22 -92 Q32 -66 28 -46', tp) + hand(28, -42);
  let legs;
  if (k === 'yui') legs = `<rect x="-15" y="-34" width="11" height="32" fill="${C.skin}" stroke="${O}" stroke-width="2"/><rect x="4" y="-34" width="11" height="32" fill="${C.skin}" stroke="${O}" stroke-width="2"/><rect x="-15" y="-18" width="11" height="16" fill="#2b3350"/><rect x="4" y="-18" width="11" height="16" fill="#2b3350"/>
    <path d="M-25 -54 L25 -54 L31 -30 L-31 -30Z" fill="#2b3350" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M-15 -54 L-19 -30 M-5 -54 L-6 -30 M5 -54 L6 -30 M15 -54 L19 -30" stroke="#151a2e" stroke-width="1.5"/>`;
  else if (k === 'hana' || k === 'tanaka') legs = `<path d="M-22 -52 L-24 -4 L24 -4 L22 -52Z" fill="${L.bottom}" stroke="${O}" stroke-width="2"/>`;
  else legs = `<rect x="-17" y="-50" width="15" height="48" rx="5" fill="${L.bottom}" stroke="${O}" stroke-width="2"/><rect x="2" y="-50" width="15" height="48" rx="5" fill="${L.bottom}" stroke="${O}" stroke-width="2"/>`;
  const extra = k === 'ken' ? `<path d="M0 -102 V-50" stroke="${O}" stroke-width="1.5"/>${[-92,-80,-68,-56].map(v => `<circle cx="0" cy="${v}" r="2.4" fill="#e2bf5a"/>`).join('')}<path d="M-9 -104 L0 -96 L9 -104" fill="none" stroke="#3a3f5a" stroke-width="5"/>`
    : k === 'yui' ? `<path d="M-15 -104 L0 -84 L15 -104 L9 -106 L0 -96 L-9 -106Z" fill="#fff" stroke="${O}" stroke-width="1.5"/><path d="M-5 -90 L0 -80 L5 -90Z" fill="#1d3461"/>`
    : k === 'hana' ? `<path d="M-13 -104 L4 -60 M13 -104 L-4 -76" stroke="#e9e4d8" stroke-width="4" fill="none"/><rect x="-26" y="-66" width="52" height="11" fill="#c99a3a" stroke="${O}" stroke-width="1.5"/>`
    : k === 'tanaka' ? `<path d="M-8 -104 L0 -94 L8 -104" stroke="#fff" stroke-width="3" fill="none"/>${[-88,-76,-64].map(v => `<circle cx="4" cy="${v}" r="2" fill="#e9e4d8"/>`).join('')}`
    : '';
  return `<g transform="translate(${x} ${y}) scale(${f * s * L.h} ${s * L.h})">${shadow(0, 0, 30)}
    ${legs}<rect x="-20" y="-7" width="18" height="8" rx="3" fill="#2a2228"/><rect x="2" y="-7" width="18" height="8" rx="3" fill="#2a2228"/>
    ${o.back || ''}${hairBack(k, L)}
    <path d="M-24 -104 Q0 -112 24 -104 L29 -50 Q0 -44 -29 -50Z" fill="${tp}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M9 -107 Q24 -104 24 -104 L29 -50 Q19 -48 11 -47Z" fill="${sh}" opacity=".5"/>${extra}
    ${aL}${aR}
    <rect x="-6" y="-112" width="12" height="10" fill="${C.skinS}"/>
    <path d="M-27 -138 Q-27 -164 0 -164 Q27 -164 27 -138 Q27 -116 12 -106 Q0 -101 -12 -106 Q-27 -116 -27 -138Z" fill="${C.skin}" stroke="${O}" stroke-width="2"/>
    ${eyes(L)}
    <path d="M1 -121 l-1.5 2.5" stroke="${C.skinS}" stroke-width="1.6" stroke-linecap="round"/>
    ${o.mouth === 'open' ? `<path d="M-5 -114 Q0 -106 5 -114Z" fill="#b5463a" stroke="${O}" stroke-width="1.5"/>` : `<path d="M-4.5 -114 Q0 -110.5 4.5 -114" stroke="${O}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`}
    <ellipse cx="-16" cy="-119" rx="4.5" ry="2.6" fill="#f08f7f" opacity=".45"/><ellipse cx="16" cy="-119" rx="4.5" ry="2.6" fill="#f08f7f" opacity=".45"/>
    ${hairFront(k, L)}${o.front || ''}</g>`;
};

/* Kopf-Bild (Brustbild) für Steckbriefe */
const bust = (k, x, y, s = 1) => `<g><clipPath id="bc${k}${x}"><rect x="${x - 70 * s}" y="${y - 150 * s}" width="${140 * s}" height="${150 * s}" rx="${14 * s}"/></clipPath><g clip-path="url(#bc${k}${x})">${fig(k, x, y + 70 * s, s * 1.4)}</g></g>`;
const panel = (x, y, w, h, c = '#fffaf0') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${c}" stroke="#d9cdb4" stroke-width="2"/>`;
const nameCard = (x, y, t, sub) => `<g data-say="${t}" style="cursor:pointer"><rect x="${x - 62}" y="${y - 18}" width="124" height="${sub ? 52 : 36}" rx="8" fill="#fff" stroke="${C.shu}" stroke-width="2"/>${txt(x, y + 6, t, {s: 17})}${sub ? txt(x, y + 26, sub, {s: 13, c: '#5d6275', w: 500}) : ''}</g>`;
const marker = (x, y, t, c = C.shu) => `<g><circle cx="${x}" cy="${y}" r="22" fill="${c}" stroke="#fff" stroke-width="3"/>${txt(x, y + 6, t, {s: 15, c: '#fff'})}</g>`;

/* Großer Tempelbau (Daibutsuden-artig) in 3D */
function hall3d(x, y, s = 1){
  const W = 300, H = 92, dx = 90, dy = -40;
  const roof = (yy, w, rh, c1) => `<path d="M${-w} ${yy} Q${W / 2} ${yy - 14} ${W + w} ${yy} L${W + w + dx * .5} ${yy - rh + dy * .5} Q${W / 2 + dx * .5} ${yy - rh - 10 + dy * .5} ${-w + dx * .5} ${yy - rh + dy * .5}Z" fill="${c1}" stroke="${O}" stroke-width="2"/>
    <path d="M${-w - 10} ${yy - 8} Q${-w} ${yy + 2} ${-w + 8} ${yy}" stroke="${O}" stroke-width="3" fill="none"/><path d="M${W + w + 10} ${yy - 8} Q${W + w} ${yy + 2} ${W + w - 8} ${yy}" stroke="${O}" stroke-width="3" fill="none"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${shadow(W / 2 + 40, 6, 260, 16)}
    <path d="M-20 0 L${W + 20} 0 L${W + 20 + dx} ${dy} L${dx - 20} ${dy}Z" fill="#cfc8b8" stroke="${O}" stroke-width="1.5"/><rect x="-20" y="0" width="${W + 40}" height="12" fill="#b8b0a0" stroke="${O}" stroke-width="1.5"/>
    ${side(W, 100, dx, dy, `<rect x="0" y="${-H}" width="100" height="${H}" fill="#7a5232" stroke="${O}" stroke-width="1.5"/>${[20, 50, 80].map(u => `<rect x="${u - 4}" y="${-H}" width="8" height="${H}" fill="#5d3d24"/>`).join('')}`)}
    <rect x="0" y="${-H}" width="${W}" height="${H}" fill="#f1ebdc" stroke="${O}" stroke-width="1.5"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${i * 49 - 4}" y="${-H}" width="10" height="${H}" fill="#a8432c" stroke="${O}" stroke-width="1"/>`).join('')}
    ${[1, 3, 5].map(i => `<rect x="${i * 49 + 10}" y="${-H + 30}" width="26" height="${H - 30}" fill="#3a2a20"/>`).join('')}
    <rect x="128" y="${-H + 6}" width="44" height="22" fill="#e2bf5a" stroke="${O}" stroke-width="1"/>
    ${roof(-H, 40, 50, '#4a5168')}
    <rect x="${30 + dx * .4}" y="${-H - 70 + dy * .4}" width="${W - 60}" height="30" fill="#f1ebdc" stroke="${O}" stroke-width="1.5"/>
    ${roof(-H - 44 + dy * .4, 10, 62, '#3b4258')}
    <path d="M${-10 + dx * .5 + 8} ${-H - 106 + dy * .9} Q${W / 2 + dx * .5} ${-H - 112 + dy * .9} ${W + 10 + dx * .5 - 8} ${-H - 106 + dy * .9}" stroke="${O}" stroke-width="8" stroke-linecap="round"/>
    <path d="M${dx * .5 - 2} ${-H - 106 + dy * .9} q-6 -18 8 -22 l2 18Z M${W + dx * .5 + 2} ${-H - 106 + dy * .9} q6 -18 -8 -22 l-2 18Z" fill="#e2bf5a" stroke="${O}" stroke-width="1.5"/>
  </g>`;
}
function sunset(w, h, id){ return `<defs>${grad(id, '#f3b98a', '#fdf0dc')}</defs><rect width="${w}" height="${h}" fill="url(#${id})"/><circle cx="${w * .78}" cy="${h * .28}" r="34" fill="#fff4d6" opacity=".9"/>`; }
function cloud(x, y, s = 1){ return `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".8"><ellipse cx="0" cy="0" rx="40" ry="12"/><ellipse cx="-14" cy="-8" rx="18" ry="12"/><ellipse cx="12" cy="-10" rx="20" ry="14"/></g>`; }
function sword(x, y, s = 1, r = -6){ return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0 Q70 -8 140 -2" stroke="#1a1a1e" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="-34" y="-5" width="34" height="10" rx="3" fill="#5a2a20" stroke="${O}" stroke-width="1.5"/>${[-28,-20,-12].map(v => `<path d="M${v} -5 l4 10" stroke="#e2bf5a" stroke-width="2"/>`).join('')}<ellipse cx="2" cy="0" rx="4" ry="10" fill="#c99a3a" stroke="${O}" stroke-width="1.5"/></g>`; }
function key(x, y, s = 1){ return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="0" r="9" fill="none" stroke="#c99a3a" stroke-width="5"/><path d="M9 0 H36 M28 0 V8 M34 0 V6" stroke="#c99a3a" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="0" r="18" fill="#ffe7a0" opacity=".35"/></g>`; }
function scroll(x, y, s = 1){ return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="-10" width="70" height="20" rx="4" fill="#efe3c4" stroke="${O}" stroke-width="1.5"/><rect x="-6" y="-12" width="8" height="24" rx="3" fill="#5a2a20"/><rect x="68" y="-12" width="8" height="24" rx="3" fill="#5a2a20"/><path d="M8 -3 H60 M8 3 H52" stroke="#8a7a5a" stroke-width="1.5"/></g>`; }
function kimonoHeld(){ return `<g transform="translate(0 -60)"><path d="M-30 -36 L30 -36 L36 -8 L22 -6 L22 40 L-22 40 L-22 -6 L-36 -8Z" fill="#2c4a7a" stroke="${O}" stroke-width="2"/><path d="M0 -36 L-8 -8 L0 40 L8 -8Z" fill="#1d3461"/>${[[-14,-20],[12,4],[-10,24]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="#f2c9d3"/>`).join('')}<rect x="-22" y="0" width="44" height="8" fill="#c99a3a"/></g>`; }
const heldBook = `<g transform="translate(-2 -62)"><rect x="-20" y="-16" width="40" height="28" rx="2" fill="#7a2a20" stroke="${O}" stroke-width="2"/><rect x="-16" y="-12" width="14" height="20" fill="#f6efe0"/></g>`;
const heldBox = `<g transform="translate(0 -60)"><rect x="-30" y="-18" width="60" height="36" fill="${C.wood}" stroke="${O}" stroke-width="2"/><rect x="-34" y="-24" width="68" height="10" rx="2" fill="${C.woodL}" stroke="${O}" stroke-width="2"/><rect x="-7" y="-6" width="14" height="10" fill="${C.gold}"/></g>`;
const heldPhoto = `<g transform="translate(0 -64)"><rect x="-17" y="-22" width="34" height="42" fill="#5d3d24" stroke="${O}" stroke-width="2"/><rect x="-13" y="-18" width="26" height="34" fill="#d7d1c3"/><circle cx="0" cy="-6" r="6" fill="#8c857a"/><path d="M-10 16 Q0 -2 10 16Z" fill="#8c857a"/></g>`;

/* ---------- Themenkreis 1: Auftaktbild ---------- */
A.themenkreis_1 = () => svg(800, 420, `${sunset(800, 420, 'tk1s')}${cloud(150, 70, 1.2)}${cloud(470, 50, .9)}${mountains(800, 230)}
  ${pagoda(110, 270, 1.15, '#7b6a7a')}
  ${hall3d(250, 300, .95)}
  <rect y="300" width="800" height="120" fill="#c9cf9f"/><path d="M0 300 Q400 284 800 300" fill="none" stroke="#b5bb8a" stroke-width="3"/>
  ${pine(70, 360, .9)}${pine(740, 350, 1)}
  ${house3d(560, 330, .5)}
  ${lantern(230, 380, .9)}${lantern(590, 384, .9)}
  <path d="M260 420 L360 330 L440 330 L560 420Z" fill="#e3d9bf"/>
  ${deer(330, 400, .9, 1)}${deer(470, 390, .75, -1)}${deer(540, 410, .85, 1)}
  ${fig('yui', 410, 412, .85, {arms: 'wave'})}${suitcase(440, 412)}
  <g><rect x="18" y="18" width="250" height="64" rx="10" fill="#fffaf0" opacity=".92" stroke="${C.shu}" stroke-width="2"/>${txt(143, 46, 'ならへ ようこそ', {s: 22, c: C.shu})}${txt(143, 70, 'Willkommen in Nara', {s: 13, c: '#5d6275', w: 500})}</g>`,
  'Nara am Abend: eine Pagode, die große Halle des Tōdai-ji, Hirsche auf dem Weg, Steinlaternen und alte Holzhäuser. Yui kommt mit ihrem Koffer an.');

/* ---------- Themenkreis 1: Wörter im Bild ---------- */
A.wortbild_tk1 = () => svg(800, 520, `${daySky(800, 520, 'wbs')}${cloud(620, 60)}${mountains(800, 210)}
  <rect y="250" width="800" height="270" fill="#bfd0a2"/>
  ${house3d(40, 330, .78)}${kura3d(470, 300, .62)}${pine(700, 330, .9)}
  ${stones(330, 430)}
  <g transform="translate(380 470)">${shadow(36, 0, 50, 6)}<rect x="0" y="-40" width="74" height="40" fill="${C.wood}" stroke="${O}" stroke-width="2"/><rect x="-4" y="-48" width="82" height="10" rx="2" fill="${C.woodL}" stroke="${O}" stroke-width="2"/></g>
  ${cat(418, 422, .75)}
  ${fig('hana', 250, 470, 1, {arms: 'wave'})}${fig('yui', 320, 478, 1.02, {flip: true})}
  ${fig('tanaka', 120, 476, .95)}${fig('ken', 600, 486, 1.02, {flip: true, arms: 'wave'})}
  ${tag(110, 190, 'いえ', 'ie', 150, 260)}${tag(560, 150, 'くら', 'kura', 560, 220)}
  ${tag(700, 430, 'にわ', 'niwa', 650, 410)}${tag(470, 360, 'ねこ', 'neko', 420, 392)}${tag(480, 490, 'はこ', 'hako', 440, 455)}
  ${tag(185, 262, 'はな', 'Hana', 240, 330, {c: C.ai})}${tag(370, 262, 'ゆい', 'Yui', 326, 330, {c: C.ai})}
  ${tag(80, 380, 'たなかさん', 'Tanaka-san', 112, 400, {c: C.ai})}${tag(690, 270, 'けん', 'Ken', 604, 336, {c: C.ai})}`,
  'Hanas Haus mit Garten: links das Wohnhaus, rechts das weiße Lagerhaus, davor eine Kiste mit einer Katze. Hana, Yui, Frau Tanaka und Ken stehen im Garten. Die Wörter stehen als Schilder an den Dingen.');

/* ---------- L01 Einführung: am Bahnhof ---------- */
A.einfuehrung_L01 = () => svg(800, 460, `${daySky(800, 460, 'e1s')}${mountains(800, 230)}
  <rect y="270" width="800" height="190" fill="#d9d1bd"/><path d="M0 320 H800" stroke="#c7bea8" stroke-width="2"/>
  ${station3d(20, 300, .85)}
  ${fig('yui', 330, 440, 1.25, {arms: 'wave', mouth: 'open'})}${suitcase(370, 440)}
  ${fig('hana', 200, 444, 1.2, {flip: true})}${fig('tanaka', 90, 446, 1.15, {flip: true})}
  ${fig('miller', 610, 442, 1.2, {flip: true, arms: 'point', back: `<rect x="-30" y="-108" width="60" height="62" rx="12" fill="#5a6f3a" stroke="${O}" stroke-width="2"/>`})}
  ${bubble(400, 150, 'わたしは ゆいです。', 340, 230)}
  ${bubble(190, 110, 'ゆいの おばあちゃんです。', 200, 216)}
  ${bubble(620, 150, 'にほんじんじゃ ありません。', 615, 210)}
  ${nameCard(90, 226, 'たなかさん', 'せんせい')}${nameCard(726, 330, 'ミラーさん', 'ドイツじん')}`,
  'Am Bahnhof Nara: Yui winkt und sagt „わたしは ゆいです", Hana sagt „ゆいの おばあちゃんです", daneben Frau Tanaka, eine Lehrerin. Rechts Herr Miller aus Deutschland: „にほんじんじゃ ありません".');

/* ---------- L01 Übung a: Steckbriefe ---------- */
A.personen_L01 = () => svg(800, 270, `<rect width="800" height="270" fill="#fbf4e6"/>
  ${[['yui', 'ゆい', 'こうこうせい'], ['hana', 'はなさん', 'おばあちゃん'], ['tanaka', 'たなかさん', 'せんせい'], ['miller', 'ミラーさん', 'ドイツじん']].map(([k, n, w], i) => {
    const x = 105 + i * 197;
    return `${panel(x - 88, 14, 176, 242)}<rect x="${x - 70}" y="30" width="140" height="150" rx="14" fill="${['#f9d9cf', '#dbe3f3', '#d7ead9', '#f4e6c2'][i]}"/>${bust(k, x, 180, 1)}
      ${txt(x - 74, 52, String(i === 0 ? '例' : i), {s: 15, c: C.shu, a: 'start'})}${nameCard(x, 206, n, w)}`; }).join('')}`,
  'Vier Steckbriefe: Yui, Schülerin (こうこうせい); Hana, Oma (おばあちゃん); Frau Tanaka, Lehrerin (せんせい); Herr Miller, Deutscher (ドイツじん). Das erste Bild ist das Beispiel.');

/* ---------- L02 Einführung: これ・それ・あれ ---------- */
A.einfuehrung_L02 = () => svg(800, 460, `${room3d(800, 460)}
  ${sword(560, 150, .9)}${marker(690, 120, 'あれ', C.ai)}
  <path d="M300 300 Q400 230 600 160" stroke="${C.ai}" stroke-width="2" stroke-dasharray="6 6" fill="none"/>
  ${fig('yui', 250, 430, 1.35, {arms: 'carry', front: heldBox})}${marker(170, 270, 'これ')}
  ${fig('hana', 470, 436, 1.3, {flip: true, arms: 'carry', front: heldPhoto})}${marker(540, 290, 'それ', '#2f7d4f')}
  ${bubble(470, 46, 'これは はこです。', 470, 46)}${bubble(470, 94, 'それは しゃしんです。', 470, 94)}${bubble(470, 142, 'あれは かたなです。', 300, 205)}`,
  'Im Lagerhaus: Yui hält eine Kiste (これ, bei mir), Hana hält ein Foto (それ, bei dir), hinten an der Wand hängt ein Schwert (あれ, weit weg von beiden).');

/* ---------- L02 Übung a: drei Bilder ---------- */
A.dinge_L02 = () => svg(800, 270, `<rect width="800" height="270" fill="#fbf4e6"/>
  ${[0, 1, 2].map(i => `${panel(14 + i * 262, 14, 248, 242)}${txt(34 + i * 262, 44, String(i + 1), {s: 18, c: C.shu})}`).join('')}
  <g><clipPath id="dp1"><rect x="14" y="14" width="248" height="242" rx="16"/></clipPath><g clip-path="url(#dp1)">${fig('yui', 130, 300, 1.25, {arms: 'carry', front: heldBook})}</g></g>
  <g><clipPath id="dp2"><rect x="276" y="14" width="248" height="242" rx="16"/></clipPath><g clip-path="url(#dp2)">${fig('yui', 330, 300, 1.15, {arms: 'point'})}${fig('hana', 450, 268, 1.05, {flip: true, arms: 'carry', front: kimonoHeld()})}</g></g>
  <g><clipPath id="dp3"><rect x="538" y="14" width="248" height="242" rx="16"/></clipPath><g clip-path="url(#dp3)"><rect x="538" y="14" width="248" height="242" fill="#e8e2d2"/>${sword(660, 50, .7)}${fig('yui', 590, 310, 1.15, {arms: 'point'})}</g></g>
  ${bubble(150, 56, '（　）は…', 140, 100)}${bubble(360, 56, '（　）は…', 340, 100)}${bubble(700, 110, '（　）は…', 625, 140)}`,
  'Drei Bilder: 1. Yui hält selbst ein Buch. 2. Yui zeigt auf den Kimono, den Hana hält. 3. Yui zeigt auf ein Schwert weit weg an der Wand.');

/* ---------- L03 Einführung: Wo ist die Katze? ---------- */
A.einfuehrung_L03 = () => svg(800, 460, `${room3d(800, 460)}
  <g transform="translate(330 380)">${shadow(70, 0, 100, 10)}<rect x="0" y="-80" width="140" height="80" fill="${C.wood}" stroke="${O}" stroke-width="2"/><rect x="118" y="-80" width="22" height="80" fill="${C.woodD}" opacity=".5"/><rect x="-6" y="-92" width="152" height="14" rx="2" fill="${C.woodL}" stroke="${O}" stroke-width="2"/><rect x="60" y="-56" width="20" height="16" rx="2" fill="${C.gold}"/></g>
  ${cat(400, 290, 1.1)}${key(350, 392, .8)}
  <g transform="translate(560 300)"><rect x="0" y="-8" width="150" height="10" fill="#5d3d24"/>${scroll(10, -20, .8)}<g transform="translate(90 -26)"><rect width="40" height="18" rx="4" fill="#3a3a40" stroke="${O}" stroke-width="1.5"/><rect x="6" y="4" width="20" height="10" rx="3" fill="#1a1a1e"/></g><path d="M134 -8 L140 -48" stroke="#3e2816" stroke-width="4"/><path d="M138 -48 l4 -8 l2 8z" fill="#1a1a1e"/></g>
  ${fig('ken', 180, 430, 1.3, {arms: 'point', mouth: 'open'})}${fig('yui', 660, 440, 1.3, {flip: true, arms: 'think'})}
  ${bubble(210, 110, 'ねこが います！', 190, 220)}${bubble(600, 140, 'かぎは どこ…？', 650, 240)}
  ${tag(520, 220, 'うえ', 'ue', 420, 260, {c: C.ai})}${tag(250, 400, 'した', 'shita', 340, 392, {c: C.ai})}`,
  'Im Lagerhaus: Auf der Kiste sitzt die Katze (うえ), unter der Kiste liegt der Schlüssel (した). Ken zeigt auf die Katze und ruft „ねこが います!". Yui überlegt, wo der Schlüssel ist. Auf dem Regal liegen Schriftrolle, Reibstein und Pinsel.');
