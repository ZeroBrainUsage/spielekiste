// Kleine Tagesstatistik, nur auf diesem Gerät: [Sekunden gelernt, Sekunden gespielt, richtige Aufgaben, geraten, dann Spielsekunden je Spiel in der Reihenfolge von SPIELE]. Tage von vor dem 30.12.2026 haben nur die ersten vier Zahlen.
// Zeit zählt nur, solange die Seite zu sehen ist und in den letzten RUHIG Sekunden jemand getippt hat.
const RUHIG = 150, TAGE_BEHALTEN = 60, SPIELE = [['tiefgang', 'Tiefgang'], ['krimi', 'Fall gelöst'], ['sudoku', 'Sudoku'], ['aqua', 'Wasser marsch!']];
function Statistik({ lies, merke, lernt, spielt }) {
  const heute = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  let letzter = Date.now(), offen = Array(8).fill(0);
  const sichere = () => { if (!offen.some(Boolean)) return; const t = lies('tage', {}), k = heute(), alt = t[k] || []; t[k] = offen.map((x, i) => x + (alt[i] || 0)); offen = Array(8).fill(0);
    for (const x of Object.keys(t).sort().slice(0, -TAGE_BEHALTEN)) delete t[x]; merke('tage', t); };
  for (const art of ['pointerdown', 'keydown']) document.addEventListener(art, () => { letzter = Date.now(); }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) sichere(); }); window.addEventListener('pagehide', sichere);
  setInterval(() => { if (document.hidden || Date.now() - letzter > RUHIG * 1000) return; if (lernt()) offen[0]++; else { const i = SPIELE.findIndex(x => x[0] === spielt()); if (i >= 0) { offen[1]++; offen[4 + i]++; } } if (offen[0] + offen[1] >= 10) sichere(); }, 1000);
  const dauer = s => s < 60 ? (s ? 'unter 1 min' : '0 min') : s < 3600 ? `${Math.floor(s / 60)} min` : `${Math.floor(s / 3600)} h ${Math.floor(s % 3600 / 60)} min`;
  const name = k => { const d = new Date(k + 'T12:00'), g = new Date(); if (k === heute()) return 'Heute'; g.setDate(g.getDate() - 1); return k === heute(g) ? 'Gestern' : `${['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][d.getDay()]}, ${d.getDate()}.${d.getMonth() + 1}.`; };
  return {
    aufgabe(gut, geraten) { if (gut) offen[2]++; if (geraten) offen[3]++; sichere(); },
    tafel() { sichere(); const t = lies('tage', {}), k = Object.keys(t).sort().reverse().slice(0, 14);
      if (!k.length) return '<p class="klein">Noch nichts gezählt.</p>';
      const block = d => { const w = t[d], je = SPIELE.map((x, i) => [x[1], w[4 + i] || 0]), rest = w[1] - je.reduce((n, x) => n + x[1], 0); if (rest > 0) je.push(['noch nicht aufgeteilt', rest]);
        return `<section><h3>${name(d)}</h3><p><b>Gelernt</b><b>${dauer(w[0])}</b></p><p><span>richtige Aufgaben</span><span>${w[2]}</span></p><p><span>geraten</span><span>${w[3]}</span></p><p><b>Gespielt</b><b>${dauer(w[1])}</b></p>${je.filter(x => x[1]).map(x => `<p><span>${x[0]}</span><span>${dauer(x[1])}</span></p>`).join('')}</section>`; };
      return k.map(block).join('') + '<p class="klein">Gezählt wird nur, solange das Spiel offen ist und jemand tippt. „Geraten“ heißt: falsch und so schnell, dass man die Aufgabe kaum lesen konnte. Alles bleibt auf diesem Gerät.</p>'; }
  };
}
