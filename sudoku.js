// Sudoku: 4x4, 6x6 und 9x9. Jedes Rätsel wird erzeugt und ist immer ohne Raten lösbar.
const SUDOKU = [[4, 8], [4, 6], [6, 22], [6, 20], [6, 18], [6, 16], [6, 14], [6, 13], [9, 48], [9, 45], [9, 42], [9, 40], [9, 38], [9, 36], [9, 34], [9, 33], [9, 32], [9, 31], [9, 30], [9, 29]]; // [Größe, vorgegebene Zahlen]
const Zahlen = {
  zufall: saat => { let s = saat >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; },
  haus: {},
  haeuser(n) { if (this.haus[n]) return this.haus[n]; const h = n === 4 ? 2 : n === 6 ? 2 : 3, b = n / h, H = []; for (let i = 0; i < n; i++) { H.push(Array.from({ length: n }, (_, j) => i * n + j), Array.from({ length: n }, (_, j) => j * n + i), Array.from({ length: n }, (_, j) => ((i / h | 0) * h + (j / b | 0)) * n + (i % h) * b + j % b)); }
    const nah = Array.from({ length: n * n }, (_, c) => [...new Set(H.filter(x => x.includes(c)).flat())].filter(x => x !== c)); return this.haus[n] = { H, nah, h, b }; },
  kann(n, w, c) { let m = (1 << n + 1) - 2; for (const x of this.haeuser(n).nah[c]) m &= ~(1 << w[x]); return m; },
  naechstes(n, w) { // [Feld, Zahl], das man sicher weiß
    const K = w.map((v, c) => v ? 0 : this.kann(n, w, c));
    for (let c = 0; c < w.length; c++) if (K[c] && !(K[c] & K[c] - 1)) return [c, Math.log2(K[c]), null];
    for (const h of this.haeuser(n).H) for (let v = 1; v <= n; v++) { let wo = -1, z = 0; for (const c of h) if (K[c] >> v & 1) { z++; wo = c; } if (z === 1) return [wo, v, h]; }
    return null;
  },
  loese(n, w) { w = [...w]; for (let s; (s = this.naechstes(n, w));) w[s[0]] = s[1]; return w; },
  baue(n, ziel, saat) {
    const rnd = this.zufall(saat), misch = a => { a = [...a]; for (let i = a.length; i-- > 1;) { const j = rnd() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    let best = null;
    for (let v = 0; v < 12; v++) {
      const l = Array(n * n).fill(0); const fuelle = () => { let c = -1, k = 0, z = 99; for (let i = 0; i < l.length; i++) if (!l[i]) { const m = this.kann(n, l, i); let q = 0; for (let x = m; x; x &= x - 1) q++; if (q < z) { z = q; c = i; k = m; } } if (c < 0) return true; for (const x of misch(Array.from({ length: n }, (_, i) => i + 1))) if (k >> x & 1) { l[c] = x; if (fuelle()) return true; } l[c] = 0; return false; }; fuelle();
      const r = [...l]; let da = n * n; for (const c of misch(l.map((_, i) => i))) { if (da <= ziel) break; const alt = r[c]; r[c] = 0; if (this.loese(n, r).every(Boolean)) da--; else r[c] = alt; }
      if (!best || da < best.da) best = { raetsel: r, loesung: l, da }; if (da <= ziel) break;
    }
    return best;
  }
};
function Sudoku(w) {
  const { $, sag } = w; let n, S, z, an, notiz, nah, h, b, hell = [];
  const wert = c => S.raetsel[c] || z.werte[c], sichere = () => w.merkeLauf(z);
  function zeichne() {
    const v = an >= 0 ? wert(an) : 0; let t = '';
    for (let c = 0; c < n * n; c++) {
      const x = wert(c), doppelt = x && nah[c].some(o => wert(o) === x), s = c % n, y = c / n | 0;
      t += `<button data-c="${c}" class="${[S.raetsel[c] && 'fest', c === an && 'an', an >= 0 && nah[an].includes(c) && 'nah', v && x === v && c !== an && 'gleich', doppelt && 'doppelt', hell.includes(c) && 'hell', (s + 1) % b === 0 && s < n - 1 && 'r', (y + 1) % h === 0 && y < n - 1 && 'u'].filter(Boolean).join(' ')}" aria-label="Reihe ${y + 1}, Spalte ${s + 1}${x ? ', ' + x : ', leer'}">${x || (z.notizen[c] || []).map(q => `<i style="grid-area:${((q - 1) / 3 | 0) + 1}/${(q - 1) % 3 + 1}">${q}</i>`).join('')}</button>`;
    }
    $('gitter').innerHTML = t;
    $('ziffern').innerHTML = Array.from({ length: n }, (_, i) => { let q = 0; for (let c = 0; c < n * n; c++) if (wert(c) === i + 1) q++; return `<button data-z="${i + 1}" ${q >= n ? 'class="voll"' : ''}>${i + 1}</button>`; }).join('') + `<button data-z="weg" class="wort">Löschen</button><button data-z="notiz" class="wort" aria-pressed="${notiz}">Notiz</button><button data-z="zurueck" class="wort" ${z.verlauf.length ? '' : 'disabled'}>Zurück</button>`;
  }
  function setze(x) {
    if (x === 'notiz') { notiz = !notiz; return zeichne(); }
    if (x === 'zurueck') { const v = z.verlauf.pop(); if (v) { z.werte[v[0]] = v[1]; z.notizen = v[2]; an = v[0]; } zeichne(); return sichere(); }
    if (an < 0) return sag('Tipp zuerst auf ein leeres Feld.', 3); if (S.raetsel[an]) return sag('Diese Zahl ist vorgegeben.', 2);
    z.verlauf.push([an, z.werte[an], JSON.parse(JSON.stringify(z.notizen))]); if (z.verlauf.length > 60) z.verlauf.shift(); hell = [];
    if (x === 'weg') { z.werte[an] = 0; delete z.notizen[an]; }
    else if (notiz) { if (z.werte[an]) return; const m = new Set(z.notizen[an] || []); m.delete(x) || m.add(x); z.notizen[an] = [...m]; }
    else { z.werte[an] = z.werte[an] === x ? 0 : x; delete z.notizen[an]; if (z.werte[an]) for (const c of nah[an]) if (z.notizen[c]) z.notizen[c] = z.notizen[c].filter(q => q !== x); w.klang('setzen'); }
    zeichne(); sichere();
    for (let c = 0; c < n * n; c++) if (wert(c) !== S.loesung[c]) { if (S.raetsel.every((_, i) => wert(i)) ) return w.fest('Noch nicht gelöst: Die roten Zahlen kommen doppelt vor.'); return w.fest(''); }
    w.geschafft('Alle Zahlen stehen richtig.');
  }
  const taste = e => { if ($('brett').hidden || !$('gitter') || !$('blatt').hidden) return; const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[e.key]; if (d) { an = Math.max(0, Math.min(n * n - 1, an + d)); zeichne(); e.preventDefault(); } else if (+e.key >= 1 && +e.key <= n) setze(+e.key); else if (e.key === 'Backspace' || e.key === 'Delete') setze('weg'); };
  document.addEventListener('keydown', taste);
  return {
    id: 'sudoku', name: 'Sudoku', musik: 'sudoku', musikWahl: true, anzahl: SUDOKU.length, tippNach: i => SUDOKU[i - 1][0] > 6 ? 8 : 5, // Minuten
    faecher: 'Mathe', text: 'Ruhig knobeln. Es beginnt klein mit 4 Zahlen und wächst bis 9.', unter: i => SUDOKU[i - 1][0] + ' × ' + SUDOKU[i - 1][0],
    themen: ['rechnen', 'runden', 'einheiten', 'flaeche', 'quadrate'],
    hilfe: '<p>In jeder Reihe, in jeder Spalte und in jedem dick umrandeten Block kommt jede Zahl genau einmal vor.</p><p>Tipp auf ein leeres Feld und dann unten auf eine Zahl. Kommt eine Zahl doppelt vor, wird sie rot.</p><p>Mit <b>Notiz</b> schreibst du kleine Zahlen in ein Feld, wenn du noch nicht sicher bist.</p><p>Du musst nie raten. Such eine Reihe, eine Spalte oder einen Block, in dem nur noch wenig fehlt.</p>',
    starte(stufe, feld, lauf) {
      const saat = lauf ? lauf.saat : stufe * 100 + w.runde(stufe); n = SUDOKU[stufe - 1][0]; S = Zahlen.baue(n, SUDOKU[stufe - 1][1], saat); ({ nah, h, b } = Zahlen.haeuser(n)); an = -1; notiz = false; hell = [];
      z = lauf || { saat, werte: Array(n * n).fill(0), notizen: {}, verlauf: [] };
      feld.innerHTML = `<div id="sudoku" class="n${n}" style="--n:${n}"><div id="gitter"></div><div id="ziffern"></div></div>`; zeichne();
      $('gitter').onclick = e => { const f = e.target.closest('button'); if (f) { an = +f.dataset.c; zeichne(); } };
      $('ziffern').onclick = e => { const f = e.target.closest('button'); if (f) setze(+f.dataset.z || f.dataset.z); };
    },
    tipp() {
      const falsch = z.werte.findIndex((x, c) => x && x !== S.loesung[c]); if (falsch >= 0) { an = falsch; hell = []; zeichne(); return 'Die Zahl im markierten Feld stimmt noch nicht.'; }
      const s = Zahlen.naechstes(n, S.raetsel.map((_, c) => wert(c))); if (!s) return ''; hell = s[2] || []; an = s[2] ? -1 : s[0]; zeichne();
      return s[2] ? `Schau auf den hellen Bereich. Die ${s[1]} passt dort nur in ein Feld.` : 'Im markierten Feld ist nur noch eine Zahl möglich.';
    },
    leicht: ['rechnen', 'runden', 'einheiten', 'quadrate', 'flaeche'], sichern: sichere,
    test: () => ({ S, z })
  };
}
