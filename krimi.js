// „Fall gelöst“: eigene Rätsel. In jeder Reihe und jeder Spalte steht genau eine Person, der Mörder war mit dem Opfer allein in einem Raum.
// Neue Fälle: hier einen Eintrag ergänzen. raum = Räume als Buchstaben, ding = Gegenstände (Großbuchstabe: Feld ist belegt, Kleinbuchstabe: man kann darauf stehen).
const TATDINGE = {
  K: ['Kaktus', 'neben einem Kaktus'], R: ['Regal', 'neben einem Regal'], T: ['Tisch', 'neben einem Tisch'], L: ['Lampe', 'neben einer Lampe'], P: ['Klavier', 'neben einem Klavier'],
  U: ['Standuhr', 'neben einer Standuhr'], C: ['Truhe', 'neben einer Truhe'], F: ['Fass', 'neben einem Fass'], B: ['Baum', 'neben einem Baum'], O: ['Ofen', 'neben einem Ofen'],
  S: ['Statue', 'neben einer Statue'], Z: ['Zelt', 'neben einem Zelt'],
  t: ['Teppich', 'auf einem Teppich'], f: ['Falltür', 'auf einer Falltür'], p: ['Pfütze', 'in einer Pfütze']
};
const FAELLE = [
  { name: 'Stille im Gewächshaus', opfer: 'Gustav Grünspan', text: 'Um acht ging das Licht aus. Als es wieder anging, lag der Gärtner Gustav Grünspan am Boden.',
    orte: { a: ['Palmenhaus', 'im Palmenhaus'], b: ['Werkstatt', 'in der Werkstatt'], c: ['Teich', 'am Teich'] },
    raum: 'aaabb aaabb ccabb ccccc ccccc', ding: 'K...t ....R .T... p...K ..B..' },
  { name: 'Der letzte Akkord', opfer: 'Hektor Halbton', text: 'Mitten im Konzert verstummte das Klavier. Der Pianist Hektor Halbton spielt nie wieder.',
    orte: { a: ['Musikzimmer', 'im Musikzimmer'], b: ['Flur', 'im Flur'], c: ['Salon', 'im Salon'] },
    raum: 'aaabb aaabb aaabb cccbb ccccc', ding: 'P...U .t... ..L.K ....t R..T.' },
  { name: 'Zucker im Tee', opfer: 'Ottilie Ohnesorg', text: 'Ottilie Ohnesorg bestellte Tee mit viel Zucker. Jemand hat noch etwas anderes hineingetan.',
    orte: { a: ['Café', 'im Café'], b: ['Küche', 'in der Küche'], c: ['Terrasse', 'auf der Terrasse'] },
    raum: 'bbbaa bbaaa bbaaa ccaaa ccccc', ding: 'O...T ..t.. R...L .K... p..B.' },
  { name: 'Mitternacht im Museum', opfer: 'Magnus Marmor', text: 'Der Nachtwächter Magnus Marmor wollte nur nachsehen, wer da hustet.',
    orte: { a: ['Eingang', 'am Eingang'], b: ['Schatzkammer', 'in der Schatzkammer'], c: ['Rittersaal', 'im Rittersaal'], d: ['Archiv', 'im Archiv'] },
    raum: 'aaabbb aaabbb aaabbb cccddd cccddd cccccd', ding: 'S....C ..t... L...S. .U..R. t...T. ..S..f' },
  { name: 'Das leere Zelt', opfer: 'Waldemar Wurzel', text: 'Am Lagerfeuer fehlte beim Zählen plötzlich einer: der Wanderführer Waldemar Wurzel.',
    orte: { a: ['Lagerplatz', 'auf dem Lagerplatz'], b: ['Wald', 'im Wald'], c: ['Hütte', 'in der Hütte'], d: ['Ufer', 'am Ufer'] },
    raum: 'bbbbcc bbbacc bbaacc baaaad aaaddd aadddd', ding: 'B..B.O ..p..t B..Z.. ..T... Z..p.F .L...B' },
  { name: 'Nebel am Hafen', opfer: 'Klaas Kabeljau', text: 'Der Nebel war so dicht, dass niemand etwas sah. Nur ein lautes Platschen war zu hören.',
    orte: { a: ['Kai', 'am Kai'], b: ['Lagerhaus', 'im Lagerhaus'], c: ['Schiff', 'auf dem Schiff'], d: ['Kneipe', 'in der Kneipe'] },
    raum: 'bbbddd bbbddd bbaddd aaaaaa cccaaa cccccc', ding: 'F..T.. ..C..P R...t. .p..L. ..f..F F...U.' },
  { name: 'Sturm auf der Burg', opfer: 'Graf Wenzel', text: 'Der Wind heulte, eine Tür schlug zu, und Graf Wenzel kam nicht zum Abendessen.',
    orte: { a: ['Turm', 'im Turm'], b: ['Burghof', 'auf dem Burghof'], c: ['Thronsaal', 'im Thronsaal'], d: ['Kerker', 'im Kerker'] },
    raum: 'aabbbb aabbbb aabbcc ddbccc dddccc ddddcc', ding: 'C..p.B ....S. .Lf... F....t ..R.S. f...T.' },
  { name: 'Kein Applaus', opfer: 'Rosalinde Rampe', text: 'Der Vorhang ging auf, doch die Hauptdarstellerin Rosalinde Rampe blieb liegen.',
    orte: { a: ['Bühne', 'auf der Bühne'], b: ['Garderobe', 'in der Garderobe'], c: ['Zuschauerraum', 'im Zuschauerraum'], d: ['Foyer', 'im Foyer'] },
    raum: 'bbaaaa bbaaaa bbbaac cccccc ccccdd cddddd', ding: 'R..f.L .t..P. ..C... .L...U t..... ..K.t.' },
  { name: 'Der Nachtzug', opfer: 'Zacharias Zoll', text: 'Im Tunnel wurde es für eine Minute dunkel. Danach suchte niemand mehr den Schaffner Zacharias Zoll.',
    orte: { a: ['Speisewagen', 'im Speisewagen'], b: ['Schlafwagen', 'im Schlafwagen'], c: ['Gepäckwagen', 'im Gepäckwagen'], d: ['Salonwagen', 'im Salonwagen'], e: ['Führerstand', 'im Führerstand'] },
    raum: 'eeaaaaa eeaaaaa eebbbbb ddbbbbb dddbbcc dddcccc ddddccc', ding: 'O..T..L ..t..K. .f..R.. P..t..C ..L.... t...F.C .U..C.f' },
  { name: 'Villa Ahorn', opfer: 'Leopold Luxus', text: 'Der reiche Leopold Luxus hatte sechs Gäste geladen. Einer davon kam nicht wegen des Kuchens.',
    orte: { a: ['Bibliothek', 'in der Bibliothek'], b: ['Wintergarten', 'im Wintergarten'], c: ['Speisezimmer', 'im Speisezimmer'], d: ['Diele', 'in der Diele'], e: ['Garten', 'im Garten'] },
    raum: 'aaabbbb aaabbbb aaddbbb ccdddee cccddee cccceee cceeeee', ding: 'R..K..T ..t..L. U...K.. ..S..B. T...t.p ..C.B.. .L.p..S' },
  { name: 'Schnee im Berghotel', opfer: 'Xaver Gletscher', text: 'Das Hotel war eingeschneit. Niemand kam herein, also muss der Täter noch drinnen sein.',
    orte: { a: ['Kaminzimmer', 'im Kaminzimmer'], b: ['Skikeller', 'im Skikeller'], c: ['Sauna', 'in der Sauna'], d: ['Speisesaal', 'im Speisesaal'], e: ['Empfang', 'am Empfang'] },
    raum: 'aaaeeee aaaeeee aaaeeed bbddddd bbbdddd bbccddd bcccccc', ding: 'O..U..K .t....t R..L..T F...P.. ..C..t. .f.O..L R..p..F' },
  { name: 'Kapitänsdinner', opfer: 'Kapitän Quirin', text: 'Zum Nachtisch gab es Eis, doch der Stuhl von Kapitän Quirin blieb leer.',
    orte: { a: ['Brücke', 'auf der Brücke'], b: ['Tanzsaal', 'im Tanzsaal'], c: ['Kombüse', 'in der Kombüse'], d: ['Sonnendeck', 'auf dem Sonnendeck'], e: ['Maschinenraum', 'im Maschinenraum'] },
    raum: 'aabbbbb aabbbbb aaabbcc dddbccc dddddcc ddeeeec eeeeeee', ding: 'L..P..t ..t..S. .C..U.O .K....R p...T.. ..F..f. O...R.F' }
];
const VERDACHT = [['Anton', '#ffc23d'], ['Berta', '#ff7f6e'], ['Carlo', '#5fd0c5'], ['Dora', '#c9a2ff'], ['Emil', '#8fd16a'], ['Frieda', '#7db7ff']];

const Fahnder = {
  zufall(saat) { let s = saat >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; },
  plan(nr) { // Felder eines Tatorts auswerten
    const f = FAELLE[nr], raum = f.raum.split(' ').join(''), ding = f.ding.split(' ').join(''), n = f.raum.indexOf(' ');
    const nachbarn = c => [c % n && c - 1, c % n < n - 1 && c + 1, c >= n && c - n, c < n * n - n && c + n].filter(x => x !== false && x !== 0 || (x === 0 && (c === 1 || c === n))).filter(x => raum[x] === raum[c]);
    const rundum = c => [-1, 0, 1].flatMap(y => [-1, 0, 1].map(x => [x, y])).filter(([x, y]) => (x || y) && c % n + x >= 0 && c % n + x < n && (c / n | 0) + y >= 0 && (c / n | 0) + y < n).map(([x, y]) => c + y * n + x); // auch schräg und durch die Wand
    return { ...f, n, raum, ding, nachbarn, rundum, frei: [...ding].map((d, i) => /[.a-z]/.test(d) ? i : -1).filter(i => i >= 0) };
  },
  // Teile eines Hinweises: [art, wert]. Prüft Feld c; q ist das Feld der anderen Person.
  // Ohne genau gilt jede Lesart von „neben“ (auch schräg oder durch die Wand). Rätsel müssen schon damit eindeutig sein, damit niemand eine zweite Lösung findet.
  passt(P, [art, w], c, q, genau) {
    const n = P.n, z = c / n | 0, s = c % n;
    switch (art) {
      case 'raum': return P.raum[c] === w;
      case 'neben': return (genau ? P.nachbarn(c) : P.rundum(c)).some(x => P.ding[x] === w);
      case 'nichtneben': return !(genau === 'wahr' ? P.rundum(c) : P.nachbarn(c)).some(x => P.ding[x] === w);
      case 'auf': return P.ding[c] === w;
      case 'rand': return { oben: z === 0, unten: z === n - 1, links: s === 0, rechts: s === n - 1 }[w];
      case 'links': return s < q % n;
      case 'rechts': return s > q % n;
      case 'hoch': return z === (q / n | 0) - 1;
      case 'tief': return z === (q / n | 0) + 1;
      case 'mit': return P.raum[c] === P.raum[q];
    }
    return true; // 'allein' wird in folgere() behandelt
  },
  satz(P, [art, w]) {
    const N = VERDACHT[w] && VERDACHT[w][0];
    return { raum: () => P.orte[w][1], neben: () => TATDINGE[w][1], nichtneben: () => 'nicht ' + TATDINGE[w][1], auf: () => TATDINGE[w][1], allein: () => 'ganz allein in einem Raum',
      rand: () => ({ oben: 'in der obersten Reihe', unten: 'in der untersten Reihe', links: 'ganz links am Rand', rechts: 'ganz rechts am Rand' })[w],
      links: () => `weiter links als ${N}`, rechts: () => `weiter rechts als ${N}`, hoch: () => `genau eine Reihe über ${N}`, tief: () => `genau eine Reihe unter ${N}`, mit: () => `im selben Raum wie ${N}` }[art]();
  },
  // Logisch folgern, ohne zu raten. Gibt für jede Person die noch möglichen Felder zurück (letzte Person = Opfer).
  folgere(P, hinweise, fest = {}, halt, ohneOpfer) { // ohneOpfer: die Regel „genau eine Person beim Opfer“ nicht benutzen
    const n = P.n, O = n - 1, D = Array.from({ length: n }, (_, p) => fest[p] !== undefined ? [fest[p]] : P.frei.filter(c => (hinweise[p] || []).every(h => typeof h[1] === 'number' || this.passt(P, h, c))));
    const zeile = c => c / n | 0, spalte = c => c % n, raum = c => P.raum[c], alleIn = p => D[p].length && D[p].every(c => raum(c) === raum(D[p][0])) ? raum(D[p][0]) : null;
    for (let lief = true; lief;) {
      lief = false; const setze = (p, neu) => { if (neu.length < D[p].length) { D[p] = neu; lief = true; } };
      for (let p = 0; p < n; p++) {
        for (const h of hinweise[p] || []) {
          if (typeof h[1] === 'number') {
            const q = h[1], ok = (c, d) => zeile(c) !== zeile(d) && spalte(c) !== spalte(d) && this.passt(P, h, c, d);
            setze(p, D[p].filter(c => D[q].some(d => ok(c, d)))); setze(q, D[q].filter(d => D[p].some(c => ok(c, d))));
          } else if (h[0] === 'allein') {
            const andere = new Set(D.map((_, q) => q !== p && alleIn(q)).filter(Boolean)); setze(p, D[p].filter(c => !andere.has(raum(c))));
            const r = alleIn(p); if (r) D.forEach((_, q) => q !== p && setze(q, D[q].filter(c => raum(c) !== r)));
          }
        }
        for (const teil of [zeile, spalte]) {
          if (D[p].length && D[p].every(c => teil(c) === teil(D[p][0]))) { const t = teil(D[p][0]); D.forEach((_, q) => q !== p && setze(q, D[q].filter(c => teil(c) !== t))); }
          for (let t = 0; t < n; t++) if (D[p].some(c => teil(c) === t) && !D.some((d, q) => q !== p && d.some(c => teil(c) === t))) setze(p, D[p].filter(c => teil(c) === t));
        }
      }
      // Opfer: genau eine weitere Person im Raum
      if (!ohneOpfer) setze(O, D[O].filter(c => { const r = raum(c); let sicher = 0, kann = 0; for (let q = 0; q < O; q++) { if (alleIn(q) === r) sicher++; if (D[q].some(x => raum(x) === r)) kann++; } return sicher <= 1 && kann >= 1; }));
      const r = !ohneOpfer && alleIn(O); if (r) { const drin = [...Array(O).keys()].filter(q => alleIn(q) === r), kann = [...Array(O).keys()].filter(q => D[q].some(x => raum(x) === r));
        if (drin.length === 1) for (let q = 0; q < O; q++) if (q !== drin[0]) setze(q, D[q].filter(c => raum(c) !== r)); if (kann.length === 1) setze(kann[0], D[kann[0]].filter(c => raum(c) === r)); }
      if (halt) { const p = halt(D); if (p !== undefined) return p; }
    }
    return halt ? undefined : D;
  },
  baue(nr, saat) { // Die Hinweise allein müssen genügen, auch wenn jemand die Opfer-Regel übersieht. Neuen Fall zum Tatort erzeugen, immer eindeutig und ohne Raten lösbar
    const loes = H => this.folgere(P, H, {}, undefined, true);
    const P = this.plan(nr), n = P.n, O = n - 1, rnd = this.zufall(saat * 7919 + nr * 104729 + 17), eins = a => a[rnd() * a.length | 0], misch = a => { a = [...a]; for (let i = a.length; i-- > 1;) { const j = rnd() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const arten = nr < 3 ? ['raum', 'neben', 'neben', 'auf', 'rand'] : nr < 6 ? ['raum', 'neben', 'neben', 'auf', 'links', 'rechts', 'allein', 'mit', 'rand'] : ['raum', 'neben', 'neben', 'nichtneben', 'auf', 'links', 'rechts', 'allein', 'mit', 'hoch', 'tief', 'rand'];
    for (let versuch = 0; versuch < 60000; versuch++) {
      const sp = misch([...Array(n).keys()]), wer = misch([...Array(n).keys()]), ort = Array(n); let ok = true;
      for (let z = 0; z < n; z++) { const c = z * n + sp[z]; if (!P.frei.includes(c)) { ok = false; break; } ort[wer[z]] = c; }
      if (!ok) continue; const da = [...Array(O).keys()].filter(p => P.raum[ort[p]] === P.raum[ort[O]]); if (da.length !== 1) continue; const taeter = da[0];
      const wahr = p => { const aus = [], c = ort[p];
        for (const a of new Set(arten)) { const werte = { raum: Object.keys(P.orte), neben: [...new Set(P.ding)].filter(d => /[A-Z]/.test(d)), nichtneben: [...new Set(P.ding)].filter(d => /[A-Z]/.test(d)), auf: [...new Set(P.ding)].filter(d => /[a-z]/.test(d)), rand: ['oben', 'unten', 'links', 'rechts'], allein: ['ja'] }[a] || [...Array(O).keys()].filter(q => q !== p);
          for (const w of werte) if (a === 'allein' ? !ort.some((x, q) => q !== p && P.raum[x] === P.raum[c]) : this.passt(P, [a, w], c, ort[w], 'wahr')) aus.push([a, w]); }
        return aus; };
      const alle = Array.from({ length: O }, (_, p) => wahr(p)), nimm = (p, hat) => { const a = eins(arten), m = alle[p].filter(h => h[0] === a && !hat.some(x => x[0] === h[0] || (x[0] === 'neben' && a === 'nichtneben') || (x[0] === 'nichtneben' && a === 'neben') || (typeof x[1] === 'number' && typeof h[1] === 'number' && x[1] === h[1]) || (/raum|allein|mit/.test(x[0]) && /allein|mit/.test(h[0])))); return m.length ? eins(m) : null; };
      const H = Array.from({ length: O }, () => []); for (let p = 0; p < O; p++) for (let k = 0; k < 20 && !H[p].length; k++) { const h = nimm(p, []); if (h) H[p].push(h); }
      if (H.some(h => !h.length)) continue; let D = loes(H);
      for (let k = 0; k < 14 && D.some(d => d.length > 1); k++) { const offen = [...Array(O).keys()].filter(p => D[p].length > 1 && H[p].length < 2); if (!offen.length) break; const p = eins(offen), h = nimm(p, H[p]); if (h) { H[p].push(h); D = loes(H); } }
      if (D.some(d => d.length !== 1)) continue;
      for (const p of misch([...Array(O).keys()])) if (H[p].length > 1) for (const h of misch(H[p])) { const weniger = H.map((x, q) => q === p ? x.filter(y => y !== h) : x); if (weniger[p].length && loes(weniger).every(d => d.length === 1)) { H[p] = weniger[p]; break; } }
      if (H.filter(h => h[0][0] === 'raum' && h.length === 1).length > 2) continue;
      return { P, hinweise: H, ort, taeter, versuch };
    }
    return null;
  },
  // Leichtester nächster Schritt: Für wen bleibt nur ein Feld, und welche Hinweise braucht man dafür mindestens?
  naechster(P, hinweise, fest) {
    const O = P.n - 1, leer = hinweise.map(() => []), offen = [...Array(P.n).keys()].filter(p => fest[p] === undefined); let best = null;
    for (const p of offen) { let S = [...Array(O).keys()]; const reicht = T => this.folgere(P, leer.map((x, q) => T.includes(q) ? hinweise[q] : x), fest, undefined, true)[p].length === 1;
      if (!reicht(S)) continue; for (const q of [...S].sort((a, b) => (a === p) - (b === p))) { const T = S.filter(x => x !== q); if (reicht(T)) S = T; } if (!best || S.length < best.mit.length) best = { p, mit: S }; }
    if (best) { const zahl = q => this.folgere(P, leer.map((x, i) => i === q ? hinweise[i] : x), fest, undefined, true)[q].length; best.zuerst = best.mit.filter(q => fest[q] === undefined).sort((a, b) => zahl(a) - zahl(b)); } // engster Hinweis zuerst
    return best;
  },
  RANG: ['raum', 'allein', 'auf', 'neben', 'nichtneben', 'rand', 'mit', 'links', 'rechts', 'hoch', 'tief'],
  text(P, H, p) { return p === P.n - 1 ? `${P.opfer} ist das Opfer. Genau eine Person war im selben Raum: der Mörder.` : `${VERDACHT[p][0]} stand ${[...H[p]].sort((a, b) => this.RANG.indexOf(a[0]) - this.RANG.indexOf(b[0])).map(h => this.satz(P, h)).join(' und ')}.`; }
};

// ---------- Bilder der Gegenstände, Feld 100 x 100 ----------
const DINGBILD = {
  K: '<path d="M34 74h32l-5 18H39z" fill="#d9713c"/><path d="M50 76V24M50 58H32V42M50 50h18V34" stroke="#4fae5b" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M50 30v38" stroke="#d8f5c8" stroke-width="2.5" stroke-dasharray="3 7"/>',
  R: '<path d="M16 16h68v72H16z" fill="#8a5a34"/><path d="M22 22h56v26H22zM22 54h56v28H22z" fill="#4a2c18"/><path d="M26 28h8v20h-8zM46 26h7v22h-7zM60 60h8v22h-8z" fill="#ff7f6e"/><path d="M36 25h7v23h-7zM30 58h8v24h-8zM70 62h6v20h-6z" fill="#5fd0c5"/><path d="M56 30h9v18h-9zM40 62h9v20h-9z" fill="#ffd23d"/>',
  T: '<path d="M24 50v36M76 50v36" stroke="#6b4124" stroke-width="8"/><ellipse cx="50" cy="44" rx="40" ry="18" fill="#c98a4b"/><ellipse cx="50" cy="41" rx="40" ry="17" fill="#e3ab6a"/><ellipse cx="50" cy="40" rx="13" ry="6" fill="#fff"/>',
  L: '<path d="M50 40v44" stroke="#d6cdb4" stroke-width="6"/><ellipse cx="50" cy="87" rx="20" ry="6" fill="#d6cdb4"/><path d="M36 12h28l12 32H24z" fill="#ffd23d"/><path d="M24 44h52l-3 6H27z" fill="#fff3b8"/>',
  P: '<path d="M12 28q0-14 16-14h44q16 0 16 14v32H12z" fill="#1a1424" stroke="#8b7ba8" stroke-width="3"/><path d="M12 60h76v14H12z" fill="#fff"/><path d="M24 60v8M34 60v8M50 60v8M60 60v8M76 60v8" stroke="#1a1424" stroke-width="5"/><path d="M20 74v14M80 74v14" stroke="#8b7ba8" stroke-width="6"/>',
  U: '<path d="M30 22L50 8l20 14v68H30z" fill="#9a5f36"/><circle cx="50" cy="34" r="13" fill="#fff"/><path d="M50 34v-8M50 34h6" stroke="#1a1424" stroke-width="3" stroke-linecap="round"/><path d="M38 54h24v30H38z" fill="#4a2c18"/><path d="M50 54v16" stroke="#ffd23d" stroke-width="3"/><circle cx="50" cy="73" r="6" fill="#ffd23d"/>',
  C: '<path d="M14 46q0-22 22-22h28q22 0 22 22z" fill="#b8743a"/><path d="M14 48h72v36H14z" fill="#94562a"/><path d="M14 44h72v7H14zM28 25h7v59h-7zM65 25h7v59h-7z" fill="#ffd23d"/><path d="M43 42h14v18H43z" fill="#fff3b8"/>',
  F: '<path d="M28 14h44q12 36 0 72H28q-12-36 0-72z" fill="#b8743a"/><path d="M24 28h52M24 72h52" stroke="#5a6673" stroke-width="7"/><path d="M42 15q-5 35 0 70M58 15q5 35 0 70" stroke="#7d4a22" stroke-width="3" fill="none"/>',
  B: '<path d="M45 58h10v32H45z" fill="#7d4a22"/><circle cx="50" cy="36" r="25" fill="#4fae5b"/><circle cx="32" cy="48" r="16" fill="#3f9550"/><circle cx="68" cy="48" r="16" fill="#3f9550"/><circle cx="43" cy="29" r="8" fill="#8fd16a"/>',
  O: '<path d="M58 6h14v24H58z" fill="#5a6673"/><path d="M20 26h60v58H20z" fill="#74828f"/><path d="M30 42h40v28H30z" fill="#1a1424"/><path d="M38 70q-2-14 12-22 14 10 12 22z" fill="#ff8a3d"/><path d="M45 70q0-7 5-10 6 4 5 10z" fill="#ffd23d"/><path d="M26 84v7M74 84v7" stroke="#5a6673" stroke-width="7"/>',
  S: '<path d="M28 76h44v14H28z" fill="#8d94a6"/><path d="M34 76q0-28 16-28t16 28z" fill="#cfd5e2"/><circle cx="50" cy="32" r="16" fill="#cfd5e2"/><path d="M36 26q14-18 28 0" stroke="#8d94a6" stroke-width="6" fill="none"/>',
  Z: '<path d="M50 14L90 86H10z" fill="#ff7f6e"/><path d="M50 14L90 86H66z" fill="#d2574a"/><path d="M50 36L64 86H36z" fill="#1a1424"/>',
  t: '<rect x="10" y="20" width="80" height="60" rx="4" fill="#c2453d"/><rect x="18" y="28" width="64" height="44" fill="none" stroke="#ffd23d" stroke-width="4"/><path d="M50 36l14 14-14 14-14-14z" fill="#ffd23d"/>',
  f: '<rect x="16" y="16" width="68" height="68" fill="#6b4124" stroke="#2c1a0e" stroke-width="5"/><path d="M39 18v64M61 18v64" stroke="#2c1a0e" stroke-width="3"/><circle cx="50" cy="70" r="7" fill="none" stroke="#ffd23d" stroke-width="4"/>',
  p: '<path d="M18 54q-6-20 18-20 8-14 26-6 26 0 20 22 8 22-20 22-14 10-28 0-20 0-16-18z" fill="#5fb8e8"/><path d="M36 46q8-6 18-3" stroke="#e3f6ff" stroke-width="5" stroke-linecap="round" fill="none"/>'
};
const RAUMFARBE = ['#4b4272', '#2f5a63', '#6b4356', '#5c5a35', '#38507e'];

function Krimi(w) {
  const { $, blatt, sag } = w; let P, F, z, an, kreuz, n, O;
  const wer = p => p === O ? [P.opfer, '#f4f1fa'] : VERDACHT[p], sichere = () => w.merkeLauf(z);
  const marke = (p, x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${wer(p)[1]}" stroke="#120d1c" stroke-width="${r * .14}"/><text y="${r * .4}" text-anchor="middle" font-size="${r * 1.2}" font-weight="700" fill="#120d1c">${wer(p)[0].replace('Graf ', '').replace('Kapitän ', '')[0]}</text></g>`;
  function zeichne() {
    const zeile = c => c / n | 0, sp = c => c % n, belegt = z.ort.filter(c => c !== null), arten = Object.keys(P.orte); let g = '', linien = '', schrift = '';
    for (let c = 0; c < n * n; c++) {
      const x = sp(c) * 100, y = zeile(c) * 100, r = P.raum[c], d = P.ding[c];
      g += `<g data-c="${c}"><rect x="${x}" y="${y}" width="100" height="100" fill="${RAUMFARBE[arten.indexOf(r)]}" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>${d !== '.' ? `<g transform="translate(${x + 10} ${y + 17}) scale(.8)">${DINGBILD[d]}</g>` : ''}`;
      const da = z.ort.indexOf(c);
      if (da >= 0) g += marke(da, x + 50, y + 54, 36);
      else if (P.frei.includes(c)) { if (z.kreuz.includes(c)) g += `<path d="M${x + 32} ${y + 36}l36 36m0-36l-36 36" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`; else if (belegt.some(b => zeile(b) === zeile(c) || sp(b) === sp(c))) g += `<path d="M${x + 40} ${y + 44}l20 20m0-20l-20 20" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/>`; }
      g += '</g>';
      if (sp(c) < n - 1 && P.raum[c + 1] !== r) linien += `M${x + 100} ${y}v100`; if (zeile(c) < n - 1 && P.raum[c + n] !== r) linien += `M${x} ${y + 100}h100`;
    }
    for (const r of arten) { let best = [0, 0]; for (let c = 0; c < n * n; c++) { let l = 0; while (sp(c) + l < n && P.raum[c + l] === r) l++; if (l > best[0]) best = [l, c]; } schrift += `<text x="${sp(best[1]) * 100 + 8}" y="${zeile(best[1]) * 100 + 25}" font-size="${n > 6 ? 26 : 24}" font-weight="700" fill="#fff" stroke="#120d1c" stroke-width="6" paint-order="stroke">${P.orte[r][0]}</text>`; }
    $('plan').innerHTML = `<svg viewBox="-6 -6 ${n * 100 + 12} ${n * 100 + 12}" aria-label="Plan vom Tatort">${g}<path d="${linien}M0 0h${n * 100}v${n * 100}H0z" fill="none" stroke="#120d1c" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><g pointer-events="none">${schrift}</g></svg>`;
    $('leute').innerHTML = `<button id="kreuz" aria-pressed="${kreuz}" aria-label="Felder ankreuzen">✕</button>` + z.ort.map((c, p) => `<button data-p="${p}" aria-pressed="${p === an}" aria-label="${wer(p)[0]}" class="${c !== null ? 'steht' : ''}"><svg viewBox="-40 -40 80 80">${marke(p, 0, 0, 35)}</svg></button>`).join('') ;
    $('hinweise').innerHTML = z.ort.map((c, p) => `<p data-p="${p}" class="${p === an ? 'an' : ''}">${Fahnder.text(P, F.hinweise, p)}</p>`).join('');
  }
  function pruefe() {
    const fehlt = z.ort.flatMap((c, p) => c === null ? [p] : []);
    if (fehlt.length) { // bei der letzten Person deutlich sagen, wer noch fehlt
      if (fehlt.length > 1) return w.fest(''); an = fehlt[0]; kreuz = false; zeichne();
      return w.fest(an === O ? `Setz jetzt noch das Opfer auf den Plan: ${P.opfer}.` : `Es fehlt nur noch ${wer(an)[0]}.`);
    }
    const falsch = z.ort.map((c, p) => c !== F.ort[p]).filter(Boolean).length;
    if (falsch) { // zeigt, wessen Hinweis verletzt ist, nicht die Lösung
      const p = F.hinweise.findIndex((h, i) => h.some(t => t[0] === 'allein' ? z.ort.some((x, q) => q !== i && P.raum[x] === P.raum[z.ort[i]]) : !Fahnder.passt(P, t, z.ort[i], z.ort[t[1]])));
      const streng = F.hinweise.findIndex((h, i) => h.some(t => t[0] === 'neben' && !Fahnder.passt(P, t, z.ort[i], 0, true) && Fahnder.passt(P, t, z.ort[i])));
      if (streng >= 0) { an = streng; zeichne(); return w.fest(`Schau noch mal auf ${wer(an)[0]}: „Neben“ gilt nur im selben Raum und nicht schräg.`); }
      an = p < 0 ? O : p; zeichne(); return w.fest(p < 0 ? 'Noch nicht gelöst: Beim Opfer muss genau eine andere Person im Raum sein.' : `Noch nicht gelöst: Der Hinweis von ${wer(p)[0]} passt noch nicht.`);
    }
    const frage = daneben => blatt(`<h2>Alle stehen richtig!</h2><p id="frage" style="margin-top:8px">${daneben ? `${daneben} war nicht mit dem Opfer allein. Schau, wer noch im selben Raum stand.` : `Wer war der Mörder von ${P.opfer}?`}</p><div class="antw">${VERDACHT.slice(0, O).map((l, p) => `<button data-a="${p}">${l[0]}</button>`).join('')}</div>
      <button class="zweit" data-a="plan">Plan ansehen</button>`, { plan() {}, ...Object.fromEntries(VERDACHT.slice(0, O).map((l, p) => [p, () => p === F.taeter ? w.geschafft(`Es war ${l[0]}! Nur ${l[0]} und ${P.opfer} waren ${P.orte[P.raum[F.ort[O]]][1]}.`) : (w.klang('falsch'), frage(l[0]))])) });
    w.klang('richtig'); w.fest('', 'Wer war der Mörder?', () => frage()); frage();
  }
  // ---------- Denkanstoß: drei Stufen, nennt nie ein Feld ----------
  let stoss = { ziel: '', stufe: 0 };
  const und = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} und ${a[a.length - 1]}`;
  const methode = p => { const A = wer(p)[0], hs = [...F.hinweise[p]].sort((a, b) => WEG.indexOf(a[0]) - WEG.indexOf(b[0])), [art, w] = hs[0], N = typeof w === 'number' ? wer(w)[0] : '', D = TATDINGE[w] && TATDINGE[w][0];
    return { hoch: `Die Reihen von ${A} und ${N} liegen direkt übereinander. Welche zwei Reihen sind dafür noch frei?`, tief: `Die Reihen von ${A} und ${N} liegen direkt übereinander. Welche zwei Reihen sind dafür noch frei?`,
      auf: `Such auf dem Plan: ${D}. Kreuz bei ${A} alle anderen Felder in Gedanken weg.`, neben: `Such auf dem Plan: ${D}. Nur die Felder direkt daneben und im selben Raum kommen für ${A} infrage.`,
      allein: `${A} war allein. Räume, in denen schon jemand steht oder stehen muss, fallen für ${A} weg.`, mit: `${A} und ${N} waren im selben Raum. In welchem Raum haben beide noch Platz, ohne sich Reihe oder Spalte zu teilen?`,
      raum: `Geh im Raum von ${A} Feld für Feld durch: Ist die Reihe oder die Spalte schon besetzt? Dann mach ein ✕.`, rand: `Für ${A} zählt nur dieser eine Rand. Auf welchen Feldern dort kann man stehen?`,
      links: `Wer weiter links steht als ${N}, kann nie ganz rechts stehen. Welche Spalten bleiben für beide?`, rechts: `Wer weiter rechts steht als ${N}, kann nie ganz links stehen. Welche Spalten bleiben für beide?`, nichtneben: `Streich für ${A} alle Felder neben: ${D}. Was bleibt übrig?` }[art]; };
  const WEG = ['auf', 'neben', 'rand', 'hoch', 'tief', 'raum', 'mit', 'allein', 'links', 'rechts', 'nichtneben'];
  function denkanstoss() {
    const falsch = z.ort.findIndex((c, p) => c !== null && c !== F.ort[p]), fest = {}; z.ort.forEach((c, p) => { if (c !== null) fest[p] = c; });
    const b = falsch < 0 && Fahnder.naechster(P, F.hinweise, fest), ziel = falsch >= 0 ? 'falsch' + falsch : 'p' + (b ? b.p : '');
    stoss = { ziel, stufe: stoss.ziel === ziel ? Math.min(3, stoss.stufe + 1) : 1 }; const s = stoss.stufe; kreuz = false;
    if (falsch >= 0) { const A = wer(falsch)[0]; if (s > 1) an = falsch; zeichne();
      return s === 1 ? 'Eine Person steht noch nicht richtig. Vergleich jede mit ihrem Hinweis, Wort für Wort.' : s === 2 ? falsch === O ? 'Schau noch einmal auf das Opfer. Welche Reihe und welche Spalte bleiben am Ende übrig?' : `Lies den Hinweis von ${A} noch einmal. Gibt es noch ein anderes Feld, das dazu passt?` : `Nimm ${A} wieder vom Plan und such alle Felder, die zu den Hinweisen passen.`; }
    if (!b) return 'Lies alle Hinweise noch einmal der Reihe nach.';
    const erst = b.mit.length > 3 && b.zuerst.length > 1 ? b.zuerst[0] : b.mit.length ? b.mit.includes(b.p) ? b.p : b.mit.find(p => z.ort[p] === null) ?? b.mit[0] : b.p, A = wer(erst)[0], X = wer(b.p)[0]; an = erst; zeichne();
    if (!b.mit.length) return s === 1 ? 'Du brauchst gerade keinen Hinweis. Schau nur auf die Reihen und Spalten.' : s === 2 ? `Achte auf ${X}: In jeder Reihe und jeder Spalte steht genau eine Person.` : `Welche Reihe und welche Spalte sind noch leer? Kreuz für ${X} alle anderen Felder weg.`;
    if (s === 1) return `Lies jetzt den Hinweis von ${A} ganz genau.`;
    if (s === 2) return b.mit.length > 3 && b.zuerst.length > 1 ? `Fang mit ${A} an und merk dir mit ✕, was nicht geht. Nimm danach den Hinweis von ${wer(b.zuerst[1])[0]} dazu.` : b.mit.length > 1 ? `Verbinde die Hinweise von ${und(b.mit.map(p => wer(p)[0]))}. Zusammen verraten sie mehr als einzeln.` : `Der Hinweis von ${A} reicht, zusammen mit den Reihen und Spalten, die schon besetzt sind.`;
    return z.ort[erst] !== null ? `${A} steht schon. Was verrät der Hinweis von ${A} über ${X}?` : methode(erst);
  }
  return {
    denkanstoss, stossNach: 3, stossWeiter: 2, // Minuten bis zum ersten Denkanstoß und bis zum nächsten
    id: 'krimi', name: 'Fall gelöst', musik: 'krimi', anzahl: FAELLE.length, tippNach: i => FAELLE[i - 1].raum.split(' ').length > 6 ? 8 : 5, // Minuten
    faecher: 'Deutsch', liste: i => FAELLE[i - 1].name,
    text: 'Lies die Hinweise genau und finde heraus, wer der Mörder war.',
    themen: ['lesen', 'finden', 'lesen', 'fehler', 'lesen', 'sortieren', 'satzglieder', 'lesen', 'zeiten', 'wortarten', 'bausteine', 'satzarten'],
    hilfe: `<p>Finde heraus, wo jede Person stand. In jeder Reihe und in jeder Spalte steht genau eine.</p><p>Der Mörder war mit dem Opfer <b>allein in einem Raum</b>.</p><p><b>Neben</b> heißt direkt links, rechts, darüber oder darunter, und zwar im selben Raum. Schräg und durch die Wand zählt nicht. Auf Teppichen, Falltüren und in Pfützen kann man stehen, auf anderen Gegenständen nicht.</p><p>Tipp unten auf eine Person, dann steht ihr Hinweis da. Tipp danach auf ein Feld, um sie hinzustellen. Mit ✕ merkst du dir Felder, die nicht gehen.</p>`,
    starte(stufe, feld, lauf) {
      if (lauf && lauf.v !== 3 && !(lauf.v === 2 && stufe <= 3)) lauf = null; // Fälle von vor der Umstellung passen nicht mehr
      stoss = { ziel: '', stufe: 0 }; const saat = lauf ? lauf.saat : stufe * 100 + w.runde(stufe); F = Fahnder.baue(stufe - 1, saat); P = F.P; n = P.n; O = n - 1; an = 0; kreuz = false;
      z = lauf || { v: 3, saat, ort: Array(n).fill(null), kreuz: [] };
      feld.innerHTML = '<div id="krimi"><div id="plan"></div><div id="akte"><div id="leute"></div><div id="hinweise"></div></div></div>'; zeichne();
      $('plan').onclick = e => { const f = e.target.closest('[data-c]'); if (!f) return; const c = +f.dataset.c, da = z.ort.indexOf(c);
        if (!P.frei.includes(c)) return sag(`${TATDINGE[P.ding[c]][0]} (${P.orte[P.raum[c]][0]}). Darauf kann niemand stehen.`, 3);
        if (kreuz) { if (da < 0) z.kreuz = z.kreuz.includes(c) ? z.kreuz.filter(x => x !== c) : [...z.kreuz, c]; }
        else if (da === an) z.ort[an] = null;
        else if (da >= 0) an = da;
        else { const im = z.ort.find((x, q) => q !== an && x !== null && ((x / n | 0) === (c / n | 0) || x % n === c % n)); if (im !== undefined) return sag(`In dieser Reihe oder Spalte steht schon ${wer(z.ort.indexOf(im))[0]}.`, 3); z.ort[an] = c; w.klang('setzen'); }
        zeichne(); sichere(); pruefe(); };
      $('leute').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'kreuz') kreuz = !kreuz; else { an = +b.dataset.p; kreuz = false; } zeichne(); };
      $('hinweise').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { an = +b.dataset.p; zeichne(); } };
      if (!lauf) blatt(`<h2>${P.name}</h2><p id="frage" style="margin-top:8px">${P.text}</p>${stufe === 1 ? '<div class="liste"><p><b>So geht es:</b> In jeder Reihe und jeder Spalte steht genau eine Person.</p><p><b>Neben</b> heißt direkt links, rechts, darüber oder darunter, im selben Raum. Schräg und durch die Wand zählt nicht.</p><p>Der Mörder war als Einziger mit dem Opfer in einem Raum.</p></div>' : '<p class="klein">Finde heraus, wer wo stand. Dann weißt du, wer der Mörder war.</p>'}<button class="haupt" data-a="los">Ermitteln</button>`, { los() {} });
      else pruefe();
    },
    tipp() {
      const falsch = z.ort.findIndex((c, p) => c !== null && c !== F.ort[p]); if (falsch >= 0) { an = falsch; zeichne(); return `${wer(falsch)[0]} steht noch nicht richtig.`; }
      const fest = {}; z.ort.forEach((c, p) => { if (c !== null) fest[p] = c; });
      const p = Fahnder.folgere(P, F.hinweise, fest, D => { const i = D.findIndex((d, q) => z.ort[q] === null && d.length === 1); return i < 0 ? undefined : i; });
      if (p === undefined) return 'Lies alle Hinweise noch einmal der Reihe nach.'; an = p; kreuz = false; zeichne(); return `Für ${wer(p)[0]} ist nur noch ein Feld möglich. Findest du es?`;
    },
    alle: () => blatt(`<h2>Alle Hinweise</h2><div class="liste">${z.ort.map((c, p) => `<p>${Fahnder.text(P, F.hinweise, p)}</p>`).join('')}</div><button class="haupt" data-a="ok">Schließen</button>`, { ok() {} }),
    leicht: ['wortarten', 'satzarten', 'finden', 'zeiten', 'bausteine', 'satzglieder'], sichern: sichere,
    test: () => ({ F, P, z })
  };
}
