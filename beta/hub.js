// Startseite mit allen Spielen, Level-Auswahl und Freischalten. Wird am Ende von index.html gestartet.
function starteHub({ $, blatt, lies, merke, lernblock, startseite, bootBild, eins }) {
  let spiel = null, stufe = 0, tippUhr = 0, sagUhr = 0; const spiele = [];
  const echt = id => lies('sp-' + id, {}).offen || 1, alles = () => lies('alles-offen', false);
  const stand = id => { const s = { offen: 1, sterne: {}, runden: {}, ...lies('sp-' + id, {}) }; if (alles()) s.offen = spiele.find(x => x.id === id).anzahl; return s; }, sichere = (id, s) => merke('sp-' + id, alles() ? { ...s, offen: echt(id) } : s);
  let bleibt = null, spricht = false; // { text, knopf, tu }: steht so lange oben, bis das Spiel es ändert
  const zeigeFest = () => { spricht = false; $('zeile').textContent = bleibt ? bleibt.text : ''; if (bleibt && bleibt.knopf) $('zeile').innerHTML = `<button id="festKnopf">${bleibt.knopf}</button>`; tippBereit(); };
  const sag = (t, s = 4) => { spricht = true; $('zeile').textContent = t; clearTimeout(sagUhr); sagUhr = setTimeout(zeigeFest, s * 1000); };
  const fest = (text, knopf, tu) => { clearTimeout(sagUhr); bleibt = text || knopf ? { text, knopf, tu } : null; zeigeFest(); };
  const zeige = welche => { for (const id of ['hub', 'start', 'stufen', 'brett']) $(id).hidden = id !== welche; $('spiel').hidden = true; };
  function werkzeug(id) { return { $, blatt, sag, fest, klang: n => Klang.spiele(n), wasser: v => Klang.wasser(v), runde: n => stand(id).runden[n] || 0, merkeLauf: z => merke('lauf-' + id, { stufe, z }), geschafft, lerne: fertig => lerne(fertig), vorher }; }
  spiele.push(Krimi(werkzeug('krimi')), Sudoku(werkzeug('sudoku')), Aqua(werkzeug('aqua')));

  // ---------- Startseite ----------
  const BILD = {
    tiefgang: () => bootBild('kutter'),
    krimi: () => `<svg viewBox="0 0 170 104" aria-hidden="true"><path d="M20 0h75v60H20z" fill="#5a4c8c"/><path d="M95 0h75v104H95z" fill="#35707c"/><path d="M20 60h75v44H20z" fill="#82475f"/><path d="M95 0v34M95 58v46M20 60h30M72 60h23" stroke="#120d1c" stroke-width="7"/><g transform="translate(24 4) scale(.5)">${DINGBILD.K}</g><g transform="translate(112 48) scale(.52)">${DINGBILD.R}</g><g transform="translate(28 66) scale(.36)">${DINGBILD.t}</g><circle cx="79" cy="30" r="13" fill="#ffc23d" stroke="#120d1c" stroke-width="2.5"/><circle cx="127" cy="26" r="13" fill="#ff7f6e" stroke="#120d1c" stroke-width="2.5"/><g font-size="17" font-weight="700" text-anchor="middle" fill="#120d1c"><text x="79" y="36">A</text><text x="127" y="32">B</text></g></svg>`,
    sudoku: () => { const z = '53..7.6.195.'.split(''); return `<svg viewBox="0 0 170 104" aria-hidden="true"><g transform="translate(38 -9) rotate(6 60 60)"><path d="M0 0h120v120H0z" fill="#f7faf6"/><path d="M30 0v120M60 0v120M90 0v120M0 30h120M0 60h120M0 90h120" stroke="#9fb0bd" stroke-width="1.5"/><path d="M0 0h120v120H0zM90 0v120M0 90h120" fill="none" stroke="#1f2f52" stroke-width="4"/><g font-size="23" font-weight="700" text-anchor="middle" fill="#1f2f52">${z.map((q, i) => q === '.' ? '' : `<text x="${i % 4 * 30 + 15}" y="${(i / 4 | 0) * 30 + 23}" ${i === 4 ? 'fill="#c8402f"' : ''}>${q}</text>`).join('')}</g></g></svg>`; },
    aqua: () => { const b = x => `<path d="M${x} 104V78q0-11 10-11t10 11v26z" fill="#6a4021"/>`; return `<svg viewBox="0 0 170 104" aria-hidden="true"><path d="M0 48h118q14 0 14 14v42H0z" fill="#c98f55"/>${[4, 30, 56, 82].map(b).join('')}<path d="M0 34h122q22 0 22 24H0z" fill="#fff0cf"/><path d="M0 40h118q17 0 17 14h-13q0-6-8-6H0z" fill="#34b9d8"/><path d="M122 54h13v42h-13z" fill="#34b9d8"/><path d="M126 58v36M131 56v40" stroke="#c9f6fb" stroke-width="1.6" stroke-dasharray="7 5"/><ellipse cx="129" cy="97" rx="21" ry="6" fill="#a5ecf5"/></svg>`; }
  };
  function hub() {
    Klang.wasser(0); Klang.musik(null); Klang.ruhe(); spiel = null; zeige('hub');
    const best = lies('best', {}), offen = $('karten').querySelectorAll('button:not(.zu)').length;
    const kachel = (id, name, text, zeile) => `<button class="kachel ${id}" data-s="${id}">${BILD[id]()}<span><b>${name}</b>${text}<i>${zeile}</i></span></button>`;
    $('spiele').innerHTML = kachel('tiefgang', 'Tiefgang', 'Plane U-Boot-Routen auf dem Meeresgrund.', `${offen} von ${$('karten').querySelectorAll('button').length} Karten frei`) + spiele.map(s => { const st = stand(s.id), n = Object.keys(st.sterne).length; return kachel(s.id, s.name, s.text, n ? `${n} von ${s.anzahl} Leveln geschafft` : `${s.anzahl} Level`); }).join('');
  }
  $('spiele').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.s === 'tiefgang') { startseite(); return zeige('start'); } spiel = spiele.find(s => s.id === b.dataset.s); auswahl(); });

  // ---------- Level-Auswahl ----------
  const sternBild = n => `<span class="sterne" aria-label="${n} Sterne">${[1, 2, 3].map(i => `<svg width="15" height="15" viewBox="0 0 20 20"><path d="M10 1l2.8 6 6.4.7-4.8 4.4 1.4 6.4L10 15.3l-5.8 3.2 1.4-6.4L.8 7.7 7.200 7z" fill="currentColor" opacity="${i <= n ? 1 : .28}"/></svg>`).join('')}</span>`;
  const schloss = '<svg width="18" height="18" viewBox="0 0 20 20" aria-label="gesperrt"><path d="M6 9V6a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="3.5" y="9" width="13" height="9" rx="2" fill="currentColor"/></svg>';
  function auswahl() {
    Klang.wasser(0); Klang.musik(null); Klang.ruhe(); clearTimeout(tippUhr); zeige('stufen'); const s = stand(spiel.id), lauf = lies('lauf-' + spiel.id, null), naechste = s.offen + 1, kann = naechste <= spiel.anzahl && s.sterne[s.offen] !== undefined;
    $('stufen').className = spiel.id; $('stufenName').textContent = spiel.name; $('stufenText').textContent = spiel.text;
    $('frei').hidden = !kann; $('frei').textContent = `Level ${naechste} freischalten`; $('fort').hidden = !lauf; if (lauf) $('fort').textContent = `Level ${lauf.stufe} weiterspielen`;
    $('level').className = spiel.liste ? 'liste' : 'raster';
    $('level').innerHTML = Array.from({ length: spiel.anzahl }, (_, i) => i + 1).map(n => { const zu = n > s.offen, da = s.sterne[n]; return `<button data-n="${n}" class="${zu ? 'zu' : da !== undefined ? 'fertig' : 'neu'}"><b>${n}</b>${spiel.liste ? `<span>${spiel.liste(n)}</span>` : `<span>${spiel.unter(n)}</span>`}${zu ? schloss : da === undefined ? '' : spiel.sterne ? sternBild(da) : '<em aria-label="geschafft">✓</em>'}</button>`; }).join('');
  }
  $('level').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const n = +b.dataset.n, s = stand(spiel.id), lauf = lies('lauf-' + spiel.id, null);
    if (n > s.offen) return n === s.offen + 1 && s.sterne[s.offen] !== undefined ? freischalten() : blatt(`<h2>Level ${n} ist noch zu</h2><p class="klein">Schaff zuerst Level ${s.offen}. Danach schaltest du das nächste mit 3 Aufgaben frei.</p><button class="haupt" data-a="ok">Alles klar</button>`, { ok() {} });
    if (lauf && lauf.stufe !== n) return blatt(`<h2>Level ${n} anfangen?</h2><p class="klein">Dein angefangenes Level ${lauf.stufe} wird dabei gelöscht.</p><button class="haupt" data-a="neu">Anfangen</button><button class="zweit" data-a="nein">Abbrechen</button>`, { neu: () => vorher(() => spiele_(n)), nein() {} });
    lauf ? spiele_(n, lauf) : vorher(() => spiele_(n)); });
  $('frei').addEventListener('click', () => freischalten());
  $('fort').addEventListener('click', () => { const l = lies('lauf-' + spiel.id, null); l ? spiele_(l.stufe, l) : auswahl(); });
  function lerne(fertig) { const s = stand(spiel.id), z = s.themen || 0; lernblock({ id: spiel.themen[z % spiel.themen.length], alle: spiel.themen, fertig: ok => { const t = stand(spiel.id); t.themen = z + 1; sichere(spiel.id, t); fertig(ok); } }); }
  function vorher(los) { // eine leichte Aufgabe vor jedem neuen Start. Angefangene Level gehen ohne Aufgabe weiter, so bringt Zurücksetzen oder Neuladen nichts.
    const s = stand(spiel.id), z = s.kurz || 0; s.kurz = z + 1; sichere(spiel.id, s); Klang.wecken();
    lernblock({ id: spiel.leicht[z % spiel.leicht.length], alle: spiel.leicht, eine: true, fertig: ok => ok ? los() : vorher(los) });
  }
  function freischalten() {
    const n = stand(spiel.id).offen + 1;
    blatt(`<h2>Level ${n} freischalten</h2><p class="klein">Löse 3 Aufgaben, dann geht es weiter.</p><button class="haupt" data-a="los">Aufgaben starten</button><button class="zweit" data-a="spaeter">Später</button>`, { spaeter: auswahl, los: () => { Klang.wecken(); lerne(ok => {
      if (!ok) return blatt(`<h2>Fast!</h2><p class="klein">Für Level ${n} brauchst du 3 richtige Aufgaben. Beim nächsten Versuch kommt ein anderes Thema.</p><button class="haupt" data-a="los">Noch einmal versuchen</button><button class="zweit" data-a="spaeter">Später</button>`, { los: freischalten, spaeter: auswahl });
      const s = stand(spiel.id); s.offen = Math.max(s.offen, n); sichere(spiel.id, s); Klang.spiele('lohn'); blatt(`<h2>Level ${n} ist frei!</h2>${spiel.liste ? `<p class="klein">Dein neuer Fall: ${spiel.liste(n)}</p>` : ''}<button class="haupt" data-a="los">Spielen</button><button class="zweit" data-a="spaeter">Später</button>`, { los: () => spiele_(n), spaeter: auswahl }); }); } });
  }

  // ---------- Spielfeld ----------
  function musikAn() { const an = !spiel.musikWahl || lies('musik-' + spiel.id, true); $('musikKnopf').hidden = !spiel.musikWahl; $('musikKnopf').setAttribute('aria-pressed', an); Klang.musik(an ? spiel.musik : null); }
  $('musikKnopf').addEventListener('click', () => { merke('musik-' + spiel.id, !lies('musik-' + spiel.id, true)); musikAn(); });
  function spiele_(n, lauf) {
    stufe = n; zeige('brett'); $('brett').className = spiel.id; $('titel').textContent = `Level ${n}`; fest(''); $('extra').hidden = !(spiel.alle || spiel.neu); $('extra').textContent = spiel.alle ? 'Hinweise' : 'Neu';
    spiel.starte(n, $('platz'), lauf && lauf.stufe === n ? lauf.z : null); spiel.sichern(); musikAn(); Klang.wecken(); uhrAn();
  }
  let bereit = false, rest = 0, stossBereit = false, stossRest = 0;
  const tippBereit = () => { if (spricht || $('festKnopf')) return; for (const [ist, id, name] of [[stossBereit, 'stossKnopf', 'Denkanstoß'], [bereit, 'tippKnopf', 'Tipp']]) if (ist && !$(id)) $('zeile').insertAdjacentHTML('beforeend', `<button id="${id}">${name}</button>`); };
  // Wartezeit zählt nur, solange das Level zu sehen ist, und beginnt nach jedem Tipp neu. tippNach = Minuten je Level, sonst 30 bis 60 Sekunden. stossNach = Minuten bis zum ersten Denkanstoß (nur Mord-Rätsel)
  const tippPlan = () => { bereit = false; rest = spiel.tippNach ? spiel.tippNach(stufe) * 60 : 30 + Math.random() * 30; }, stossPlan = min => { stossBereit = false; stossRest = min * 60; };
  function uhrAn() { clearInterval(tippUhr); tippPlan(); stossPlan(spiel.stossNach || 0); tippUhr = setInterval(() => { if ($('brett').hidden || document.hidden || !$('blatt').hidden) return;
    if (!bereit && --rest <= 0) { bereit = true; tippBereit(); } if (spiel.denkanstoss && !stossBereit && --stossRest <= 0) { stossBereit = true; tippBereit(); } }, 1000); } // wie beim Rechnen: erst selbst nachdenken
  $('zeile').addEventListener('click', e => { if (e.target.closest('#festKnopf')) return bleibt.tu();
    if (e.target.closest('#stossKnopf')) { const t = spiel.denkanstoss(); stossPlan(spiel.stossWeiter); zeigeFest(); return sag(t, 30); }
    if (!e.target.closest('#tippKnopf')) return; const t = spiel.tipp(); tippPlan(); zeigeFest(); if (t) sag(t, 9); });
  function geschafft(text, sterne = 3) {
    const s = stand(spiel.id), n = stufe; s.sterne[n] = Math.max(s.sterne[n] || 0, sterne); s.runden[n] = (s.runden[n] || 0) + 1; sichere(spiel.id, s); merke('lauf-' + spiel.id, null); clearInterval(tippUhr); bereit = stossBereit = false; Klang.spiele('lohn');
    const weiter = n < s.offen ? [`Level ${n + 1} spielen`, () => vorher(() => spiele_(n + 1))] : n < spiel.anzahl ? [`Level ${n + 1} freischalten`, freischalten] : null;
    blatt(`<h2>${weiter ? 'Geschafft!' : 'Alle Level geschafft!'}</h2>${spiel.sterne ? `<div class="gross">${sternBild(sterne)}</div>` : ''}<p id="frage" style="margin-top:8px">${text}</p>${weiter ? `<button class="haupt" data-a="weiter">${weiter[0]}</button>` : ''}<button class="zweit" data-a="nochmal">Neues Rätsel in diesem Level</button><button class="zweit" data-a="level">Zur Level-Auswahl</button>`, { weiter: weiter && weiter[1], nochmal: () => vorher(() => spiele_(n)), level: auswahl });
  }
  $('zuLevel').addEventListener('click', auswahl); $('extra').addEventListener('click', () => (spiel.alle || spiel.neu)()); for (const b of document.querySelectorAll('.zuHub')) b.addEventListener('click', hub);
  $('regeln').addEventListener('click', () => $('hilfe2').click());
  $('hilfe2').addEventListener('click', () => blatt(`<h2>So geht’s</h2><div class="liste">${spiel.hilfe}<p>Hast du ein Level geschafft, schaltest du das nächste mit 3 Aufgaben frei. Vor jedem neuen Start kommt eine kleine Aufgabe. Kommst du lange nicht weiter, erscheint irgendwann ein Knopf für ${spiel.denkanstoss ? 'einen Denkanstoß und später einer für einen Tipp' : 'einen Tipp'}.</p></div><button class="haupt" data-a="ok">Alles klar</button>`, { ok() {} }));
  $('standHub').addEventListener('click', () => $('standKnopf').click());
  hub();
  return { spiele, spiele_, stand, sichere, get spiel() { return spiel; }, set spiel(id) { spiel = spiele.find(s => s.id === id); }, tippJetzt() { bereit = true; tippBereit(); }, stossJetzt() { stossBereit = true; tippBereit(); }, hub, auswahl, tippRest: v => { if (v) rest = v; return rest; } };
}
