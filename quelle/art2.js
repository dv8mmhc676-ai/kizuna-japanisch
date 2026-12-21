/* ===== Teil 2: detaillierte Szenen, Gebäude in 3D, Vokabelbilder ===== */
LOOK.tourist = {top:'#e0a526', topS:'#b7841b', bottom:'#3c5a7a', hair:'#d9b36a', h:1.06};
LOOK.passant = {top:'#7d8aa3', topS:'#66718a', bottom:'#4a4f5e', hair:'#3a3236', h:1};
const _hairFor = hairFor;
hairFor = (k, L) => k === 'tourist' ? `<path d="M-23 -124 Q-26 -156 0 -156 Q26 -156 23 -124 Q14 -146 -4 -140 Q-16 -136 -23 -124Z" fill="${L.hair}"/><path d="M-26 -136 Q0 -170 26 -136 Q0 -150 -26 -136Z" fill="#2f7d4f"/><rect x="-30" y="-140" width="60" height="6" rx="3" fill="#2f7d4f"/>`
  : k === 'passant' ? `<path d="M-23 -126 Q-24 -156 0 -157 Q24 -156 23 -126 Q12 -142 0 -140 Q-12 -142 -23 -126Z" fill="${L.hair}"/>` : _hairFor(k, L);

/* Schräge Seitenfläche: zeichnet Inhalt in (u,v) mit u = 0..D nach hinten */
const side = (x0, D, dx, dy, inner) => `<g transform="matrix(${dx / D} ${dy / D} 0 1 ${x0} 0)">${inner}</g>`;
const grad = (id, a, b, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const tileLines = (x0, x1, y0, y1, n, c = '#ffffff', o = .12) => Array.from({length: n}, (_, i) => { const t = (i + .5) / n; return `<path d="M${x0 + (x1 - x0) * t} ${y0} L${x0 + (x1 - x0) * t} ${y1}" stroke="${c}" stroke-opacity="${o}" stroke-width="2"/>`; }).join('');

/* Lagerhaus (kura) in 3D: Front lang, rechte Giebelseite sichtbar */
function kura3d(x, y, s = 1, o = {}){
  const W = 230, H = 150, D = 120, dx = 78, dy = -46, RH = 66;
  const namako = (w, h) => Array.from({length: Math.ceil(w / 26)}, (_, i) => Array.from({length: Math.ceil(h / 26)}, (_, j) => `<rect x="${i * 26 + 3}" y="${j * 26 + 3}" width="20" height="20" fill="#3a4362"/><path d="M${i * 26 + 3} ${j * 26 + 13}h20M${i * 26 + 13} ${j * 26 + 3}v20" stroke="#f4f1e8" stroke-width="3"/>`).join('')).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <defs>${grad('kf', '#fbf9f2', '#e6e2d6')}${grad('ks', '#d6d3c8', '#bdb9ad')}${grad('kr', '#3a4262', '#1e2440')}</defs>
    <path d="M-10 2 L${W} 2 L${W + dx} ${dy + 2} L${W + dx + 34} ${dy + 14} L${W + 30} 16 L10 16Z" fill="#0b1630" opacity=".1"/>
    <!-- Front -->
    <rect x="0" y="${-H}" width="${W}" height="${H}" fill="url(#kf)"/>
    <g transform="translate(0 ${-52})"><clipPath id="kn1"><rect width="${W}" height="52"/></clipPath><g clip-path="url(#kn1)">${namako(W, 52)}</g></g>
    <rect x="0" y="-56" width="${W}" height="6" fill="#d2cec2"/>
    <rect x="0" y="${-H}" width="${W}" height="10" fill="#e9e5d9"/>
    <!-- Seite (Giebel) -->
    ${side(W, D, dx, dy, `<rect x="0" y="${-H}" width="${D}" height="${H}" fill="url(#ks)"/><g transform="translate(0 -52)"><clipPath id="kn2"><rect width="${D}" height="52"/></clipPath><g clip-path="url(#kn2)" opacity=".85">${namako(D, 52)}</g></g><rect x="0" y="-56" width="${D}" height="6" fill="#b3afa3"/>
      <rect x="${D / 2 - 16}" y="${-H + 22}" width="32" height="28" fill="#2a2f45"/><path d="M${D / 2 - 8} ${-H + 22}v28M${D / 2} ${-H + 22}v28M${D / 2 + 8} ${-H + 22}v28" stroke="#8b8f9c" stroke-width="2"/>`)}
    <path d="M${W} ${-H} L${W + dx / 2} ${-H - RH + dy / 2} L${W + dx} ${-H + dy}Z" fill="#cfcbbf"/>
    <!-- Dach -->
    <path d="M-16 ${-H + 6} L${W + 16} ${-H + 6} L${W + 16 + dx / 2} ${-H - RH + dy / 2} L${-16 + dx / 2} ${-H - RH + dy / 2}Z" fill="url(#kr)"/>
    ${Array.from({length: 22}, (_, i) => { const t = (i + .5) / 22, x0 = -16 + (W + 32) * t; return `<path d="M${x0} ${-H + 6} L${x0 + dx / 2} ${-H - RH + dy / 2}" stroke="#fff" stroke-opacity=".1" stroke-width="2.5"/>`; }).join('')}
    <path d="M-16 ${-H + 6} L${W + 16} ${-H + 6}" stroke="#14182b" stroke-width="7" stroke-linecap="round"/>
    <path d="M${W + 16} ${-H + 6} L${W + 16 + dx / 2} ${-H - RH + dy / 2} L${W + dx + 6} ${-H + 4 + dy}" stroke="#14182b" stroke-width="9" fill="none" stroke-linejoin="round"/>
    <path d="M${-16 + dx / 2} ${-H - RH + dy / 2} L${W + 16 + dx / 2} ${-H - RH + dy / 2}" stroke="#2a3150" stroke-width="12" stroke-linecap="round"/>
    <path d="M${-22 + dx / 2} ${-H - RH + dy / 2 - 4} q-6 -14 6 -18 l4 14Z M${W + 22 + dx / 2} ${-H - RH + dy / 2 - 4} q6 -14 -6 -18 l-4 14Z" fill="#1a2038"/>
    <!-- Tür und Fenster -->
    <rect x="${W / 2 - 40}" y="-96" width="80" height="96" fill="#cfcbbf"/>
    ${o.open ? `<rect x="${W / 2 - 32}" y="-88" width="64" height="88" fill="#2c231e"/><path d="M${W / 2 - 32} 0 L${W / 2 + 32} 0 L${W / 2 + 70} 40 L${W / 2 - 50} 40Z" fill="#ffd27a" opacity=".25"/>
      <rect x="${W / 2 - 26}" y="-34" width="24" height="20" fill="${C.wood}"/><rect x="${W / 2 + 2}" y="-26" width="22" height="14" fill="${C.woodL}"/><rect x="${W / 2 - 18}" y="-54" width="28" height="18" fill="${C.woodD}"/>
      <path d="M${W / 2 - 32} -88 L${W / 2 - 58} -80 L${W / 2 - 58} 6 L${W / 2 - 32} 0Z" fill="#e9e5d9" stroke="#bdb9ad"/>`
      : `<rect x="${W / 2 - 32}" y="-88" width="32" height="88" fill="#e9e5d9" stroke="#bdb9ad"/><rect x="${W / 2}" y="-88" width="32" height="88" fill="#e9e5d9" stroke="#bdb9ad"/><circle cx="${W / 2 - 6}" cy="-44" r="3" fill="#555"/><circle cx="${W / 2 + 6}" cy="-44" r="3" fill="#555"/>`}
    <rect x="34" y="-128" width="36" height="28" fill="#cfcbbf"/><rect x="38" y="-124" width="28" height="20" fill="${o.night ? '#ffd27a' : '#2a2f45'}"/>
    <rect x="${W - 70}" y="-128" width="36" height="28" fill="#cfcbbf"/><rect x="${W - 66}" y="-124" width="28" height="20" fill="${o.night ? '#ffd27a' : '#2a2f45'}"/>
    <rect x="-6" y="-4" width="${W + 12}" height="8" fill="#8a8578"/>
  </g>`;
}

/* Wohnhaus (machiya-Stil) in 3D */
function house3d(x, y, s = 1){
  const W = 300, H = 120, D = 110, dx = 72, dy = -42, RH = 54;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <defs>${grad('hf', '#7a5232', '#5d3d24')}${grad('hr', '#4a5168', '#2c3147')}</defs>
    <path d="M-10 2 L${W} 2 L${W + dx} ${dy + 2} L${W + dx + 34} ${dy + 14} L${W + 30} 16 L10 16Z" fill="#0b1630" opacity=".1"/>
    <rect x="0" y="${-H}" width="${W}" height="${H}" fill="url(#hf)"/>
    ${Array.from({length: 30}, (_, i) => `<path d="M${i * 10 + 5} ${-H + 10}V-10" stroke="#3e2816" stroke-opacity=".35" stroke-width="2"/>`).join('')}
    <rect x="18" y="-96" width="80" height="62" fill="${C.paper}" stroke="#3e2816" stroke-width="4"/>${[0,1,2].map(i => `<path d="M${38 + i * 20} -96V-34" stroke="#3e2816" stroke-width="1.5"/>`).join('')}<path d="M18 -65H98" stroke="#3e2816" stroke-width="1.5"/>
    <rect x="118" y="-100" width="66" height="100" fill="#2e1f14"/><rect x="122" y="-96" width="29" height="96" fill="${C.paper}" opacity=".9"/><path d="M122 -64h29M122 -32h29" stroke="#3e2816" stroke-width="1.5"/>
    <rect x="202" y="-96" width="80" height="62" fill="${C.paper}" stroke="#3e2816" stroke-width="4"/>${[0,1,2].map(i => `<path d="M${222 + i * 20} -96V-34" stroke="#3e2816" stroke-width="1.5"/>`).join('')}<path d="M202 -65H282" stroke="#3e2816" stroke-width="1.5"/>
    <rect x="112" y="-112" width="78" height="10" fill="#e9dcc3"/>
    <path d="M150 -112 v-2" /><rect x="186" y="-60" width="10" height="16" fill="${C.shu}"/><rect x="186" y="-62" width="10" height="3" fill="#333"/>
    ${side(W, D, dx, dy, `<rect x="0" y="${-H}" width="${D}" height="${H}" fill="#4d331f"/><rect x="0" y="${-H}" width="${D}" height="60" fill="#e9dcc3"/>${Array.from({length: 4}, (_, i) => `<path d="M${i * 28 + 14} -60V0" stroke="#2e1f14" stroke-opacity=".5" stroke-width="2"/>`).join('')}`)}
    <path d="M${W} ${-H} L${W + dx / 2} ${-H - RH + dy / 2} L${W + dx} ${-H + dy}Z" fill="#e2d4b8"/>
    <path d="M${W + dx / 2 - 8} ${-H - RH + dy / 2 + 14} L${W + dx / 2 + 8} ${-H - RH + dy / 2 + 10}" stroke="#7a5232" stroke-width="3"/>
    <path d="M-22 ${-H + 8} L${W + 22} ${-H + 8} L${W + 22 + dx / 2} ${-H - RH + dy / 2} L${-22 + dx / 2} ${-H - RH + dy / 2}Z" fill="url(#hr)"/>
    ${Array.from({length: 28}, (_, i) => { const x0 = -22 + (W + 44) * (i + .5) / 28; return `<path d="M${x0} ${-H + 8} L${x0 + dx / 2} ${-H - RH + dy / 2}" stroke="#fff" stroke-opacity=".12" stroke-width="3"/>`; }).join('')}
    <path d="M-22 ${-H + 8} L${W + 22} ${-H + 8}" stroke="#1d2133" stroke-width="7" stroke-linecap="round"/>
    <path d="M${W + 22} ${-H + 8} L${W + 22 + dx / 2} ${-H - RH + dy / 2} L${W + dx + 6} ${-H + 6 + dy}" stroke="#1d2133" stroke-width="8" fill="none" stroke-linejoin="round"/>
    <path d="M${-22 + dx / 2} ${-H - RH + dy / 2} L${W + 22 + dx / 2} ${-H - RH + dy / 2}" stroke="#3b4258" stroke-width="11" stroke-linecap="round"/>
    <path d="M-12 -40 L${W + 12} -40" stroke="#3b4258" stroke-width="5"/>
    <rect x="-8" y="-6" width="${W + 16}" height="10" fill="#8a8578"/>
  </g>`;
}

/* Bahnhof Nara (klein, modern) */
function station3d(x, y, s = 1){
  const W = 240, H = 110, D = 90, dx = 60, dy = -34;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-10 4 L${W + dx + 20} ${dy + 4} L${W + dx + 50} 16 L0 22Z" fill="#0b1630" opacity=".12"/>
    <rect x="0" y="${-H}" width="${W}" height="${H}" fill="#e7e3da"/>
    ${[0,1,2,3].map(i => `<rect x="${16 + i * 56}" y="-80" width="44" height="80" fill="#9fc4dc"/><path d="M${16 + i * 56} -80l44 30" stroke="#fff" stroke-opacity=".5" stroke-width="6"/>`).join('')}
    <rect x="0" y="${-H}" width="${W}" height="22" fill="${C.ai}"/>${txt(W / 2, -H + 16, 'なら えき', {s: 15, c: '#fff'})}
    ${side(W, D, dx, dy, `<rect x="0" y="${-H}" width="${D}" height="${H}" fill="#c9c4b8"/><rect x="0" y="${-H}" width="${D}" height="22" fill="#14264a"/><rect x="20" y="-80" width="50" height="40" fill="#7fa7c0"/>`)}
    <path d="M-10 ${-H} L${W + 10} ${-H} L${W + 10 + dx} ${-H + dy} L${-10 + dx} ${-H + dy}Z" fill="#5a6278"/>
    <rect x="-14" y="-38" width="${W + 28}" height="6" fill="#5a6278"/>
  </g>`;
}

/* Vokabel-Schild mit Linie zum Gegenstand; antippen = vorlesen */
function tag(x, y, kana, ro, ax, ay, o = {}){
  const w = Math.max(kana.length * 17, ro.length * 7.4) + 22, h = 46;
  const lx = Math.max(x - w / 2, Math.min(ax, x + w / 2)), ly = ay < y ? y - h / 2 : y + h / 2;
  return `<g class="vtag" data-say="${kana.replace(/[～~]/g, '')}" style="cursor:pointer">${ax != null ? `<path d="M${lx} ${ly} L${ax} ${ay}" stroke="${o.c || C.shu}" stroke-width="2"/><circle cx="${ax}" cy="${ay}" r="4" fill="${o.c || C.shu}" stroke="#fff" stroke-width="1.5"/>` : ''}
    <rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="12" fill="#fff" stroke="${o.c || C.shu}" stroke-width="2"/>
    ${txt(x, y + 2, kana, {s: 18, c: C.ink})}<text class="sro" x="${x}" y="${y + 18}" font-size="12" font-style="italic" fill="#5d6275" text-anchor="middle" font-family="'Zen Kaku Gothic New',sans-serif">${ro}</text></g>`;
}
function bubble(x, y, t, tx, ty, o = {}){
  const w = t.length * 17 + 28, h = 40;
  return `<g data-say="${t}" style="cursor:pointer"><path d="M${x - w / 2 + 14} ${y - h / 2} h${w - 28} a14 14 0 0 1 14 14 v${h - 28} a14 14 0 0 1 -14 14 H${(x + tx) / 2 + 8} L${tx} ${ty} L${(x + tx) / 2 - 6} ${y + h / 2} H${x - w / 2 + 14} a14 14 0 0 1 -14 -14 v${-(h - 28)} a14 14 0 0 1 14 -14Z" fill="${o.bg || '#fff'}" stroke="#c9c4b8" stroke-width="1.5"/>
    ${txt(x, y + 6, t, {s: 17, w: 500})}</g>`;
}
const nightSky = (w, h) => `<defs>${grad('ns', '#0b1733', '#2d4b83')}</defs><rect width="${w}" height="${h}" fill="url(#ns)"/>`;
const daySky = (w, h, id = 'ds', a = '#bcd8ee', b = '#f7efe0') => `<defs>${grad(id, a, b)}</defs><rect width="${w}" height="${h}" fill="url(#${id})"/>`;
const mountains = (w, y) => `<path d="M0 ${y} C90 ${y - 70} 170 ${y - 80} 260 ${y - 40} S420 ${y - 90} 520 ${y - 50} S700 ${y - 70} ${w} ${y - 30} V${y + 60} H0Z" fill="#9fb8c9" opacity=".55"/><path d="M0 ${y + 20} C140 ${y - 20} 260 ${y - 10} 380 ${y - 30} S620 ${y} ${w} ${y - 14} V${y + 80} H0Z" fill="#87a88f" opacity=".6"/>`;
function pagoda(x, y, s = 1, c = '#6d7f93'){
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}">${[0,1,2,3,4].map(i => { const w = 70 - i * 9, yy = -i * 34; return `<rect x="${-w / 2 + 12}" y="${yy - 24}" width="${w - 24}" height="22"/><path d="M${-w / 2 - 6} ${yy - 20} Q0 ${yy - 34} ${w / 2 + 6} ${yy - 20} L${w / 2 - 6} ${yy - 32} Q0 ${yy - 42} ${-w / 2 + 6} ${yy - 32}Z"/>`; }).join('')}<rect x="-2" y="-210" width="4" height="44"/></g>`;
}
function lantern(x, y, s = 1){
  return `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 0, 18)}<rect x="-6" y="-50" width="12" height="50" fill="#a7a49c"/><rect x="-16" y="-58" width="32" height="10" fill="#bdbab2"/><rect x="-12" y="-80" width="24" height="22" fill="#c9c6be"/><rect x="-6" y="-74" width="12" height="10" fill="#ffd27a" opacity=".7"/><path d="M-22 -80 L0 -98 L22 -80Z" fill="#8f8c84"/></g>`;
}
function stones(x, y){ return `<g fill="#b9b5aa">${[[0,0,16],[30,6,12],[54,2,14],[80,8,10]].map(([a, b, r]) => `<ellipse cx="${x + a}" cy="${y + b}" rx="${r}" ry="${r * .45}"/>`).join('')}</g>`; }
function pine(x, y, s = 1){
  return `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 0, 46)}<path d="M-6 0 Q-14 -50 6 -90 Q22 -120 8 -150 L16 -150 Q32 -118 16 -86 Q2 -50 8 0Z" fill="#6b4a2e"/>
    ${[[-40, -120, 50], [30, -96, 44], [-10, -160, 40], [40, -150, 30]].map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r * .38}" fill="#3f6b3a"/><ellipse cx="${a - 6}" cy="${b - 5}" rx="${r * .7}" ry="${r * .22}" fill="#5f8f52"/>`).join('')}</g>`;
}
function wall3d(x, y, w){
  return `<g transform="translate(${x} ${y})"><rect x="0" y="-60" width="${w}" height="60" fill="#e9e1cf"/><rect x="0" y="-16" width="${w}" height="16" fill="#9a9488"/><path d="M-6 -60 L${w + 6} -60 L${w - 6} -74 L6 -74Z" fill="#3b4258"/></g>`;
}
function suitcase(x, y){ return `<g transform="translate(${x} ${y})"><rect x="0" y="-56" width="42" height="56" rx="6" fill="#3a8fb7"/><rect x="36" y="-56" width="6" height="56" rx="3" fill="#2a6c8c"/><rect x="12" y="-68" width="18" height="14" rx="4" fill="none" stroke="#2a6c8c" stroke-width="4"/><circle cx="8" cy="0" r="4" fill="#222"/><circle cx="34" cy="0" r="4" fill="#222"/></g>`; }

/* ---------- Lektion 1 ---------- */
A.voc_L01 = () => svg(800, 540, `${daySky(800, 520, 'v1s')}${pagoda(90, 250, .9)}${mountains(800, 270)}
  <rect y="300" width="800" height="240" fill="#d9d1bd"/><path d="M0 360 H800" stroke="#c7bea8" stroke-width="2"/>
  ${station3d(30, 330, 1)}${house3d(520, 318, .62)}
  ${deer(460, 470, .8, -1)}
  ${fig('passant', 360, 360, .8)}
  ${fig('tourist', 740, 470, 1.05, {flip: true, back: `<rect x="-30" y="-104" width="60" height="62" rx="12" fill="#5a6f3a"/><g transform="translate(14 -98)"><rect width="18" height="4" fill="#000"/><rect y="4" width="18" height="4" fill="#dd0000"/><rect y="8" width="18" height="4" fill="#ffce00"/></g>`})}
  ${fig('hana', 300, 480, 1.25, {arms: 'wave'})}
  ${fig('yui', 430, 488, 1.25, {flip: true, front: ''})}${suitcase(470, 486)}
  ${fig('tanaka', 170, 478, 1.15)}
  ${bubble(260, 230, 'こんにちは！', 290, 300)}${bubble(470, 262, 'はじめまして。', 440, 310)}
  ${tag(300, 512, 'おばあちゃん', 'obāchan', 300, 452)}
  ${tag(560, 395, 'まご', 'mago', 440, 380)}${tag(560, 450, 'こうこうせい', 'kōkōsei', 455, 420)}
  ${tag(80, 385, 'せんせい', 'sensei', 160, 360)}${tag(80, 440, 'ともだち', 'tomodachi', 150, 400)}
  ${tag(690, 236, 'ドイツじん', 'doitsujin', 735, 360)}
  ${tag(360, 186, 'ひと', 'hito', 360, 230)}
  ${tag(560, 150, 'いえ', 'ie', 600, 230)}
  ${tag(150, 150, 'なら', 'Nara', 150, 228)}`, 'Ankunft in Nara: Oma Hana begrüßt ihre Enkelin Yui am Bahnhof, daneben Frau Tanaka, ein deutscher Tourist, ein Passant, ein Haus und ein Hirsch. Die Vokabeln stehen an den Personen und Dingen.');
A.lese_L01 = () => svg(800, 460, `${daySky(800, 460, 'l1s', '#f6d8a8', '#fbeedd')}${mountains(800, 240)}
  <rect y="270" width="800" height="190" fill="#cfd7b6"/>
  ${kura3d(560, 300, .55)}${pine(520, 310, .8)}
  ${wall3d(0, 330, 210)}${house3d(160, 360, .95)}
  <g transform="translate(70 360)"><rect x="0" y="-130" width="14" height="130" fill="#5d3d24"/><rect x="100" y="-130" width="14" height="130" fill="#5d3d24"/><path d="M-20 -130 L134 -130 L122 -150 L-8 -150Z" fill="#3b4258"/></g>
  ${stones(300, 410)}${lantern(110, 420, .9)}
  ${fig('yui', 470, 440, 1.15, {arms: 'wave'})}${suitcase(500, 440)}
  ${fig('hana', 600, 446, 1.1, {flip: true})}${fig('tanaka', 700, 448, 1.05, {flip: true})}
  ${txt(400, 32, 'ならの いえ', {s: 20, c: '#7a4a1a'})}`, 'Vor Hanas altem Haus in Nara: Yui mit Koffer begrüßt Oma Hana, daneben Frau Tanaka; im Garten das Lagerhaus und eine Kiefer');

/* ---------- Lektion 2 ---------- */
function room3d(w, h, light = true){
  return `<defs>${grad('rw', '#e8e2d2', '#d4ccb8')}${grad('rf', '#a77a4b', '#7a5532')}${light ? `<radialGradient id="rl" cx=".2" cy=".4" r=".7"><stop offset="0" stop-color="#ffe3a6" stop-opacity=".55"/><stop offset="1" stop-color="#ffe3a6" stop-opacity="0"/></radialGradient>` : ''}</defs>
    <rect width="${w}" height="${h}" fill="#3a2f27"/>
    <path d="M120 40 L${w - 120} 40 L${w - 120} ${h - 170} L120 ${h - 170}Z" fill="url(#rw)"/>
    <path d="M0 0 L120 40 L120 ${h - 170} L0 ${h}Z" fill="#c9c0aa"/><path d="M${w} 0 L${w - 120} 40 L${w - 120} ${h - 170} L${w} ${h}Z" fill="#bfb6a0"/>
    <path d="M0 ${h} L120 ${h - 170} L${w - 120} ${h - 170} L${w} ${h}Z" fill="url(#rf)"/>
    ${Array.from({length: 9}, (_, i) => { const t = i / 8; return `<path d="M${120 + (w - 240) * t} ${h - 170} L${(w) * t} ${h}" stroke="#5e3f23" stroke-opacity=".4" stroke-width="2"/>`; }).join('')}
    ${[60, 140].map(yy => `<path d="M120 ${yy} H${w - 120}" stroke="#5e3f23" stroke-width="10"/>`).join('')}
    ${[220, 400, 580].map(xx => `<path d="M${xx} 40 V${h - 170}" stroke="#5e3f23" stroke-width="12"/>`).join('')}
    <path d="M0 0 L120 40 M${w} 0 L${w - 120} 40" stroke="#5e3f23" stroke-width="10"/>
    <path d="M14 ${h * .3} L90 ${h * .3 + 20} L90 ${h - 140} L14 ${h - 90}Z" fill="#ffe7b0"/>${light ? `<path d="M90 ${h * .3 + 20} L90 ${h - 140} L${w * .55} ${h} L${w * .25} ${h}Z" fill="#ffe7b0" opacity=".25"/><rect width="${w}" height="${h}" fill="url(#rl)"/>` : ''}`;
}
function kimonoRack(x, y){
  return `<g transform="translate(${x} ${y})">${shadow(60, 0, 70)}<path d="M0 0 V-190 M120 0 V-190" stroke="#3e2816" stroke-width="7"/><path d="M-14 -184 H134" stroke="#3e2816" stroke-width="8"/>
    <path d="M-6 -176 L126 -176 L136 -120 L104 -116 L104 -20 L16 -20 L16 -116 L-16 -120Z" fill="#2c4a7a"/><path d="M60 -176 L44 -120 L60 -20 L76 -120Z" fill="#1d3461"/>
    ${[[24,-150],[92,-140],[40,-80],[84,-60],[58,-110]].map(([a, b]) => `<g transform="translate(${a} ${b})" fill="#f2c9d3"><circle r="5"/><circle cx="7" cy="2" r="5"/><circle cx="3" cy="8" r="5"/><circle cx="-4" cy="6" r="5"/><circle cx="-5" cy="-1" r="5"/><circle cx="1" cy="3" r="3" fill="#f6dc7a"/></g>`).join('')}
    <rect x="16" y="-108" width="88" height="14" fill="${C.gold}"/></g>`;
}
function katanaStand(x, y){
  return `<g transform="translate(${x} ${y})">${shadow(50, 0, 60)}<path d="M0 0 L20 -60 L80 -60 L100 0" fill="none" stroke="#2a1a12" stroke-width="8"/>
    <g transform="translate(-6 -70) rotate(-4)"><path d="M0 0 Q60 -6 118 -2" stroke="#1a1a1e" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="-26" y="-5" width="30" height="10" rx="3" fill="#5a2a20"/><rect x="2" y="-8" width="4" height="16" fill="${C.gold}"/></g></g>`;
}
function photo(x, y, s = 1){
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-34" width="52" height="64" fill="#5d3d24"/><rect x="-21" y="-29" width="42" height="54" fill="#d7d1c3"/><circle cx="0" cy="-8" r="10" fill="#9c958a"/><path d="M-16 25 Q0 -2 16 25Z" fill="#6c665d"/><path d="M-8 -16 h16" stroke="#6c665d" stroke-width="4"/></g>`;
}
function books(x, y){ return `<g transform="translate(${x} ${y})">${shadow(30, 0, 40)}${[['#7a2a20', 0, 60], ['#1d3461', -12, 54], ['#5f8f52', -24, 58], ['#c99a3a', -36, 50]].map(([c, yy, w]) => `<rect x="${(60 - w) / 2}" y="${yy - 12}" width="${w}" height="12" rx="2" fill="${c}"/><rect x="${(60 - w) / 2 + 3}" y="${yy - 10}" width="${w - 6}" height="2" fill="#fff" opacity=".4"/>`).join('')}</g>`; }
A.voc_L02 = () => svg(800, 520, `${room3d(800, 520)}
  ${box(560, 380, 110, 70)}${box(580, 310, 80, 56)}${box(40, 430, 90, 60)}
  ${kimonoRack(620, 470)}${books(56, 370)}${katanaStand(150, 492)}
  ${fig('hana', 520, 500, 1.15, {flip: true, arms: 'point'})}
  ${fig('yui', 330, 505, 1.2, {arms: 'hold', front: `<g transform="translate(10 -62)">${photo(0, 0, .7)}</g>`})}
  ${bubble(250, 240, 'これは なんですか。', 330, 330)}${bubble(580, 220, 'それは しゃしんです。', 520, 320)}
  ${tag(705, 90, 'きもの', 'kimono', 680, 220)}${tag(90, 270, 'ほん', 'hon', 86, 340)}${tag(620, 520 - 26, 'はこ', 'hako', 615, 400)}
  ${tag(250, 330, 'かたな', 'katana', 200, 424)}${tag(440, 420, 'しゃしん', 'shashin', 345, 440)}${tag(140, 140, 'くら', 'kura', 150, 200)}
  ${tag(470, 494, 'おじいちゃん', 'ojiichan', 340, 452, {c: C.ai})}`, 'Im Lagerhaus: Kisten, Bücher, ein Schwert auf dem Ständer und ein Kimono. Yui hält ein altes Foto ihres Opas und fragt これは なんですか, Hana antwortet.');
A.lese_L02 = () => svg(800, 460, `${daySky(800, 460, 'l2s')}${mountains(800, 230)}<rect y="262" width="800" height="198" fill="#c9d6b2"/>
  ${pine(90, 330, 1.1)}${kura3d(330, 330, 1.05)}${stones(250, 380)}${lantern(700, 400, 1)}
  ${fig('yui', 160, 440, 1.2, {arms: 'point'})}${fig('hana', 250, 446, 1.15)}
  ${bubble(150, 200, 'あれは なんですか。', 180, 280)}`, 'Im Garten zeigt Yui auf das weiße Lagerhaus und fragt Hana あれは なんですか');

/* ---------- Lektion 3 ---------- */
function desk(x, y){
  return `<g transform="translate(${x} ${y})">${shadow(140, 6, 170, 14)}<path d="M0 -60 L280 -60 L330 -100 L50 -100Z" fill="#8a5a33"/><rect x="0" y="-60" width="280" height="14" fill="#6e4526"/><path d="M280 -60 L330 -100 L330 -86 L280 -46Z" fill="#5c3a20"/>
    <rect x="10" y="-46" width="14" height="46" fill="#5c3a20"/><rect x="256" y="-46" width="14" height="46" fill="#5c3a20"/><rect x="300" y="-80" width="10" height="40" fill="#4a2f1a"/></g>`;
}
A.voc_L03 = () => svg(800, 520, `${room3d(800, 520)}
  <g transform="translate(560 90)"><rect width="140" height="110" fill="#5e3f23"/><rect x="8" y="8" width="124" height="94" fill="#bcd8ee"/><ellipse cx="70" cy="102" rx="70" ry="18" fill="#87a88f"/>${tree(48, 98, .55)}<circle cx="104" cy="30" r="12" fill="#fff6d8"/><path d="M70 8 V102 M8 55 H132" stroke="#5e3f23" stroke-width="5"/></g>
  ${desk(170, 430)}
  <g transform="translate(240 364)"><rect x="0" y="-12" width="70" height="20" rx="6" fill="#3a3d45"/><rect x="6" y="-8" width="58" height="12" rx="4" fill="#1d1f25"/></g>
  <g transform="translate(330 356) rotate(-8)"><rect x="0" y="-36" width="16" height="36" rx="2" fill="#222"/><rect x="3" y="-28" width="10" height="12" fill="${C.gold}"/></g>
  <g transform="translate(372 360) rotate(-70)"><path d="M0 0 L70 0" stroke="#8d6b3a" stroke-width="6" stroke-linecap="round"/><path d="M-14 0 L0 -4 L0 4Z" fill="${C.ink}"/></g>
  <g transform="translate(430 340)"><rect x="0" y="-16" width="110" height="32" rx="4" fill="#efe3c4"/><rect x="-8" y="-18" width="12" height="36" rx="5" fill="#8a5a33"/><rect x="106" y="-18" width="12" height="36" rx="5" fill="#8a5a33"/>${txt(55, 6, 'ほしのけの きろく', {s: 12, c: '#5d3d24', w: 500})}</g>
  <rect x="610" y="432" width="90" height="10" fill="#5c3a20"/><rect x="618" y="442" width="10" height="38" fill="#5c3a20"/><rect x="682" y="442" width="10" height="38" fill="#5c3a20"/>
  ${box(612, 432, 86, 60)}${cat(655, 362, 1)}
  <g transform="translate(640 474)"><circle r="8" fill="none" stroke="${C.gold}" stroke-width="4"/><path d="M8 0 H30 M22 0 v6 M28 0 v6" stroke="${C.gold}" stroke-width="4"/></g>
  ${fig('ken', 110, 500, 1.15, {arms: 'point'})}
  ${tag(150, 250, 'つくえ', 'tsukue', 250, 400)}${tag(240, 300, 'すずり', 'suzuri', 270, 360)}${tag(350, 240, 'すみ', 'sumi', 338, 330)}
  ${tag(420, 190, 'ふで', 'fude', 390, 320)}${tag(480, 270, 'まきもの', 'makimono', 470, 330)}${tag(500, 410, 'なまえ', 'namae', 485, 348)}
  ${tag(560, 260, 'ねこ', 'neko', 650, 330)}${tag(740, 300, 'うえ', 'ue', 670, 375)}${tag(560, 490, 'かぎ', 'kagi', 640, 474)}${tag(750, 470, 'した', 'shita', 690, 470)}
  ${tag(640, 60, 'にわ', 'niwa', 620, 170)}${tag(70, 150, 'けんくん', 'Ken-kun', 104, 336, {c: C.ai})}`, 'Im Lagerhaus: Auf dem Schreibtisch liegen Reibstein, Tuschestab, Pinsel und eine Schriftrolle mit Namen. Die Katze sitzt auf der Kiste, der Schlüssel liegt darunter. Durchs Fenster sieht man den Garten. Ken zeigt darauf.');
A.lese_L03 = () => svg(800, 460, `${room3d(800, 460)}
  ${box(330, 380, 150, 80, true)}
  <g transform="translate(330 296)"><path d="M10 0 Q80 -20 140 -6 L150 -2 Q80 -14 14 6Z" fill="#efe3c4"/></g>
  <g transform="translate(330 420)"><path d="M0 0 L200 0 L230 -24 L30 -24Z" fill="#efe3c4"/><rect x="-10" y="-6" width="16" height="12" rx="5" fill="#8a5a33"/>${txt(116, -7, '…むかし むかし…', {s: 13, c: '#5d3d24', w: 500})}</g>
  ${cat(640, 260, 1)}<path d="M600 300 q20 -40 40 -46" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none" stroke-dasharray="4 6"/>
  ${fig('yui', 270, 440, 1.15, {arms: 'hold'})}${fig('ken', 600, 446, 1.15, {flip: true, arms: 'point'})}
  ${fig('hana', 70, 420, .95)}
  ${bubble(560, 150, 'ほしのけの きろく…？', 600, 270)}`, 'Die Kiste ist offen: Yui und Ken entrollen die alte Schriftrolle „Familienchronik der Hoshino". Die Katze springt davon, Hana steht im Licht der Tür.');

/* ältere Bilder auf 3D-Gebäude umstellen */
A.lagerhaus = () => svg(640, 360, `${daySky(640, 360, 'lgs')}${mountains(640, 200)}<rect y="230" width="640" height="130" fill="#c9d6b2"/>
  ${pine(70, 300, .9)}${kura3d(170, 300, .92, {open: true})}${stones(140, 330)}
  ${fig('hana', 520, 336, 1, {arms: 'point', flip: true})}${fig('yui', 590, 336, 1, {flip: true})}
  ${label(300, 352, 'くら · Lagerhaus')}`, 'Das weiße Lagerhaus der Familie Hoshino in 3D-Ansicht, die Tür steht offen, innen stehen Kisten; Hana zeigt es Yui');
A.ankunft = () => svg(640, 360, `${daySky(640, 360, 'aks')}${mountains(640, 200)}<rect y="230" width="640" height="130" fill="#cfd7b6"/>
  ${pine(60, 300, .8)}${house3d(220, 300, .85)}${stones(240, 326)}
  ${fig('yui', 150, 340, 1.15, {arms: 'wave'})}${suitcase(184, 340)}
  ${label(150, 356, 'ゆい')}`, 'Yui kommt mit Koffer vor Hanas altem Holzhaus in Nara an');
