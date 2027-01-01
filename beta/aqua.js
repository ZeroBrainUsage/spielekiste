// „Wasser marsch!“: Aquäduktteile drehen, bis das Wasser von links ans Ziel rechts läuft.
// Teile: g gerade, k Kurve, d Doppelkurve, x Kreuzung (zwei Rinnen), t Verteiler, ' ' leer. Ein Tipp dreht um 90 Grad nach rechts.
const ROM_ZIELE = ['Dorfbrunnen', 'Olivenhain', 'Mühle', 'Marktplatz', 'Badehaus', 'Hafenstadt'];
const AQUA = [ // [Spalten, Reihen, Mindestlänge, Füllung, Kreuzungen, große Drehscheiben, Ziele]
  [4, 4, 5, .2, 0, 0, 1], [4, 4, 7, .4, 0, 0, 1], [4, 5, 8, .5, 0, 0, 1], [5, 5, 9, .6, 0, 0, 1],
  [5, 5, 11, .7, 0, 0, 1], [5, 5, 12, .7, 1, 0, 1], [5, 5, 13, .8, 1, 0, 1], [5, 6, 14, .8, 2, 0, 1],
  [4, 5, 9, .6, 0, 1, 1], [5, 5, 11, .7, 0, 1, 1], [5, 6, 13, .7, 1, 1, 1], [5, 6, 14, .8, 0, 2, 1],
  [5, 5, 9, .6, 0, 0, 2], [5, 6, 10, .7, 0, 0, 2], [5, 6, 12, .8, 1, 0, 2], [5, 6, 11, .8, 0, 1, 2],
  [6, 6, 15, .8, 1, 1, 1], [6, 6, 13, .8, 1, 1, 2], [6, 6, 17, .85, 2, 1, 1], [6, 6, 14, .85, 0, 2, 2],
  [6, 7, 18, .85, 2, 1, 1], [6, 7, 15, .9, 1, 2, 2], [6, 7, 20, .9, 2, 2, 1], [6, 7, 17, .9, 2, 2, 2]
];
const Rinne = {
  DX: [0, 1, 0, -1], DY: [-1, 0, 1, 0], ARME: { g: [[0, 2]], k: [[0, 1]], d: [[0, 1], [2, 3]], x: [[0, 2], [1, 3]], t: [[0, 1, 3]] },
  arme: z => z ? Rinne.ARME[z.a].map(a => a.map(p => (p + z.r) % 4)) : [],
  drehe(L, i) { // ändert die Zellen, gibt die mitgedrehten Felder zurück
    const s = L.scheiben.find(s => s.includes(i));
    if (!s) { L.zellen[i].r = (L.zellen[i].r + 1) % 4; return [i]; }
    const [a, b, c, d] = s, Z = L.zellen, alt = [a, b, c, d].map(x => Z[x]); // a b / c d nach rechts
    Z[b] = alt[0]; Z[d] = alt[1]; Z[a] = alt[2]; Z[c] = alt[3]; for (const x of s) if (Z[x]) Z[x].r = (Z[x].r + 1) % 4; return s;
  },
  fliesse(L) { // Wasser verteilen: [{ i, arm, von, tiefe }], offene Enden, erreichte Ziele
    const { w, h } = L, nass = [], offen = [], ziele = [], war = new Set(), q = [[0, L.quelle, 3, 0, null]];
    while (q.length) {
      const [x, y, von, tiefe, nach] = q.shift(), i = y * w + x, vor = [x + this.DX[von], y + this.DY[von], von]; // vor: woher
      if (x >= w && L.ziele.includes(y)) { ziele.push({ y, tiefe, nach, id: 'z' + y }); continue; }
      const drin = x >= 0 && x < w && y >= 0 && y < h, arme = drin ? this.arme(L.zellen[i]) : [], n = arme.findIndex(a => a.includes(von));
      if (n < 0) { offen.push({ x: vor[0], y: vor[1], p: (von + 2) % 4, tiefe, nach, id: `o${vor[0]},${vor[1]},${(von + 2) % 4}` }); continue; }
      if (war.has(i + '-' + n)) continue; war.add(i + '-' + n); const hier = { i, arm: arme[n], von, tiefe, n, nach, id: `n${i},${von},${[...arme[n]].sort().join('')}` }; nass.push(hier);
      for (const p of arme[n]) if (p !== von) q.push([x + this.DX[p], y + this.DY[p], (p + 2) % 4, tiefe + 1, hier]);
    }
    return { nass, offen, ziele, fertig: ziele.length === L.ziele.length };
  },
  baue(nr, saat) {
    const [w, h, lang, voll, kreuz, gross, nz] = AQUA[nr - 1], rnd = Zahlen.zufall(saat * 31 + nr), eins = a => a[rnd() * a.length | 0], misch = a => { a = [...a]; for (let i = a.length; i-- > 1;) { const j = rnd() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    for (let versuch = 0; versuch < 20000; versuch++) {
      const nutz = {}, quelle = rnd() * h | 0, z1 = rnd() * h | 0; let schritte = 0, kreuze = 0; // nutz[i] = Liste der Arme [von, nach]
      const geh = (x, y, von, ziel, min, len) => {
        if (++schritte > 1500) return false; if (x === w && y === ziel && von === 3) return len >= min; if (x < 0 || y < 0 || x >= w || y >= h) return false;
        const i = y * w + x, da = nutz[i]; if (da && (da.length > 1 || da[0].length > 2 || kreuze >= kreuz || (da[0][0] + 2) % 4 !== da[0][1] || da[0].includes(von))) return false;
        for (const p of da ? [(von + 2) % 4] : misch([0, 1, 2, 3])) { if (p === von) continue; nutz[i] = [...(da || []), [von, p]]; if (da) kreuze++; if (geh(x + this.DX[p], y + this.DY[p], (p + 2) % 4, ziel, min, len + 1)) return true; if (da) kreuze--; }
        if (da) nutz[i] = da; else delete nutz[i]; return false;
      };
      if (!geh(0, quelle, 3, z1, lang, 0) || kreuze < kreuz) continue; const ziele = [z1];
      if (nz > 1) { // zweites Ziel über einen Verteiler
        const z2 = eins([...Array(h).keys()].filter(y => Math.abs(y - z1) > 1)); if (z2 === undefined) continue; let ok = false;
        for (const k of misch(Object.keys(nutz))) { const i = +k; if (nutz[i].length > 1) continue; const alt = nutz[i][0];
          for (const p of [0, 1, 2, 3].filter(p => !alt.includes(p))) { nutz[i] = [[...alt, p]]; schritte = 0; if (geh(i % w + this.DX[p], (i / w | 0) + this.DY[p], (p + 2) % 4, z2, 2, 0)) { ok = true; break; } nutz[i] = [alt]; } if (ok) break; }
        if (!ok) continue; ziele.push(z2);
      }
      const finde = arme => { for (const a of misch(['g', 'k', 'd', 'x', 't'])) for (let r = 0; r < 4; r++) { const m = this.arme({ a, r }); if (arme.every(x => m.some(y => y.length === x.length && x.every(p => y.includes(p)))) && (m.length === arme.length || (a === 'd' && rnd() < .25))) return { a, r }; } return null; };
      const zellen = Array(w * h).fill(null); let gut = true; for (const i in nutz) if (!(zellen[i] = finde(nutz[i]))) gut = false; if (!gut) continue;
      for (let i = 0; i < w * h; i++) if (!zellen[i] && rnd() < voll) zellen[i] = { a: eins(['g', 'g', 'k', 'k', 'k', nr > 5 ? 'x' : 'g', nr > 3 ? 'd' : 'k']), r: rnd() * 4 | 0 };
      const scheiben = []; for (const i of misch([...Array(w * h).keys()])) { if (scheiben.length >= gross) break; const s = [i, i + 1, i + w, i + w + 1]; if (i % w === w - 1 || i >= w * h - w || s.filter(c => nutz[c]).length < 3 || s.some(c => !zellen[c]) || scheiben.flat().some(c => s.includes(c))) continue; scheiben.push(s); }
      if (scheiben.length < gross) continue; const L = { w, h, quelle, ziele, zellen, scheiben }; if (!this.fliesse(L).fertig) continue;
      const loesung = JSON.parse(JSON.stringify(zellen)); let par = 0; const fertig = new Set(), weg = new Set(this.fliesse(L).nass.map(n => n.i)); // verdrehen: jede Drehung hat eine bekannte Zahl von Tipps zurück
      for (const s of scheiben) { const k = 1 + (rnd() * 3 | 0); for (let q = 0; q < 4 - k; q++) this.drehe(L, s[0]); par += k; s.forEach(c => fertig.add(c)); }
      for (const i of misch([...Array(w * h).keys()])) if (!fertig.has(i) && zellen[i]) { const sym = /[gdx]/.test(zellen[i].a) ? (zellen[i].a === 'x' ? 1 : 2) : 4, k = rnd() * sym | 0; for (let q = 0; q < (sym - k) % sym; q++) this.drehe(L, i); if (weg.has(i)) par += k; }
      if (par < lang * .55 || this.fliesse(L).fertig) continue;
      return { ...L, loesung, par, zuege: Math.ceil(par * 1.5) + 6, versuch };
    }
    return null;
  }
};

function Aqua(w) {
  const { $, blatt, sag } = w; let L, z, f, dreh = null, cx, cv, masse, laeuft = 0, gewonnen = false, hell = -1, schmuck = [], stufe;
  let K = .74; const HOCH = .34; // K: Stauchung der Ansicht, HOCH: Höhe der Mauern in Feldern
  const STEIN = [['#8f5f33', '#c98f55', '#dba96e', '#6a4021', '#fff0cf', '#c4a878', '#e9d8b2'], ['#465f6b', '#6f8f9c', '#8fabb5', '#2c424d', '#eaf4f6', '#9db4bc', '#c9dadf']]; let ST = STEIN[0]; // Sandstein, auf Drehscheiben blaugrauer Stein
  const PLAETSCHERN = 1500; // Millisekunden, dann blendet der Ton in etwa einer Sekunde aus. Das Bild läuft weiter
  const DAUER = 360, SPRUNG = .32, ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches; // Hüpfer beim Drehen: Millisekunden und Höhe in Feldern
  const SCHRITT = 130; // Millisekunden, die das Wasser je Feld braucht
  const sichere = () => w.merkeLauf(z);
  function weg(arm, von) { // Mittellinie eines Arms im Feld (-.5 bis .5)
    const P = [[0, -.5], [.5, 0], [0, .5], [-.5, 0]], [a, b] = arm; if ((a + 2) % 4 === b) return von === b ? [P[b], [0, 0], P[a]] : [P[a], [0, 0], P[b]];
    const ex = P[a][0] + P[b][0], ey = P[a][1] + P[b][1], r = []; for (let i = 0; i <= 8; i++) { const w1 = Math.atan2(P[a][1] - ey, P[a][0] - ex), w2 = Math.atan2(P[b][1] - ey, P[b][0] - ex); let d = w2 - w1; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; const t = (von === b ? 1 - i / 8 : i / 8); r.push([ex + Math.cos(w1 + d * t) * .5, ey + Math.sin(w1 + d * t) * .5]); }
    return r;
  }
  function band(pts, br, hoehe, farbe) { // Streifen entlang der Mittellinie, auf Höhe über dem Boden
    const l = [], r = []; pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], q = Math.hypot(dx, dy) || 1; l.push([p[0] - dy / q * br, p[1] + dx / q * br]); r.push([p[0] + dy / q * br, p[1] - dx / q * br]); });
    cx.beginPath(); [...l, ...r.reverse()].forEach(([x, y], i) => i ? cx.lineTo(X(x), Y(y, hoehe)) : cx.moveTo(X(x), Y(y, hoehe))); cx.closePath(); cx.fillStyle = farbe; cx.fill();
  }
  const X = x => masse.x + x * masse.s, Y = (y, hoehe = 0) => masse.y + (y * K - hoehe) * masse.s;
  function mauer(pts, enden) { // Wand mit Bögen
    for (let k = 0; k <= 7; k++) band(pts, .27, HOCH * k / 7, ST[k < 1 ? 0 : k < 6 ? 1 : 2]);
    const bogen = (x, y, br, unten) => { if (br < .03) return; const px = X(x), py = Y(y, 0), b = br * masse.s, h = HOCH * .66 * masse.s; cx.fillStyle = ST[3]; cx.beginPath(); cx.moveTo(px - b, py + 1); cx.lineTo(px - b, py - h + b * .8); cx.quadraticCurveTo(px - b, py - h, px, py - h); cx.quadraticCurveTo(px + b, py - h, px + b, py - h + b * .8); cx.lineTo(px + b, py + 1); cx.fill(); };
    let lang = 0; const st = pts.map((p, i) => lang += i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), anz = Math.max(2, Math.round(lang / .3));
    for (let k = 0; k < anz; k++) { const s = (k + .5) / anz * lang; let i = 1; while (st[i] < s && i < pts.length - 1) i++; const t = (s - st[i - 1]) / (st[i] - st[i - 1]), a = pts[i - 1], b = pts[i], dx = b[0] - a[0], dy = b[1] - a[1], q = Math.hypot(dx, dy); let nx = -dy / q, ny = dx / q; if (ny < 0) { nx = -nx; ny = -ny; } if (ny > .35) bogen(a[0] + dx * t + nx * .27, a[1] + dy * t + ny * .27, .1 * ny); }
    for (const e of [0, pts.length - 1]) { const a = pts[e], b = pts[e ? e - 1 : 1], dy = a[1] - b[1], dx = a[0] - b[0]; if (dy > Math.abs(dx) && enden) bogen(a[0], a[1], .13); }
  }
  function rinne(pts, nass) { band(pts, .27, HOCH, '#fff0cf'); band(pts, .17, HOCH, '#cbb083'); band(pts, .15, HOCH - .035, nass ? '#e2cfa4' : '#e9d8b2'); }
  function wasser(pts, teil) { if (teil <= 0) return; const n = pts.length - 1, bis = teil * n, r = []; for (let i = 0; i <= n; i++) { if (i <= bis) r.push(pts[i]); else { const a = pts[i - 1], t = bis - i + 1; r.push([a[0] + (pts[i][0] - a[0]) * t, a[1] + (pts[i][1] - a[1]) * t]); break; } } if (r.length > 1) { band(r, .155, HOCH - .02, '#1295bd'); band(r, .1, HOCH - .02, '#34b9d8'); band(r, .03, HOCH - .02, '#a5ecf5'); } }
  function fall(x, y, p, t, an) { // Wasser stürzt über ein offenes Ende
    if (an <= 0) return; const ex = x + Rinne.DX[p] * .5, ey = y + Rinne.DY[p] * .5, vor = .13, g = Math.min(1, an) * HOCH, s = masse.s, br = p % 2 ? .1 : .15, zx = ex + Rinne.DX[p] * vor, zy = ey + Rinne.DY[p] * vor;
    cx.fillStyle = '#34b9d8'; cx.beginPath(); cx.moveTo(X(ex - br), Y(ey, HOCH - .02)); cx.lineTo(X(ex + br), Y(ey, HOCH - .02)); cx.quadraticCurveTo(X(zx + br), Y(zy, HOCH), X(zx + br), Y(zy, HOCH - g)); cx.lineTo(X(zx - br), Y(zy, HOCH - g)); cx.quadraticCurveTo(X(zx - br), Y(zy, HOCH), X(ex - br), Y(ey, HOCH - .02)); cx.fill();
    cx.strokeStyle = '#c9f6fb'; cx.lineWidth = s * .025; for (let i = -1; i < 2; i++) { cx.setLineDash([s * .07, s * .08]); cx.lineDashOffset = -t / 9 - i * 7; cx.beginPath(); cx.moveTo(X(zx + i * br * .6), Y(zy, HOCH * .9)); cx.lineTo(X(zx + i * br * .6), Y(zy, HOCH - g)); cx.stroke(); } cx.setLineDash([]);
    if (an >= 1) for (let i = 0; i < 2; i++) { const q = (t / 700 + i * .5) % 1; cx.globalAlpha = 1 - q; cx.strokeStyle = '#e4fbff'; cx.lineWidth = s * .03; cx.beginPath(); cx.ellipse(X(zx), Y(zy), s * (.1 + q * .22), s * (.06 + q * .13), 0, 0, 7); cx.stroke(); } cx.globalAlpha = 1;
  }
  function deko(d) { const x = X(d.x), y = Y(d.y), s = masse.s * d.g; cx.fillStyle = 'rgba(52,72,28,.35)'; cx.beginPath(); cx.ellipse(x + s * .22, y + s * .02, s * .3, s * .09, 0, 0, 7); cx.fill();
    if (d.a === 0) { cx.fillStyle = '#6a4021'; cx.fillRect(x - s * .03, y - s * .2, s * .06, s * .2); cx.fillStyle = '#3f6b36'; cx.beginPath(); cx.moveTo(x, y - s * .95); cx.quadraticCurveTo(x + s * .26, y - s * .3, x, y - s * .12); cx.quadraticCurveTo(x - s * .26, y - s * .3, x, y - s * .95); cx.fill(); cx.fillStyle = '#5a8a48'; cx.beginPath(); cx.moveTo(x, y - s * .95); cx.quadraticCurveTo(x - s * .26, y - s * .3, x, y - s * .12); cx.fill(); }
    else if (d.a === 1) { cx.strokeStyle = '#7a5a3a'; cx.lineWidth = s * .08; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + s * .04, y - s * .3); cx.stroke(); cx.fillStyle = '#7c9651'; for (const [a, b, r] of [[-.15, -.36, .18], [.17, -.38, .19], [.02, -.52, .2]]) { cx.beginPath(); cx.arc(x + a * s, y + b * s, r * s, 0, 7); cx.fill(); } cx.fillStyle = '#9db56a'; cx.beginPath(); cx.arc(x - s * .04, y - s * .56, s * .11, 0, 7); cx.fill(); }
    else { cx.fillStyle = '#b9ad92'; cx.beginPath(); cx.moveTo(x - s * .25, y); cx.lineTo(x - s * .16, y - s * .2); cx.lineTo(x + s * .08, y - s * .26); cx.lineTo(x + s * .25, y); cx.fill(); cx.fillStyle = '#d9cfb8'; cx.beginPath(); cx.moveTo(x - s * .16, y - s * .2); cx.lineTo(x + s * .08, y - s * .26); cx.lineTo(x, y - s * .08); cx.fill(); } }
  function male(t) {
    const { w: B, h: H } = L, teil = q => (t - q.start) / SCHRITT, s = masse.s; cx.setTransform(masse.d, 0, 0, masse.d, 0, 0); cx.fillStyle = '#a8b566'; cx.fillRect(0, 0, masse.b, masse.h);
    cx.fillStyle = '#b6c176'; for (const d of schmuck) if (d.a === 3) { cx.beginPath(); cx.ellipse(X(d.x), Y(d.y), s * d.g * 1.5, s * d.g * .55, 0, 0, 7); cx.fill(); }
    for (let i = 0; i < B * H; i++) { const x = i % B, y = i / B | 0; if (!z.zellen[i]) continue; cx.fillStyle = i === hell && (t / 350 | 0) % 2 ? '#fff3b0' : '#c9bf80'; cx.beginPath(); cx.ellipse(X(x), Y(y), s * .47, s * .47 * K, 0, 0, 7); cx.fill(); }
    for (const c of L.scheiben) { const x = c[0] % B + .5, y = (c[0] / B | 0) + .5; cx.fillStyle = c.includes(hell) && (t / 350 | 0) % 2 ? '#fff3b0' : '#55706e'; cx.beginPath(); cx.ellipse(X(x), Y(y) + s * .05, s * .98, s * .98 * K, 0, 0, 7); cx.fill(); cx.fillStyle = '#93aaa5'; cx.beginPath(); cx.ellipse(X(x), Y(y), s * .96, s * .96 * K, 0, 0, 7); cx.fill(); cx.strokeStyle = '#6d8783'; cx.lineWidth = 2; cx.beginPath(); cx.ellipse(X(x), Y(y), s * .87, s * .87 * K, 0, 0, 7); cx.stroke(); }
    const lauf = dreh ? Math.max(0, Math.min(1, (t - dreh.t) / DAUER)) : 1, flug = Math.min(1, lauf / .78), winkel = (1 - (flug < .5 ? 2 * flug * flug : 1 - 2 * (1 - flug) ** 2)) * -Math.PI / 2, hopp = ruhig ? 0 : Math.sin(Math.PI * flug) * SPRUNG, stauch = ruhig || lauf < .78 ? 1 : 1 - Math.sin((lauf - .78) / .22 * Math.PI) * .09; // hoch, drehen, landen, kurz einfedern
    const stuecke = []; // alles nach Tiefe sortiert malen
    const dazu = (tiefe, tu) => stuecke.push([tiefe, tu]);
    for (let i = 0; i < B * H; i++) { const Z = z.zellen[i]; if (!Z) continue; const x = i % B, y = i / B | 0; let mx = x, my = y, wi = 0; if (dreh && dreh.felder.includes(i)) { wi = winkel; if (dreh.felder.length > 1) { mx = dreh.felder[0] % B + .5; my = (dreh.felder[0] / B | 0) + .5; } }
      const c = Math.cos(wi), n = Math.sin(wi), lege = P => P.map(([a, b]) => { const u = a + x - mx, v = b + y - my; return [mx + u * c - v * n, my + u * n + v * c]; }), arme = Rinne.arme(Z).map(a => a.length > 2 ? [[a[0], a[1]], [a[0], a[2]], [a[1], a[2]]].filter(q => (q[0] + 2) % 4 === q[1]).concat([a.filter(p => !a.includes((p + 2) % 4)).concat(-1)]) : [a]);
      const linien = arme.map(gr => gr.map(q => q[1] === -1 ? [[0, 0], [[0, -.5], [.5, 0], [0, .5], [-.5, 0]][q[0]]] : weg(q, q[0]))), mitte = lege([[0, 0]])[0], unterwegs = !!dreh && dreh.felder.includes(i);
      dazu(mitte[1], () => { cx.save(); if (unterwegs) { const by = Y(my); cx.fillStyle = 'rgba(52,72,28,.4)'; cx.beginPath(); cx.ellipse(X(mitte[0]), Y(mitte[1]), s * (.42 - hopp * .3), s * (.42 - hopp * .3) * K, 0, 0, 7); cx.fill(); cx.translate(0, by - hopp * s); cx.scale(1, stauch); cx.translate(0, -by); } ST = STEIN[L.scheiben.some(s => s.includes(i)) ? 1 : 0]; for (const g of linien) for (const p of g) mauer(lege(p), true); for (const g of linien) { for (const p of g) band(lege(p), .27, HOCH, ST[4]); for (const p of g) band(lege(p), .17, HOCH, ST[5]); for (const p of g) band(lege(p), .15, HOCH - .035, ST[6]);
          if (Z.a === 'x' && g === linien[0]) { /* zweite Rinne liegt als Brücke darüber */ }
          if (!unterwegs) for (const q of f.nass) if (q.i === i && linien[q.n] === g) { const an = Math.max(0, Math.min(1, teil(q))); for (const p of q.arm) if (p !== q.von) { if (q.arm.length === 2) wasser(lege(weg(q.arm, q.von)), an); else { const P = [[0, -.5], [.5, 0], [0, .5], [-.5, 0]]; wasser(lege([P[q.von], [0, 0], P[p]]), an); } } } } ST = STEIN[0]; cx.restore(); }); }
    // Zulauf und Ziele
    const zu = Array.from({ length: 5 }, (_, k) => [-3 + k * .625, L.quelle]); dazu(L.quelle, () => { mauer(zu, false); rinne(zu, true); wasser(zu, 1); });
    for (const y of L.ziele) { const da = f.ziele.find(q => q.y === y), an = da ? teil(da) : 0, k = B - .5; dazu(y, () => { const p = [[k, y], [k + .2, y], [k + .4, y]]; mauer(p, false); rinne(p, !!da); if (da) wasser(p, Math.min(1, an));
        const bx = k + .7, by = y + .1; cx.fillStyle = '#8f5f33'; cx.beginPath(); cx.ellipse(X(bx), Y(by) + s * .05, s * .31, s * .24, 0, 0, 7); cx.fill(); cx.fillStyle = '#fff0cf'; cx.beginPath(); cx.ellipse(X(bx), Y(by) - s * .06, s * .31, s * .23, 0, 0, 7); cx.fill(); cx.fillStyle = an > 1 ? '#34b9d8' : '#cbb083'; cx.beginPath(); cx.ellipse(X(bx), Y(by) - s * .06, s * .24, s * .17, 0, 0, 7); cx.fill();
        if (an > 1) { fall(k - .1, y, 1, t, an - 1); } else { cx.fillStyle = '#c8402f'; const fx = X(bx), fy = Y(by) - s * .08; cx.fillRect(fx - 1.5, fy - s * .62, 3, s * .62); cx.beginPath(); cx.moveTo(fx, fy - s * .62); cx.lineTo(fx - s * .3, fy - s * .5); cx.lineTo(fx, fy - s * .36); cx.fill(); } }); }
    for (const o of f.offen) if (!(dreh && dreh.felder.includes(o.y * B + o.x))) dazu(o.y + Rinne.DY[o.p] * .5 + (o.p === 0 ? -.2 : .05), () => fall(o.x, o.y, o.p, t, teil(o)));
    for (const d of schmuck) if (d.a < 3) dazu(d.y, () => deko(d));
    stuecke.sort((a, b) => a[0] - b[0]).forEach(q => q[1]());
    // Schild mit den übrigen Zügen
    $('zuege').textContent = z.zuege;
  }
  function miss() { const r = cv.getBoundingClientRect(); if (!r.width) return; const d = Math.min(2, devicePixelRatio || 1); cv.width = r.width * d; cv.height = r.height * d; const s = Math.min(r.width / (L.w + 1.15), (r.height - 50) / (L.h * K + .55), 120); K = Math.max(.74, Math.min(.92, (r.height - 60) / s / (L.h + .7))); masse = { s, d, b: r.width, h: r.height, x: (r.width - (L.w + 1.15) * s) / 2 + s * .62, y: 50 + (r.height - 50) / 2 - (L.h - 1) / 2 * K * s + s * .14 }; }
  let letzt = 0; function bild(t) { if (!cv || !cv.isConnected || $('brett').hidden) { laeuft = 0; return; } laeuft = requestAnimationFrame(bild); if (!masse || (t - letzt < 30 && !dreh)) return; letzt = t; if (dreh && t - dreh.t > DAUER) dreh = null; male(t); }
  function neuFliessen(vonVorn) { // nur wo sich der Lauf ändert, fließt das Wasser neu. Bleibt alles gleich, gibt es auch keinen Ton
    const alt = vonVorn || !f ? new Map() : new Map([...f.nass, ...f.offen, ...f.ziele].map(q => [q.id, q])), jetzt = performance.now(), ab = jetzt + (vonVorn ? 0 : DAUER); let neu = 0;
    f = Rinne.fliesse({ ...L, zellen: z.zellen }); const alle = [...f.nass, ...f.offen, ...f.ziele].sort((a, b) => a.tiefe - b.tiefe);
    for (const q of alle) { const a = alt.get(q.id); q.frisch = !a || !!(q.nach && q.nach.frisch); q.start = q.frisch ? Math.max(ab, q.nach ? q.nach.start + SCHRITT : 0) : a.start; if (q.frisch) neu++; }
    if (!neu) return;
    const ende = Math.max(...[...f.offen, ...f.ziele].filter(q => q.frisch).map(q => q.start), jetzt); clearTimeout(neuFliessen.uhr); w.wasser(0);
    neuFliessen.uhr = setTimeout(() => { if ($('brett').hidden) return; w.wasser(f.ziele.some(q => q.frisch) ? 1 : .55); if (f.fertig) sieg(); neuFliessen.uhr = setTimeout(() => w.wasser(0), PLAETSCHERN); }, ende - jetzt + 120);
  }
  const sterne = () => z.extra ? 1 : z.zuege >= L.zuege - L.par - 2 ? 3 : z.zuege >= (L.zuege - L.par) / 2 ? 2 : 1;
  function sieg() { setTimeout(() => { if (!$('brett').hidden && gewonnen) { w.wasser(0); w.geschafft(`Das Wasser läuft. Du hattest noch ${z.zuege === 1 ? 'einen Zug' : z.zuege + ' Züge'} übrig.`, sterne()); } }, 1500); }
  function leer() { blatt('<h2>Keine Züge mehr</h2><p class="klein">Das Wasser ist noch nicht am Ziel. Du kannst neu anfangen oder dir mit 3 Aufgaben 8 Züge dazuverdienen.</p><button class="haupt" data-a="mehr">8 Züge verdienen</button><button class="zweit" data-a="neu">Neu anfangen</button>', { neu: () => w.vorher(anfang), mehr: () => w.lerne(ok => { if (ok) { z.zuege += 8; z.extra = true; sichere(); } else leer(); }) }); }
  function anfang() { z.zellen = JSON.parse(JSON.stringify(L.zellen)); z.zuege = L.zuege; z.extra = false; gewonnen = false; hell = -1; sichere(); neuFliessen(true); }
  new ResizeObserver(() => { if (cv && cv.isConnected) miss(); }).observe($('brett'));
  return {
    id: 'aqua', name: 'Wasser marsch!', musik: 'aqua', anzahl: AQUA.length, faecher: 'Sachwissen und Englisch', text: 'Dreh die Teile vom Aquädukt, bis das Wasser in der Stadt ankommt.', unter: i => ROM_ZIELE[(i - 1) / 4 | 0], sterne: true,
    themen: ['roemer', 'wasser', 'karte', 'vokabeln', 'griechen', 'landschaften', 'trennen', 'gegenwart', 'mittelalter', 'deutschland', 'wirbeltiere', 'fragen_en', 'aegypten', 'kontinente', 'fische', 'vergangenheit', 'zeit', 'bausteine_en'].filter(istDran),
    hilfe: '<p>Das Wasser kommt von links. Tipp auf ein Teil, dann dreht es sich. Bring das Wasser bis zum Brunnen rechts.</p><p>Das Schild zeigt, wie viele Züge du noch hast. Je mehr übrig bleiben, desto mehr Sterne gibt es. Zeit hast du so viel, wie du willst.</p><p>Nicht jedes Teil gehört zum Weg. Blaugraue Teile stehen auf einer Drehscheibe. Tippst du eins an, drehen sich alle vier zusammen. Stehen rechts zwei Brunnen, brauchen beide Wasser.</p>',
    starte(nr, feld, lauf) {
      stufe = nr; const saat = lauf ? lauf.saat : nr * 100 + w.runde(nr); L = Rinne.baue(nr, saat); feld.innerHTML = '<div id="aqua"><canvas aria-label="Aquädukt. Tipp auf ein Teil, um es zu drehen."></canvas><div id="schild"><b id="zuege"></b> Züge</div></div>'; cv = feld.querySelector('canvas'); cx = cv.getContext('2d');
      const rnd = Zahlen.zufall(saat + 5); schmuck = []; for (let i = 0; i < 26; i++) schmuck.push({ x: rnd() * 30 - 15 + L.w / 2, y: rnd() * (L.h + 3) - 2, g: .6 + rnd() * .5, a: 3 });
      for (let i = 0; i < L.w * L.h; i++) if (!L.zellen[i] && !L.scheiben.flat().includes(i)) schmuck.push({ x: i % L.w, y: (i / L.w | 0) + .2, g: .75 + rnd() * .15, a: rnd() * 3 | 0 });
      for (let i = 0; i < 70; i++) { const x = rnd() * 26 - 13 + L.w / 2, y = rnd() * (L.h + 4) - 2.5; if ((x < -1.1 || x > L.w + 1.1 || y < -1.1 || y > L.h + .3) && Math.abs(y - L.quelle) > .8) schmuck.push({ x, y, g: .8 + rnd() * .4, a: rnd() * 3 | 0 }); }
      z = lauf || { saat }; gewonnen = false; hell = -1; dreh = null; if (lauf) neuFliessen(true); else anfang(); miss(); if (!laeuft) laeuft = requestAnimationFrame(bild); if (z.zuege <= 0 && !f.fertig) leer(); gewonnen = f.fertig;
      cv.onclick = e => { if (gewonnen || !masse) return; const r = cv.getBoundingClientRect(), x = Math.round((e.clientX - r.left - masse.x) / masse.s), y = Math.round(((e.clientY - r.top - masse.y) / masse.s + HOCH * .5) / K), i = y * L.w + x; if (x < 0 || y < 0 || x >= L.w || y >= L.h || !z.zellen[i]) return;
        if (z.zuege <= 0) return leer(); hell = -1; const felder = Rinne.drehe({ ...L, zellen: z.zellen }, i); z.zuege--; dreh = { felder, t: performance.now() }; w.klang('stein'); neuFliessen(); gewonnen = f.fertig; sichere(); if (!gewonnen && z.zuege <= 0) setTimeout(leer, 700); };
    },
    neu: () => blatt('<h2>Level neu anfangen?</h2><button class="haupt" data-a="ja">Neu anfangen</button><button class="zweit" data-a="nein">Weiterspielen</button>', { ja: () => w.vorher(anfang), nein() {} }),
    tipp() { // erstes Teil auf dem Lösungsweg, das noch falsch steht
      const wegL = Rinne.fliesse({ ...L, zellen: L.loesung }).nass.sort((a, b) => a.tiefe - b.tiefe), gleich = i => { const a = z.zellen[i], b = L.loesung[i], q = c => JSON.stringify(Rinne.arme(c).map(x => [...x].sort()).sort()); return a && b && q(a) === q(b); };
      const n = wegL.find(q => !gleich(q.i)); if (!n) return ''; hell = n.i; return 'Schau dir das blinkende Teil an. Es steht noch nicht richtig.';
    },
    leicht: ['roemer', 'vokabeln', 'wasser', 'karte', 'wirbeltiere', 'kontinente', 'griechen', 'gegenwart', 'deutschland', 'fische'].filter(istDran), sichern: sichere,
    test: () => ({ L, z, f, masse, dreh: i => { const x = i % L.w, y = i / L.w | 0; return [X(x), Y(y, HOCH * .5)]; } })
  };
}
