// Bereich für Eltern im Lernstand, mit PIN. Die PIN wird auf dem Gerät festgelegt und dort nur als Prüfwert gespeichert, nie im Spiel selbst.
// Das schützt vor neugierigen Blicken im Spiel, nicht vor jemandem mit Entwicklerwerkzeugen.
const PIN_VERSUCHE = 5, PIN_PAUSE = 5; // nach so vielen falschen Eingaben so viele Minuten warten, bei jeder weiteren wieder
function Eltern({ $, blatt, lies, merke, tage, beiTaste }) {
  const pruefwert = (s, salz) => { let a = 2166136261, b = 5381; const t = salz + s; for (let r = 0; r < 3000; r++) for (let i = 0; i < t.length; i++) { a = Math.imul(a ^ t.charCodeAt(i) ^ r, 16777619) >>> 0; b = (Math.imul(b, 33) ^ a) >>> 0; } return a.toString(36) + b.toString(36); };
  const zufallsZahl = n => Array.from(crypto.getRandomValues(new Uint32Array(n)), x => x % 10).join('');
  const daten = () => lies('eltern', null), sichere = d => merke('eltern', d);
  function eingabe({ titel, text, laenge = 4, warnung = '', extra = '', knoepfe = {}, fertig }) {
    let ein = ''; blatt(`<h2>${titel}</h2><p class="klein">${text}</p><p id="pinHinweis" role="status">${warnung}</p><p id="pinPunkte" aria-live="off"></p><div id="tasten">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-z="${n}">${n}</button>`).join('')}<button data-z="zurueck" aria-label="Letzte Ziffer löschen">←</button><button data-z="0">0</button><button data-a="zu" class="wort">Zurück</button></div>${extra}`, { zu() {}, ...knoepfe });
    const feld = $('pinPunkte'), zeige = () => { feld.innerHTML = Array.from({ length: laenge }, (_, i) => `<i class="${i < ein.length ? 'da' : ''}"></i>`).join(''); };
    const druck = z => { if (!feld.isConnected || z === 'ok') return; ein = z === 'zurueck' ? ein.slice(0, -1) : ein.length < laenge ? ein + z : ein; zeige(); if (ein.length === laenge && z !== 'zurueck') { const fertigeZahl = ein; ein = ''; setTimeout(() => { if (feld.isConnected && !$('blatt').hidden) fertig(fertigeZahl); }, 180); } };
    beiTaste(druck); $('tasten').addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (b) druck(b.dataset.z); }); zeige();
  }
  function festlegen(warnung = '') {
    eingabe({ titel: daten() ? 'Neue PIN' : 'Für Eltern', text: daten() ? 'Wähl eine neue PIN mit 4 Ziffern.' : 'Hier sehen Eltern, wie lange gelernt und gespielt wurde. Eltern legen dafür jetzt eine PIN mit 4 Ziffern fest.', warnung, fertig: p => eingabe({ titel: 'Noch einmal', text: 'Gib dieselbe PIN zur Sicherheit noch einmal ein.', fertig: q => {
      if (p !== q) return festlegen('Die beiden Eingaben waren verschieden. Fang noch einmal an.');
      const s = zufallsZahl(12), code = zufallsZahl(8); sichere({ s, p: pruefwert(p, s), e: pruefwert(code, s), falsch: 0, bis: 0, daneben: 0 });
      blatt(`<h2>PIN ist gespeichert</h2><p class="klein">Schreib dir diesen Ersatzcode auf. Damit kannst du eine neue PIN festlegen, falls du sie vergisst. Er wird nur jetzt gezeigt.</p><p id="ersatzcode">${code.slice(0, 4)} ${code.slice(4)}</p><button class="haupt" data-a="ok">Aufgeschrieben</button>`, { ok: () => zeigeTage(0) });
    } }) });
  }
  function gesperrt() { const d = daten(), min = Math.ceil((d.bis - Date.now()) / 60000); if (min <= 0) return false; blatt(`<h2>Kurz gesperrt</h2><p class="klein">Zu viele falsche Eingaben. In ${Math.min(min, PIN_PAUSE)} ${min === 1 ? 'Minute' : 'Minuten'} geht es wieder.</p><button class="haupt" data-a="ok">Schließen</button>`, { ok() {} }); return true; }
  function daneben() { const d = daten(); d.falsch++; d.daneben++; if (d.falsch >= PIN_VERSUCHE) d.bis = Date.now() + PIN_PAUSE * 60000; sichere(d); }
  function fragen(warnung = '') {
    { const d = daten(); if (d.bis > Date.now() + PIN_PAUSE * 60000) { d.bis = Date.now() + PIN_PAUSE * 60000; sichere(d); } } // falls die Uhr verstellt war
    if (gesperrt()) return;
    eingabe({ titel: 'Für Eltern', text: 'Bitte die PIN eingeben.', warnung, extra: '<button class="zweit" data-a="vergessen">PIN vergessen</button>', knoepfe: { vergessen: () => ersatz() }, fertig: p => {
      const d = daten(); if (pruefwert(p, d.s) !== d.p) { daneben(); return fragen('Das war nicht die richtige PIN.'); }
      const n = d.daneben; Object.assign(d, { falsch: 0, bis: 0, daneben: 0 }); sichere(d); zeigeTage(n);
    } });
  }
  function ersatz(warnung = '') {
    if (gesperrt()) return;
    eingabe({ titel: 'PIN vergessen', text: 'Gib den Ersatzcode mit 8 Ziffern ein, den du beim Festlegen aufgeschrieben hast. Spielstände bleiben erhalten. Ohne diesen Code hilft nur, in Safari die Daten dieser Website zu löschen. Dabei gehen auch alle Spielstände verloren.', laenge: 8, warnung, fertig: c => {
      const d = daten(); if (pruefwert(c, d.s) !== d.e) { daneben(); return ersatz('Dieser Ersatzcode stimmt nicht.'); } Object.assign(d, { falsch: 0, bis: 0 }); sichere(d); festlegen();
    } });
  }
  function zeigeTage(n) {
    blatt(`<h2>Für Eltern</h2>${n ? `<p id="pinHinweis">Seit dem letzten Mal wurde ${n}-mal eine falsche PIN oder ein falscher Ersatzcode eingegeben.</p>` : ''}<div id="elternTage">${tage()}</div><button class="haupt" data-a="ok">Schließen</button><button class="zweit" data-a="neu">PIN ändern</button>`, { ok: weg, neu: () => festlegen() });
  }
  const weg = () => { const e = $('elternTage'); if (e) e.innerHTML = ''; };
  document.addEventListener('visibilitychange', () => { if (document.hidden && $('elternTage') && !$('blatt').hidden) { weg(); $('blatt').hidden = true; } }); // nicht offen liegen lassen
  return { oeffne: () => daten() ? fragen() : festlegen() };
}
