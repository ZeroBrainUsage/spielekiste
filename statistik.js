// Kleine Tagesstatistik, nur auf diesem Gerät: [Sekunden gelernt, Sekunden gespielt, richtige Aufgaben, geraten]
// Zeit zählt nur, solange die Seite zu sehen ist und in den letzten RUHIG Sekunden jemand getippt hat.
const RUHIG = 150, TAGE_BEHALTEN = 60;
function Statistik({ lies, merke, lernt, spielt }) {
  const heute = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  let letzter = Date.now(), offen = [0, 0, 0, 0];
  const sichere = () => { if (!offen.some(Boolean)) return; const t = lies('tage', {}), k = heute(), alt = t[k] || [0, 0, 0, 0]; t[k] = alt.map((x, i) => x + offen[i]); offen = [0, 0, 0, 0];
    for (const x of Object.keys(t).sort().slice(0, -TAGE_BEHALTEN)) delete t[x]; merke('tage', t); };
  for (const art of ['pointerdown', 'keydown']) document.addEventListener(art, () => { letzter = Date.now(); }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) sichere(); }); window.addEventListener('pagehide', sichere);
  setInterval(() => { if (document.hidden || Date.now() - letzter > RUHIG * 1000) return; if (lernt()) offen[0]++; else if (spielt()) offen[1]++; if (offen[0] + offen[1] >= 10) sichere(); }, 1000);
  const dauer = s => s < 60 ? (s ? 'unter 1 min' : '0 min') : s < 3600 ? `${Math.floor(s / 60)} min` : `${Math.floor(s / 3600)} h ${Math.floor(s % 3600 / 60)} min`;
  const name = k => { const d = new Date(k + 'T12:00'), g = new Date(); if (k === heute()) return 'Heute'; g.setDate(g.getDate() - 1); return k === heute(g) ? 'Gestern' : `${['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][d.getDay()]}, ${d.getDate()}.${d.getMonth() + 1}.`; };
  return {
    aufgabe(gut, geraten) { if (gut) offen[2]++; if (geraten) offen[3]++; sichere(); },
    tafel() { sichere(); const t = lies('tage', {}), k = Object.keys(t).sort().reverse().slice(0, 14);
      if (!k.length) return '';
      return `<h3>Tag für Tag</h3><table id="tage"><tr><th></th><th>gelernt</th><th>gespielt</th><th>richtig</th><th>geraten</th></tr>${k.map(d => `<tr><th>${name(d)}</th><td>${dauer(t[d][0])}</td><td>${dauer(t[d][1])}</td><td>${t[d][2]}</td><td>${t[d][3]}</td></tr>`).join('')}</table><p class="klein">„Geraten“ heißt: falsch und so schnell getippt, dass man die Aufgabe kaum lesen konnte. Diese Zahlen bleiben nur auf diesem Gerät.</p>`; }
  };
}
