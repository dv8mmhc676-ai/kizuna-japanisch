/* Illustrationen für Lektion 0–3. Jede Funktion gibt ein SVG zurück.
   Zuordnung zu den Platzhaltern „🖼 …" in den Lektionsdateien: siehe ART_MAP unten. */
const ART = (() => {
const C = {ai:'#1d3461', aiL:'#3a5a92', shu:'#d8432a', gold:'#c99a3a', wood:'#a8703f', woodD:'#7a4d27', woodL:'#c98e57',
  plaster:'#f4f1e8', plasterS:'#d9d6cc', roof:'#262d4b', roofD:'#1a2038', skin:'#f3d2b1', skinS:'#e2b48f', hair:'#1f1a1d', grey:'#b9b7b4',
  tatami:'#d9c98f', tatamiD:'#c4b273', paper:'#fbf8ef', green:'#5f8f52', greenD:'#3f6b3a', sky1:'#cfe3f3', sky2:'#f6efe0', ink:'#1a1d29', cat:'#4a4552', catL:'#6d6775'};
const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const txt = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 16}" font-weight="${o.w || 700}" fill="${o.c || C.ink}" text-anchor="${o.a || 'middle'}" font-family="'Zen Kaku Gothic New','Hiragino Sans',sans-serif"${o.st ? ` stroke="${o.st}" stroke-width="4" paint-order="stroke"` : ''}>${t}</text>`;
const shadow = (x, y, rx, ry = rx * .16) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#0b1630" opacity=".16"/>`;

/* ---- Figuren (Füße bei y=0, Kopf bei y≈-128) ---- */
const LOOK = {
  yui:   {top:C.shu, topS:'#b23620', bottom:'#2b3350', hair:C.hair, h:1},
  hana:  {top:C.ai, topS:'#14264a', bottom:'#4b4f63', hair:'#c9c6c2', h:.96},
  tanaka:{top:'#2f7d4f', topS:'#22603b', bottom:'#5a5246', hair:'#8d8a86', h:.95},
  ken:   {top:'#1e2238', topS:'#121527', bottom:'#1e2238', hair:C.hair, h:1.04}
};
function hairFor(k, L){
  if (k === 'yui') return `<path d="M-23 -126 Q-24 -156 0 -157 Q24 -156 23 -126 Q20 -140 6 -142 Q-6 -134 -21 -128Z" fill="${L.hair}"/><path d="M18 -146 Q40 -140 34 -108 Q30 -98 24 -104 Q30 -124 16 -136Z" fill="${L.hair}"/><circle cx="20" cy="-143" r="4" fill="${C.shu}"/>`;
  if (k === 'hana') return `<circle cx="0" cy="-158" r="11" fill="${L.hair}"/><path d="M-23 -124 Q-25 -154 0 -155 Q25 -154 23 -124 Q19 -142 0 -144 Q-19 -142 -23 -124Z" fill="${L.hair}"/><g fill="none" stroke="#5a4a3a" stroke-width="2"><circle cx="-8" cy="-127" r="6"/><circle cx="8" cy="-127" r="6"/><path d="M-2 -127h4"/></g>`;
  if (k === 'tanaka') return `<path d="M-25 -112 Q-28 -156 0 -156 Q28 -156 25 -112 Q22 -132 14 -138 Q0 -132 -16 -138 Q-22 -130 -25 -112Z" fill="${L.hair}"/>`;
  return `<path d="M-23 -128 L-26 -142 L-18 -140 L-17 -154 L-8 -147 L-2 -160 L5 -148 L14 -156 L15 -144 L25 -146 L23 -128 Q12 -140 0 -138 Q-12 -140 -23 -128Z" fill="${L.hair}"/>`;
}
function fig(k, x, y, s = 1, o = {}){
  const L = LOOK[k], f = o.flip ? -1 : 1;
  const arms = o.arms || 'down';
  const armL = arms === 'wave' ? `<path d="M-24 -86 Q-44 -110 -40 -134" stroke="${L.top}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="-40" cy="-138" r="7" fill="${C.skin}"/>`
    : `<path d="M-24 -86 Q-32 -60 -28 -44" stroke="${L.topS}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="-28" cy="-40" r="6.5" fill="${C.skin}"/>`;
  const armR = arms === 'hold' ? `<path d="M24 -86 Q36 -66 14 -60" stroke="${L.top}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="10" cy="-60" r="6.5" fill="${C.skin}"/>`
    : arms === 'point' ? `<path d="M24 -86 Q46 -96 58 -104" stroke="${L.top}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="62" cy="-106" r="6.5" fill="${C.skin}"/>`
    : `<path d="M24 -86 Q32 -60 28 -44" stroke="${L.top}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="28" cy="-40" r="6.5" fill="${C.skin}"/>`;
  const legs = k === 'hana' ? `<path d="M-20 -40 L-22 -4 L22 -4 L20 -40Z" fill="${L.bottom}"/>` : `<rect x="-17" y="-44" width="14" height="42" rx="5" fill="${L.bottom}"/><rect x="3" y="-44" width="14" height="42" rx="5" fill="${L.bottom}"/>`;
  const extra = k === 'ken' ? `<path d="M0 -100 V-48" stroke="#c9a54a" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>` : k === 'yui' ? `<path d="M-10 -100 L0 -88 L10 -100" stroke="#fff" stroke-width="3" fill="none"/>` : k === 'hana' ? `<path d="M-12 -102 L0 -70 L12 -102" stroke="#e9e4d8" stroke-width="4" fill="none"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${f * s * L.h} ${s * L.h})">${shadow(0, 0, 30)}
    ${legs}<rect x="-20" y="-6" width="17" height="7" rx="3" fill="#2a2228"/><rect x="3" y="-6" width="17" height="7" rx="3" fill="#2a2228"/>
    ${o.back ? o.back : ''}
    <path d="M-24 -100 Q0 -108 24 -100 L28 -40 Q0 -34 -28 -40Z" fill="${L.top}"/><path d="M8 -104 Q24 -100 24 -100 L28 -40 Q18 -38 10 -37Z" fill="${L.topS}" opacity=".55"/>${extra}
    ${armL}${armR}
    <rect x="-6" y="-110" width="12" height="10" fill="${C.skinS}"/>
    <circle cx="0" cy="-128" r="22" fill="${C.skin}"/><path d="M8 -148 A22 22 0 0 1 8 -108 A26 26 0 0 0 8 -148Z" fill="${C.skinS}" opacity=".5"/>
    <circle cx="-8" cy="-127" r="2.6" fill="${C.ink}"/><circle cx="8" cy="-127" r="2.6" fill="${C.ink}"/>
    <path d="M-5 -117 Q0 -113 5 -117" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="-14" cy="-119" r="3.5" fill="#f08f7f" opacity=".45"/><circle cx="14" cy="-119" r="3.5" fill="#f08f7f" opacity=".45"/>
    ${hairFor(k, L)}${o.front || ''}</g>`;
}
const label = (x, y, t, c = C.ink) => `<g>${txt(x, y, t, {s: 15, c, st: '#fffffff0'})}</g>`;

/* ---- Bauteile ---- */
function kura(x, y, s = 1, open = false){
  return `<g transform="translate(${x} ${y}) scale(${s})">${shadow(115, 0, 150, 12)}
    <rect x="0" y="-150" width="230" height="150" fill="${C.plaster}"/><rect x="196" y="-150" width="34" height="150" fill="${C.plasterS}"/>
    <rect x="0" y="-56" width="230" height="4" fill="${C.roof}"/>
    <g fill="${C.roof}">${[0,1,2,3,4,5,6,7].map(i => `<path d="M${14 + i * 28} -36 l12 12 -12 12 -12 -12z"/>`).join('')}</g>
    <path d="M-24 -142 Q115 -164 254 -142 L232 -184 Q115 -198 -2 -184Z" fill="${C.roofD}"/><path d="M-2 -184 Q115 -198 232 -184 L212 -206 Q115 -218 18 -206Z" fill="${C.roof}"/>
    <rect x="92" y="-124" width="46" height="32" fill="${C.roof}"/><rect x="97" y="-120" width="36" height="24" fill="${open ? '#ffd27a' : '#3a4566'}"/>
    ${open ? `<rect x="78" y="-86" width="74" height="86" fill="#3a2f2a"/><rect x="88" y="-34" width="26" height="22" fill="${C.wood}"/><rect x="118" y="-26" width="24" height="14" fill="${C.woodL}"/><rect x="96" y="-56" width="30" height="20" fill="${C.woodD}"/><rect x="152" y="-86" width="16" height="86" fill="#8b8f9c"/>` : `<rect x="78" y="-86" width="74" height="86" fill="#8b8f9c"/><path d="M115 -86 V0" stroke="#6c7080" stroke-width="2"/>`}
  </g>`;
}
function house(x, y, s = 1){
  return `<g transform="translate(${x} ${y}) scale(${s})">${shadow(130, 0, 170, 12)}
    <rect x="0" y="-110" width="260" height="110" fill="#e9dcc3"/>
    ${[0,1,2,3,4].map(i => `<rect x="${12 + i * 50}" y="-96" width="40" height="${i === 2 ? 96 : 60}" fill="${i === 2 ? '#6b4a2e' : C.paper}" stroke="${C.woodD}" stroke-width="3"/>${i !== 2 ? `<path d="M${32 + i * 50} -96 V-36 M${12 + i * 50} -66 H${52 + i * 50}" stroke="${C.woodD}" stroke-width="1.5"/>` : ''}`).join('')}
    <rect x="0" y="-12" width="260" height="12" fill="${C.woodD}"/>
    <path d="M-30 -104 Q130 -122 290 -104 L250 -160 Q130 -172 10 -160Z" fill="#3b4258"/><path d="M10 -160 Q130 -172 250 -160 L230 -176 Q130 -186 30 -176Z" fill="#2c3147"/>
  </g>`;
}
function tree(x, y, s = 1, c = C.green){
  return `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 0, 40)}<path d="M-6 0 Q-4 -50 -8 -80 L8 -80 Q4 -50 6 0Z" fill="${C.woodD}"/>
    <circle cx="0" cy="-104" r="40" fill="${c}"/><circle cx="-28" cy="-84" r="26" fill="${c}"/><circle cx="28" cy="-86" r="28" fill="${c}"/><circle cx="12" cy="-118" r="22" fill="#ffffff" opacity=".12"/></g>`;
}
function deer(x, y, s = 1, f = 1){
  return `<g transform="translate(${x} ${y}) scale(${s * f} ${s})">${shadow(0, 0, 34)}
    <g fill="#9c6b3f"><rect x="-26" y="-34" width="6" height="34" rx="3"/><rect x="-14" y="-34" width="6" height="34" rx="3"/><rect x="12" y="-34" width="6" height="34" rx="3"/><rect x="22" y="-34" width="6" height="34" rx="3"/>
    <ellipse cx="0" cy="-42" rx="34" ry="16"/><path d="M22 -50 Q32 -74 38 -80 L48 -76 Q40 -60 34 -44Z"/><ellipse cx="46" cy="-82" rx="11" ry="8"/></g>
    <path d="M40 -90 L36 -108 M36 -102 L30 -108 M48 -90 L52 -108 M52 -102 L58 -106" stroke="#d9c7a7" stroke-width="3" stroke-linecap="round"/>
    <path d="M38 -88 l-6 -5 2 7z" fill="#7b5232"/><circle cx="50" cy="-84" r="1.8" fill="${C.ink}"/><circle cx="56" cy="-80" r="2" fill="#2a1d14"/>
    <g fill="#f3e6cf" opacity=".8"><circle cx="-12" cy="-46" r="2.5"/><circle cx="-2" cy="-50" r="2.5"/><circle cx="8" cy="-46" r="2.5"/><circle cx="-20" cy="-42" r="2"/></g>
    <path d="M-34 -48 l-6 -4 4 8z" fill="#f3e6cf"/></g>`;
}
function box(x, y, w = 90, h = 60, open = false){
  return `<g transform="translate(${x} ${y})">${shadow(w / 2, 0, w * .6, 6)}<rect x="0" y="${-h}" width="${w}" height="${h}" fill="${C.wood}"/><rect x="${w - 16}" y="${-h}" width="16" height="${h}" fill="${C.woodD}" opacity=".5"/>
    <rect x="0" y="${-h * .55}" width="${w}" height="4" fill="${C.woodD}"/><rect x="${w / 2 - 8}" y="${-h * .62}" width="16" height="12" rx="2" fill="${C.gold}"/>
    ${open ? `<path d="M-6 ${-h} L${w + 6} ${-h} L${w - 4} ${-h - 10} L4 ${-h - 10}Z" fill="${C.woodD}"/>` : `<rect x="-5" y="${-h - 10}" width="${w + 10}" height="12" rx="2" fill="${C.woodL}"/>`}</g>`;
}
function cat(x, y, s = 1, part = 'all'){
  const head = `<path d="M-15 -38 L-12 -56 L-3 -44Z M15 -38 L12 -56 L3 -44Z" fill="${C.cat}"/><circle cx="0" cy="-34" r="15" fill="${C.cat}"/><path d="M-10 -52 L-9 -44 L-5 -47Z M10 -52 L9 -44 L5 -47Z" fill="#e7a3a0"/>
    <ellipse cx="-6" cy="-36" rx="2.8" ry="3.5" fill="#ffd34d"/><ellipse cx="6" cy="-36" rx="2.8" ry="3.5" fill="#ffd34d"/><circle cx="-6" cy="-36" r="1.3" fill="${C.ink}"/><circle cx="6" cy="-36" r="1.3" fill="${C.ink}"/><path d="M-2 -30 L0 -28 L2 -30" stroke="#e7a3a0" stroke-width="2" fill="none"/>`;
  const body = `<path d="M18 -8 Q42 -10 36 -40 Q34 -48 40 -52" stroke="${C.cat}" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-14" rx="20" ry="16" fill="${C.cat}"/><ellipse cx="-4" cy="-14" rx="9" ry="10" fill="${C.catL}"/><rect x="-10" y="-6" width="8" height="8" rx="4" fill="${C.cat}"/><rect x="2" y="-6" width="8" height="8" rx="4" fill="${C.cat}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${part === 'all' ? shadow(0, 0, 22) + body : ''}${head}</g>`;
}
const book = (x, y, w, chars) => `<g transform="translate(${x} ${y})"><path d="M0 0 L${w / 2} 8 L${w} 0 L${w} ${-w * .62} L${w / 2} ${-w * .55} L0 ${-w * .62}Z" fill="#d8c79c"/><path d="M4 -4 L${w / 2} 3 L${w / 2} ${-w * .56} L4 ${-w * .6}Z" fill="${C.paper}"/><path d="M${w / 2} 3 L${w - 4} -4 L${w - 4} ${-w * .6} L${w / 2} ${-w * .56}Z" fill="#f3eddc"/>
  ${chars.map((c, i) => txt(i < 2 ? w * .25 : w * .75, -w * .36 + (i % 2) * w * .22, c, {s: Math.min(w * .17, w * .4 / c.length), c: C.ink, w: 500})).join('')}</g>`;
const ground = (w, h, y, c = '#cbd9b8') => `<rect x="0" y="${y}" width="${w}" height="${h - y}" fill="${c}"/>`;
const skyBg = (w, h, a = C.sky1, b = C.sky2) => `<defs><linearGradient id="sk${a.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#sk${a.slice(1)})"/>`;
const hills = (w, y) => `<path d="M0 ${y} C120 ${y - 40} 220 ${y - 34} 320 ${y - 54} S520 ${y - 30} ${w} ${y - 46} V${y + 40} H0Z" fill="#a9c1cf" opacity=".6"/>`;

/* ---- Bilder ---- */
const A = {};
A.silbenbuch = () => svg(640, 360, `<rect width="640" height="360" fill="#efe6d2"/>
  ${[0,1,2,3,4,5,6].map(i => `<rect x="${i * 92}" y="0" width="92" height="230" fill="${C.paper}" stroke="${C.woodD}" stroke-width="4"/><path d="M${i * 92 + 46} 0 V230 M${i * 92} 76 H${i * 92 + 92} M${i * 92} 152 H${i * 92 + 92}" stroke="${C.woodD}" stroke-width="1.6"/>`).join('')}
  <rect x="0" y="230" width="640" height="130" fill="${C.tatami}"/><path d="M0 290 H640 M210 230 V360 M430 230 V360" stroke="${C.tatamiD}" stroke-width="3"/>
  <circle cx="560" cy="60" r="40" fill="#fff" opacity=".35"/>
  ${fig('hana', 230, 330, 1.25, {arms: 'hold'})}${fig('yui', 410, 330, 1.25, {flip: true, arms: 'down'})}
  <g transform="translate(262 252) rotate(-6)">${book(0, 0, 116, ['あ', 'い', 'う', 'え'])}</g>
  ${label(230, 352, 'はな')}${label(410, 352, 'ゆい')}`, 'Hana zeigt Yui ein altes Kinder-Silbenbuch mit あ い う え');
A.notizbuch = () => svg(640, 360, `${skyBg(640, 360, '#dfe9f2', '#f6f1e6')}<rect y="270" width="640" height="90" fill="#d9d3c4"/>
  ${fig('ken', 220, 320, 1.35, {arms: 'hold'})}
  <g transform="translate(232 238) rotate(-8)">${book(0, 0, 120, ['パン', 'テレビ', 'コーヒー', 'ガラス'])}</g>
  ${[['パン', 'Brot · Portugal · 16. Jh.', 360, 70], ['コーヒー', 'Kaffee · Niederlande · Edo', 400, 150], ['アルバイト', 'Nebenjob · Deutsch · Meiji', 380, 230]].map(([j, d, x, y]) => `<g><rect x="${x}" y="${y - 30}" width="230" height="58" rx="14" fill="#fff" stroke="${C.line || '#e3e1da'}"/>${txt(x + 16, y - 4, j, {s: 22, a: 'start', c: C.ai})}${txt(x + 16, y + 18, d, {s: 13, a: 'start', w: 500, c: '#5d6275'})}</g>`).join('')}
  ${label(220, 348, 'けん')}`, 'Ken mit seinem Notizbuch voller Lehnwörter: パン, コーヒー, アルバイト');
A.karte = (focus = 'Nara') => {
  const G = window.JPGEO; if (!G) return '';
  const c1 = G.c1, c2 = G.c2, [b0, b1] = G.box1;
  const city = (p, n, jp, main) => `<g><circle cx="${p[0]}" cy="${p[1]}" r="${main ? 9 : 6}" fill="${main ? C.shu : C.ai}" stroke="#fff" stroke-width="3"/>${txt(p[0] + (n === 'Osaka' ? -14 : 14), p[1] + (n === 'Kyoto' ? -6 : 6), jp + ' ' + (n === 'Kyoto' ? 'Kyōto' : n === 'Osaka' ? 'Ōsaka' : n === 'Tokyo' ? 'Tōkyō' : n), {s: main ? 17 : 14, a: n === 'Osaka' ? 'end' : 'start', st: '#e8f0f6'})}</g>`;
  return svg(760, 420, `<rect width="760" height="420" fill="#cfe1ee"/>
    <g transform="translate(10 10)"><path d="${G.full}" fill="#f4efe2" stroke="#9fb3a3" stroke-width="1.2"/>
      <rect x="${b0[0]}" y="${b0[1]}" width="${b1[0] - b0[0]}" height="${b1[1] - b0[1]}" fill="none" stroke="${C.shu}" stroke-width="2.5"/>
      <circle cx="${c1.Tokyo[0]}" cy="${c1.Tokyo[1]}" r="5" fill="${C.ai}" stroke="#fff" stroke-width="2"/>${txt(c1.Tokyo[0] + 10, c1.Tokyo[1] + 16, 'とうきょう', {s: 13, a: 'start', st: '#e8f0f6'})}
      ${txt(70, 30, 'にほん · Japan', {s: 18, a: 'start', c: C.ai})}</g>
    <path d="M${b1[0] + 10} ${b0[1] + 10} L392 60 M${b1[0] + 10} ${b1[1] + 10} L392 360" stroke="${C.shu}" stroke-width="1.5" stroke-dasharray="4 4"/>
    <g transform="translate(392 60)"><rect width="360" height="300" rx="6" fill="#bcd5e6" stroke="${C.shu}" stroke-width="2.5"/>
      <clipPath id="kc"><rect width="360" height="300" rx="6"/></clipPath><g clip-path="url(#kc)"><path d="${G.kansai}" fill="#f4efe2" stroke="#9fb3a3" stroke-width="1.2"/></g>
      <path d="M${c2.Osaka[0]} ${c2.Osaka[1] + 22} H${c2.Nara[0]}" stroke="${C.ink}" stroke-width="1.5"/>${txt((c2.Osaka[0] + c2.Nara[0]) / 2, c2.Osaka[1] + 40, 'ca. 30 km', {s: 13, w: 500, st: '#f4efe2'})}
      ${city(c2.Kyoto, 'Kyoto', 'きょうと', focus === 'Kyoto')}${city(c2.Osaka, 'Osaka', 'おおさか', focus === 'Osaka')}${city(c2.Nara, 'Nara', 'なら', focus === 'Nara')}
      ${txt(14, 286, 'Kansai', {s: 13, a: 'start', w: 500, c: '#5d6275'})}</g>
    ${txt(10, 412, 'Kartendaten: Natural Earth', {s: 11, a: 'start', w: 400, c: '#5d6275'})}`, 'Karte Japans mit Ausschnitt: Ōsaka, Nara und Kyōto liegen nah beieinander, Nara etwa 30 km östlich von Ōsaka');
};
A.ankunft = () => svg(640, 360, `${skyBg(640, 360)}${hills(640, 260)}${ground(640, 360, 270)}
  ${tree(70, 290, .9, C.greenD)}${house(230, 290, 1.05)}
  ${fig('yui', 160, 330, 1.2, {arms: 'wave', front: `<g transform="translate(34 -4)"><rect x="0" y="-52" width="40" height="52" rx="6" fill="#3a8fb7"/><rect x="12" y="-62" width="16" height="12" rx="4" fill="none" stroke="#2a6c8c" stroke-width="4"/><circle cx="8" cy="0" r="4" fill="#222"/><circle cx="32" cy="0" r="4" fill="#222"/></g>`})}
  ${label(160, 352, 'ゆい')}`, 'Yui kommt mit Koffer vor Hanas altem Haus in Nara an');
A.todaiji = () => svg(640, 360, `${skyBg(640, 360, '#d7e6f1', '#f5ecdc')}${hills(640, 230)}${ground(640, 360, 250, '#d8ceb3')}
  <g transform="translate(130 250)">${shadow(190, 0, 240, 14)}
    <rect x="30" y="-90" width="320" height="90" fill="#8a3b2a"/>${[0,1,2,3,4,5,6,7].map(i => `<rect x="${44 + i * 40}" y="-86" width="10" height="86" fill="#5e2a20"/>`).join('')}
    <rect x="120" y="-60" width="140" height="60" fill="#3a1f18"/>
    <path d="M-20 -84 Q190 -110 400 -84 L360 -130 Q190 -146 20 -130Z" fill="#3b3a3a"/>
    <rect x="60" y="-160" width="260" height="34" fill="#8a3b2a"/><rect x="140" y="-156" width="100" height="22" fill="${C.paper}" opacity=".8"/>
    <path d="M10 -150 Q190 -178 370 -150 L320 -196 Q190 -214 60 -196Z" fill="#2e2d2e"/>
    <path d="M70 -198 q-8 -26 10 -30 q-2 14 6 24Z M310 -198 q8 -26 -10 -30 q2 14 -6 24Z" fill="${C.gold}"/></g>
  ${deer(110, 320, 1)}${deer(520, 330, 1.1, -1)}${deer(430, 300, .75)}
  ${label(320, 346, 'とうだいじ · Tōdai-ji')}`, 'Die große Halle des Tōdai-ji in Nara, davor frei laufende Hirsche');
A.lagerhaus = () => svg(640, 360, `${skyBg(640, 360)}${hills(640, 250)}${ground(640, 360, 262)}
  ${tree(70, 300, 1.05)}${kura(220, 300, 1.05, true)}${tree(560, 300, .8, C.greenD)}
  ${fig('hana', 520, 336, 1, {arms: 'point', flip: true})}${fig('yui', 600, 336, 1, {flip: true})}
  ${label(340, 352, 'くら · Lagerhaus')}`, 'Das weiße Lagerhaus der Familie Hoshino mit schwarzem Ziegeldach; die Tür steht offen, innen stehen Kisten');
A.shosoin = () => svg(640, 360, `${skyBg(640, 360, '#d7e6f1', '#f5ecdc')}${hills(640, 240)}${ground(640, 360, 262, '#d8ceb3')}
  <g transform="translate(110 300)">${shadow(210, 0, 260, 12)}
    ${[0,1,2,3,4,5,6,7,8].map(i => `<rect x="${20 + i * 46}" y="-70" width="16" height="70" fill="#6a4a30"/>`).join('')}
    <rect x="0" y="-82" width="420" height="14" fill="#5a3d27"/>
    ${[0,1,2,3,4,5,6,7].map(i => `<path d="M0 ${-92 - i * 14} h420" stroke="#4c3322" stroke-width="13"/><path d="M0 ${-96 - i * 14} h420" stroke="#7a5638" stroke-width="3"/>`).join('')}
    <path d="M-40 -186 L460 -186 L380 -236 L40 -236Z" fill="#2e2d2e"/><path d="M40 -236 L380 -236 L360 -246 L60 -246Z" fill="#3c3b3c"/></g>
  ${label(320, 346, 'しょうそういん · Shōsōin, 8. Jahrhundert')}`, 'Das Shōsōin in Nara: ein langes Lagerhaus aus dreieckigen Holzbalken auf hohen Pfählen');
A.tor = () => svg(640, 360, `${skyBg(640, 360)}${hills(640, 250)}${ground(640, 360, 262)}
  <rect x="0" y="180" width="640" height="90" fill="#d8cdb6"/><path d="M0 180 H640" stroke="#3b4258" stroke-width="10"/>
  <g transform="translate(250 270)"><rect x="0" y="-150" width="16" height="150" fill="${C.woodD}"/><rect x="140" y="-150" width="16" height="150" fill="${C.woodD}"/><path d="M-20 -150 L176 -150 L160 -170 L-4 -170Z" fill="#3b4258"/><rect x="16" y="-120" width="124" height="120" fill="#4a3a2c" opacity=".25"/></g>
  ${tree(560, 280, .9)}
  ${fig('ken', 328, 330, 1.25, {arms: 'hold', back: `<rect x="-30" y="-102" width="60" height="58" rx="12" fill="#2f6b8f"/>`, front: `<g transform="translate(6 -78) rotate(-12)"><rect width="30" height="38" rx="3" fill="${C.shu}"/><rect x="5" y="6" width="20" height="4" fill="#fff" opacity=".7"/></g>`})}
  ${label(328, 352, 'けん')}`, 'Ken am Gartentor, mit Schulrucksack und Notizbuch voller Lehnwörter unter dem Arm');
A.katze = () => {
  const P = [['うえ', 'auf'], ['した', 'unter'], ['なか', 'in'], ['まえ', 'vor'], ['うしろ', 'hinter'], ['となり', 'neben']];
  const panel = (i) => {
    const [jp, de] = P[i], ox = (i % 3) * 213, oy = Math.floor(i / 3) * 190;
    const bench = `<rect x="50" y="128" width="104" height="10" fill="${C.woodD}"/><rect x="56" y="138" width="10" height="34" fill="${C.woodD}"/><rect x="138" y="138" width="10" height="34" fill="${C.woodD}"/>`;
    const bx = box(57, 128, 90, 56, i === 2);
    const front = `<g transform="translate(57 128)"><rect x="0" y="-56" width="90" height="56" fill="${C.wood}"/><rect x="74" y="-56" width="16" height="56" fill="${C.woodD}" opacity=".5"/><rect x="0" y="-31" width="90" height="4" fill="${C.woodD}"/><rect x="37" y="-35" width="16" height="12" rx="2" fill="${C.gold}"/></g>`;
    const c = [cat(102, 72, .9), cat(102, 172, .78), cat(102, 98, .9, 'head'), cat(118, 180, .95), cat(132, 100, .85, 'head'), cat(182, 172, .85)][i];
    const order = i === 4 ? c + bench + bx : i === 2 ? bench + bx + c + front : bench + bx + c;
    return `<g transform="translate(${ox} ${oy})"><rect x="4" y="4" width="205" height="182" rx="14" fill="#fff" stroke="#e3e1da"/><rect x="4" y="172" width="205" height="14" fill="#efe9da"/>${order}
      ${txt(20, 32, jp, {s: 20, a: 'start', c: C.shu})}${txt(20, 52, de, {s: 14, a: 'start', w: 500, c: '#5d6275'})}</g>`;
  };
  return svg(640, 380, `<rect width="640" height="380" fill="#f5f2ea"/>${[0,1,2,3,4,5].map(panel).join('')}`,
    'Sechs Bilder: Die Katze ist auf, unter, in, vor, hinter und neben der Kiste');
};
A.schaetze = () => svg(640, 360, `<rect width="640" height="360" fill="#efe6d2"/><rect y="250" width="640" height="110" fill="#b98a58"/><rect y="250" width="640" height="8" fill="#9a6f43"/>
  <g transform="translate(70 236)">${shadow(36, 14, 46)}<path d="M8 -10 L64 -170 L74 -166 L20 -6Z" fill="#8d6b3a"/><path d="M8 -10 L20 -6 L10 20 Q0 26 0 12Z" fill="#f2ead8"/><path d="M4 12 Q0 26 6 26 L10 20Z" fill="${C.ink}"/></g>
  <g transform="translate(190 236)">${shadow(30, 14, 34)}<rect x="10" y="-120" width="40" height="120" rx="4" fill="#222"/><rect x="16" y="-96" width="28" height="44" fill="${C.gold}"/>${txt(30, -66, '墨', {s: 22, c: '#222'})}</g>
  <g transform="translate(290 236) rotate(-4)">${shadow(70, 14, 80)}<rect x="0" y="-150" width="140" height="150" fill="${C.paper}" stroke="#e1d9c4" stroke-width="2"/><path d="M110 -136 v100 M86 -136 v70" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" opacity=".85"/></g>
  <g transform="translate(470 236)">${shadow(60, 14, 70)}<rect x="0" y="-36" width="120" height="36" rx="10" fill="#3a3d45"/><rect x="10" y="-30" width="100" height="22" rx="7" fill="#1d1f25"/><ellipse cx="30" cy="-19" rx="16" ry="7" fill="#0d0e12"/></g>
  ${[['ふで', 'Pinsel', 110], ['すみ', 'Tusche', 220], ['かみ', 'Papier', 360], ['すずり', 'Reibstein', 530]].map(([j, d, x]) => `${txt(x, 290, j, {s: 22, c: '#fff'})}${txt(x, 314, d, {s: 14, w: 500, c: '#fff'})}`).join('')}`,
  'Die vier Schätze des Studierzimmers nebeneinander: Pinsel, Tuschestab, Papier und Reibstein');
A.zonen = () => svg(640, 340, `<rect width="640" height="340" fill="#f3ece0"/><rect y="250" width="640" height="90" fill="#d5c6a6"/>
  <rect x="440" y="0" width="200" height="250" fill="#e9dcc3"/>
  <ellipse cx="130" cy="262" rx="120" ry="30" fill="${C.shu}" opacity=".22"/><ellipse cx="330" cy="262" rx="110" ry="28" fill="${C.ai}" opacity=".2"/><rect x="450" y="40" width="180" height="260" rx="16" fill="${C.gold}" opacity=".2"/>
  <g transform="translate(540 120) rotate(-12)"><rect x="-80" y="-4" width="150" height="8" rx="3" fill="#2a2a2e"/><rect x="66" y="-7" width="10" height="14" fill="${C.gold}"/><rect x="74" y="-5" width="40" height="10" rx="3" fill="#5a2a20"/></g>
  ${fig('yui', 120, 270, 1, {arms: 'hold'})}${box(96, 216, 46, 30)}
  ${fig('hana', 330, 270, 1, {flip: true, arms: 'hold'})}<g transform="translate(300 196) rotate(8)"><rect width="28" height="34" fill="#fff" stroke="#bbb"/><rect x="4" y="4" width="20" height="20" fill="#9fb3c8"/></g>
  ${txt(130, 316, 'こ- これ · bei mir', {s: 16, c: C.shu})}${txt(330, 316, 'そ- それ · bei dir', {s: 16, c: C.ai})}${txt(540, 316, 'あ- あれ · weit weg', {s: 16, c: '#8a6420'})}
  ${txt(120, 34, 'ゆい spricht', {s: 14, w: 500, c: '#5d6275'})}${txt(130, 300, 'ゆい', {s: 13, w: 500, c: '#5d6275'})}${txt(330, 300, 'はな', {s: 13, w: 500, c: '#5d6275'})}`,
  'Yui spricht: これ ist die Kiste bei ihr, それ das Foto bei Hana, あれ das Schwert weit weg an der Wand');

/* Platzhalter → Bilder (Teile mit „·" getrennt) */
const MAP = [
  [/Zonen/, 'zonen'],
  [/Silbenbuch/, 'silbenbuch'], [/Notizbuch voller Lehnwörter/, 'notizbuch'], [/Ken am Gartentor/, 'tor'],
  [/Karte Japans|Wo liegt Nara|Karte: Nara/, 'karte'], [/Koffer/, 'ankunft'], [/Hirsche|Tōdai-ji/, 'todaiji'],
  [/Lagerhaus|Innenraum voller Kisten/, 'lagerhaus'], [/Shōsōin-Gebäude/, 'shosoin'],
  [/Katze an allen|Katze auf \/ unter/, 'katze'], [/vier Schätze|Tusche anreiben/, 'schaetze']
];
function forPlaceholder(line){
  const km = line.match(/^🖼\s*\[([\w-]+)\]\s*(.*)$/);
  if (km) {
    const k = km[1].replace(/^lesetext-/, 'lese-').replace(/^wortschatz-/, 'voc-').replace(/-/g, '_');
    return A[k] ? [{k, svg: A[k](), cap: km[2], wide: /^(voc_|wortbild)/.test(k)}] : [];
  }
  const t = line.replace(/^🖼\s*/, '').replace(/^\*|\*$/g, '').replace(/^(Bild|Grafik):\s*/, '');
  const keys = [];
  for (const part of t.split(/\s+·\s+/)) for (const [re, k] of MAP) if (re.test(part) && !keys.includes(k)) { keys.push(k); break; }
  return keys.map(k => ({k, svg: A[k](), cap: t}));
}
return {forPlaceholder, A};
})();
