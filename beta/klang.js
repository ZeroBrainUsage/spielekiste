// Musik und Geräusche, im Browser erzeugt. Nur die Wale sind echte Aufnahmen (wal1-3.mp3).
// Klangwerk(ctx, ziel) baut die Instrumente. takt(karte, nr, t) spielt einen Takt der Karte ab Zeitpunkt t.
function Klangwerk(ac, ziel) {
  const hz = m => 440 * 2 ** ((m - 69) / 12), wuerfel = a => a[Math.floor(Math.random() * a.length)], RATE = 22050;
  const musik = ac.createGain(), effekt = ac.createGain(), echo = ac.createDelay(2), rueck = ac.createGain(), echoAn = ac.createGain(), dumpf = ac.createBiquadFilter();
  musik.gain.value = .8; effekt.gain.value = .9; const laut = ac.createGain(); laut.gain.value = 1.8; laut.connect(ziel); musik.connect(laut); effekt.connect(laut);
  echo.delayTime.value = .42; rueck.gain.value = .5; dumpf.type = 'lowpass'; dumpf.frequency.value = 1800;
  echoAn.connect(echo); echo.connect(dumpf); dumpf.connect(rueck); rueck.connect(echo); dumpf.connect(musik);

  const rausch = ac.createBuffer(1, RATE * 3, RATE); { const d = rausch.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }

  function huelle(t, an, laut, aus, wohin) { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(laut, t + an); g.gain.exponentialRampToValueAtTime(.0001, t + an + aus); g.connect(wohin); return g; }
  function ton(form, f, t, an, aus, laut, wohin = musik, bis) { const o = ac.createOscillator(); o.type = form; o.frequency.setValueAtTime(f, t); if (bis) o.frequency.exponentialRampToValueAtTime(bis, t + an + aus); o.connect(huelle(t, an, laut, aus, wohin)); o.start(t); o.stop(t + an + aus + .05); }
  function zisch(t, an, aus, laut, art, f, bis, wohin = musik) { const s = ac.createBufferSource(), q = ac.createBiquadFilter(); s.buffer = rausch; s.loop = true; q.type = art; q.frequency.setValueAtTime(f, t); if (bis) q.frequency.linearRampToValueAtTime(bis, t + an + aus); s.connect(q); q.connect(huelle(t, an, laut, aus, wohin)); s.start(t, Math.random() * 2); s.stop(t + an + aus + .05); }
  const proben = []; // echte Buckelwale (NOAA), werden vom Spiel nachgeladen
  function wal(t, nr) { const p = proben[nr % 3]; if (!p) return; const s = ac.createBufferSource(), g = ac.createGain(), h = ac.createGain(); s.buffer = p; g.gain.value = .42; h.gain.value = .12; s.connect(g); g.connect(musik); s.connect(h); h.connect(echoAn); s.start(t); }
  const flaeche = (ms, t, l, laut) => ms.forEach((m, i) => ton('triangle', hz(m) * (1 + i * .0015), t, l * .4, l * .75, laut));

  // Koto: gezupfte Saite, einmal je Ton berechnet (Karplus-Strong). Eigener Ausgang, damit sich die Musik sofort abschalten lässt
  let ruhig = null; const saiten = {}, neuerAusgang = () => { if (ruhig) { const alt = ruhig; alt.gain.setTargetAtTime(0, ac.currentTime, .15); setTimeout(() => alt.disconnect(), 1500); } ruhig = null; };
  const ausgang = () => { if (!ruhig) { ruhig = ac.createGain(); ruhig.gain.value = .55; ruhig.connect(musik); const h = ac.createGain(); h.gain.value = .22; ruhig.connect(h); h.connect(echoAn); } return ruhig; };
  function saite(m) {
    if (saiten[m]) return saiten[m]; const f = hz(m), n = Math.floor(RATE / f - .5), rest = RATE / f - .5 - n, b = ac.createBuffer(1, RATE * 4, RATE), d = b.getChannelData(0), ring = new Float32Array(n + 1); let v = 0, sp = 0;
    for (let i = 0; i <= n; i++) ring[i] = v = v * .55 + (Math.random() * 2 - 1) * .45; // weicher Anschlag
    for (let i = 0, k = 0; i < d.length; i++) { const x = ring[k % (n + 1)], y = ring[(k + 1) % (n + 1)], neu = (x * (.5 - rest * .5) + y * .5 + sp * rest * .5) * .9975; sp = x; d[i] = x * Math.min(1, (d.length - i) / RATE); ring[k % (n + 1)] = neu; k++; }
    return saiten[m] = b;
  }
  function zupf(m, t, laut) { const s = ac.createBufferSource(), g = ac.createGain(), q = ac.createBiquadFilter(); s.buffer = saite(m); q.type = 'lowpass'; q.frequency.value = 2600; g.gain.value = laut; s.connect(q); q.connect(g); g.connect(ausgang()); s.start(t); }
  function floete(m, t, l, laut) { // Bambusflöte: weicher Ansatz von unten, spätes Vibrato, etwas Atem
    const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), g2 = ac.createGain(), vib = ac.createOscillator(), tief = ac.createGain(), f = hz(m); g2.gain.value = .16; o2.type = 'triangle';
    for (const [x, k] of [[o, 1], [o2, 2]]) { x.frequency.setValueAtTime(f * k * .985, t); x.frequency.linearRampToValueAtTime(f * k, t + .35); tief.connect(x.frequency); }
    vib.frequency.value = 4.3; tief.gain.setValueAtTime(0, t); tief.gain.setValueAtTime(0, t + l * .4); tief.gain.linearRampToValueAtTime(f * .006, t + l * .8); vib.connect(tief);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut, t + .5); g.gain.setValueAtTime(laut, t + l * .55); g.gain.linearRampToValueAtTime(0, t + l); o.connect(g); o2.connect(g2); g2.connect(g); g.connect(ausgang()); for (const x of [o, o2, vib]) { x.start(t); x.stop(t + l + .05); }
    zisch(t, .3, l * .7, laut * .12, 'bandpass', f * 2, 0, ausgang());
  }

  // Stücke: laenge = Sekunden je Takt, akkorde wandern taktweise durch
  const STUECKE = {
    bucht: { laenge: 4, spiel(n, t) { // Leichter Elektroklang: Motorbrummen, weiche Tonfolge, Sonar, Wellen
      const g = [45, 41, 48, 43][(n >> 1) % 4], s = this.laenge / 16, ak = [0, 7, 12, 16, 19].map(x => g + 12 + (x === 16 && g === 45 ? 15 : x));
      flaeche([g + 12, g + 19], t, this.laenge, .035);
      for (let i = 0; i < 8; i++) ton('triangle', hz(g), t + i * 2 * s, .04, .36, i % 4 ? .06 : .11); // Motor
      [0, 3, 6, 10, 12].forEach((x, i) => { if ((n + i) % 4 === 3) return; const f = hz(ak[(i * 2 + n) % 5] + 12); ton('sine', f, t + x * s, .01, .45, .055); ton('triangle', f, t + x * s, .01, .2, .02, echoAn); });
      if (n % 4 === 2) ton('sine', 1046, t + 8 * s, .005, 1, .045, echoAn, 1020); // fernes Sonar
      if (n % 2 === 0) for (let i = 0; i < 4; i++) { const f = 300 + Math.random() * 300; ton('sine', f, t + 1.5 + i * .11, .01, .07, .035, musik, f * 1.6); } // Blubbern
      if (n % 2 === 0) zisch(t, 2.4, 3.2, .09, 'lowpass', 350, 1100);
    } },
    graben: { laenge: 4, spiel(n, t) { // Tiefsee: leises Dröhnen, Meeresrauschen und echte Walgesänge
      const g = [38, 38, 34, 36][(n >> 1) % 4]; flaeche([g, g + 7, g + 12], t, this.laenge, .035);
      if (n % 4 === 0) wal(t + Math.random(), n / 4);
      zisch(t, 2, 3, .05, 'lowpass', 180, 320);
    } },
    eis: { laenge: 3.2, spiel(n, t) { // Glasglocken, Wind und knackendes Eis
      const ak = [[57, 64, 69, 73], [54, 61, 69, 73], [50, 62, 66, 73], [52, 64, 68, 71]][n % 4], s = this.laenge / 8; flaeche(ak.slice(0, 3), t, this.laenge, .045);
      [3, 1, 2, 3, 0, 2, 3, 1].forEach((x, i) => { if ((i + n) % 3 === 2) return; const f = hz(ak[x] + 12); ton('sine', f, t + i * s, .005, 1.1, .08); ton('sine', f * 2.76, t + i * s, .003, .25, .02, echoAn); });
      if (n % 2 === 0) zisch(t, 2, 3.5, .035, 'bandpass', 600, 1100);
      if (Math.random() < .4) for (let i = 0; i < 4; i++) zisch(t + 1 + Math.random() * .5, .001, .03, .035, 'highpass', 2500);
    } },
    hoehlen: { laenge: 2.4, spiel(n, t) { // schleichender Bass, Tropfen und Echo
      const g = [40, 40, 43, 38][(n >> 1) % 4], s = this.laenge / 8;
      [0, , 7, 0, , 10, 7, ,].forEach((x, i) => ton('square', hz(g + x), t + i * s, .01, .2, .06));
      const skala = [0, 3, 5, 7, 10, 12]; [0, 3, 6].forEach(i => { if (Math.random() < .75) { const f = hz(g + 24 + wuerfel(skala)); ton('triangle', f, t + i * s, .005, .4, .13); ton('triangle', f, t + i * s, .005, .3, .07, echoAn); }; });
      for (let i = 0; i < 2; i++) if (Math.random() < .6) { const f = 700 + Math.random() * 900; ton('sine', f, t + Math.random() * 2, .003, .09, .16, echoAn, f * 1.7); }
      zisch(t + 4 * s, .002, .05, .04, 'highpass', 6000);
    } },
    krimi: { laenge: 2.16, spiel(n, t) { // eigene Schleichmelodie: Zupfbass im Swing, Besen, Fingerschnippen, freches Holzblasinstrument
      const s = this.laenge / 4, i = n % 16, b = [[45, 48, 52, 50], [45, 43, 40, 43], [45, 48, 52, 54], [53, 52, 47, 44], [50, 53, 57, 55], [50, 48, 47, 45], [40, 44, 47, 50], [45, 40, 45, 0]][n % 8];
      b.forEach((m, x) => { if (m) { ton('triangle', hz(m), t + x * s, .008, .3, .19); ton('sine', hz(m), t + x * s, .008, .38, .12); } });
      for (const x of [0, 1, 1.67, 2, 3, 3.67]) zisch(t + x * s, .004, .05, x % 2 === 1 ? .035 : .02, 'highpass', 6500);
      for (const x of [1, 3]) { zisch(t + x * s, .001, .035, .11, 'bandpass', 2100); ton('sine', 1500, t + x * s, .001, .03, .03); }
      const M = { 2: [[.67, 64], [1, 69], [2.67, 71]], 3: [[0, 68], [1.67, 64]], 4: [[.67, 65], [1, 69], [1.67, 74], [2, 72]], 5: [[1.67, 71], [2, 69]], 6: [[0, 68], [.67, 71], [1, 74], [2.67, 72], [3, 71]], 7: [[0, 69]], 10: [[1, 76], [1.67, 74], [2, 69]], 11: [[.67, 71], [1, 68], [3, 64]], 12: [[0, 65], [.67, 69], [1, 74], [2.67, 77]], 13: [[0, 74], [1.67, 69]], 14: [[.67, 68], [1, 71], [1.67, 74], [2, 80]], 15: [[0, 81]] }[i] || [];
      M.forEach(([x, m], y) => { const l = y === M.length - 1 ? .42 : .16; ton('square', hz(m), t + x * s, .02, l, .035); ton('triangle', hz(m), t + x * s, .02, l + .06, .13); ton('triangle', hz(m), t + x * s, .02, l, .03, echoAn); });
    } },
    aqua: { laenge: 3.6, spiel(n, t) { // römisch gedacht: Doppelflöte über einem Halteton, Leier, Rahmentrommel und Schellen
      const s = this.laenge / 6, i = n % 8; ton('triangle', hz(50), t, .1, this.laenge, .05); ton('triangle', hz(57), t, .1, this.laenge, .035);
      for (const x of [0, 2, 3, 5]) { ton('sine', x % 3 ? 130 : 95, t + x * s, .003, .2, x % 3 ? .08 : .13, musik, x % 3 ? 95 : 60); if (x % 3) zisch(t + x * s, .002, .06, .03, 'highpass', 5500); }
      [[62, 69, 74], [60, 67, 72], [62, 65, 69], [57, 64, 69]][n % 4].forEach((m, x) => { ton('triangle', hz(m), t + x * s, .004, .8, .075); ton('sine', hz(m), t + (x + 3) * s, .004, .8, .06); });
      const M = [[], [], [[0, 74, 1.5], [1.5, 76, .5], [2, 77, 1], [3, 76, 1], [4, 74, 2]], [[0, 72, 1], [1, 74, 1], [2, 69, 3]], [[0, 77, 1], [1, 76, 1], [2, 74, 1], [3, 72, 1.5], [4.5, 74, .5], [5, 76, 1]], [[0, 74, 4]], [[0, 69, 1], [1, 71, 1], [2, 72, 1], [3, 74, 1], [4, 72, 1], [5, 71, 1]], [[0, 69, 2], [2, 67, 1], [3, 69, 3]]][i];
      M.forEach(([x, m, l]) => { ton('square', hz(m), t + x * s, .04, l * s * .85, .028); ton('triangle', hz(m), t + x * s, .04, l * s * .9, .09); ton('triangle', hz(m - 5), t + x * s, .04, l * s * .85, .03); });
    } },
    sudoku: { laenge: 7, spiel(n, t) { // Koto und Bambusflöte: wenige leise Töne, lange Pausen, jedes Mal anders gesetzt, kein Schlagzeug
      const skala = [62, 64, 67, 69, 71, 74, 76]; if (n === 0) this.ort = 3; const geh = () => { this.ort = Math.max(0, Math.min(6, this.ort + wuerfel([-2, -1, -1, 1, 1, 2]))); return skala[this.ort]; };
      if (n % 4 === 3) { const a = 2 + Math.floor(Math.random() * 2); this.ort = a; floete(skala[a], t + .8, 2.6, .032); floete(skala[a - 1 - Math.floor(Math.random() * 2)], t + 3.3, 3.2, .028); return; } // Flöte antwortet allein
      if (n % 2 === 0) zupf([50, 55, 52, 57][(n >> 1) % 4], t + .1, .2);
      let x = .9 + Math.random() * .5; const z = wuerfel([2, 3, 3, 4]); for (let i = 0; i < z; i++) { zupf(geh(), t + x, .17 - i * .015); x += wuerfel([.75, 1.1, 1.5]); }
    } },
    meerstrom: { laenge: 3.2, spiel(n, t) { // helles, fließendes Auf und Ab
      const g = [48, 45, 41, 43][(n >> 1) % 4], s = this.laenge / 16, ak = [0, 7, 12, 16, 19, 24].map(x => g + 12 + (x === 16 && g === 45 ? 15 : x)); flaeche([g, g + 7], t, this.laenge, .045);
      for (let i = 0; i < 16; i++) { if (i % 4 === 3) continue; const f = hz(ak[i < 8 ? i % 6 : 5 - i % 6]); ton('triangle', f, t + i * s, .01, .3, i % 4 ? .045 : .08); if (i % 4 === 0) ton('sine', f * 2, t + i * s, .01, .3, .03, echoAn); }
      zisch(t, 1.6, 2, .06, 'bandpass', 400, 900);
    } },
    watt: { laenge: 4.2, spiel(n, t) { // ruhige Wellen und ein langsames Glockenspiel
      const g = [50, 47, 43, 45][n % 4], s = this.laenge / 6; flaeche([g, g + 7, g + 12], t, this.laenge, .035);
      [0, 2, 3, 5].forEach((x, i) => { if ((n + i) % 5 === 4) return; const f = hz(g + 24 + [0, 7, 4, 2][(i + n) % 4] - (g === 47 && (i + n) % 4 === 2 ? 1 : 0)); ton('sine', f, t + x * s, .008, .9, .08); ton('sine', f * 3, t + x * s, .004, .2, .015, echoAn); });
      zisch(t, 1.8, 2.6, .1, 'lowpass', 300, 1200);
    } },
    werft: { laenge: 2.88, spiel(n, t) { // Maschinentakt: Hammer, Kolben und eine kurze Tonfolge
      const g = [38, 38, 41, 36][(n >> 1) % 4], s = this.laenge / 8;
      [0, 3, 4, 6].forEach(x => ton('triangle', hz(g), t + x * s, .006, .26, .16)); for (const x of [2, 6]) { zisch(t + x * s, .002, .06, .06, 'bandpass', 2600); ton('sine', 880, t + x * s, .002, .12, .025, echoAn); }
      for (let x = 0; x < 8; x += 2) zisch(t + x * s + s / 2, .02, .12, .03, 'lowpass', 900);
      if (n % 2) [0, 3, 5].forEach((x, i) => { const f = hz(g + 24 + [0, 3, 7, 10][(i + (n >> 1)) % 4]); ton('triangle', f, t + x * s, .01, .3, .08); ton('sine', f, t + x * s, .01, .3, .03, echoAn); });
    } },
    finster: { laenge: 4.8, spiel(n, t) { // fast still: tiefer Ton, ferne Tropfen, einzelne Lichter
      const g = [33, 33, 36, 32][(n >> 1) % 4]; flaeche([g + 12, g + 19], t, this.laenge, .045); ton('sine', hz(g + 12), t, 1.2, this.laenge, .05);
      for (let i = 0; i < 3; i++) if (Math.random() < .65) ton('sine', hz(g + 48 + wuerfel([0, 3, 7, 10, 14])), t + Math.random() * 4, .02, 1.3, .045, echoAn);
      if (n % 3 === 1) ton('sine', 90, t + 1, .6, 1.8, .06, echoAn, 60);
    } }
  };
  const EFFEKTE = {
    setzen(t) { ton('sine', 520, t, .003, .07, .13, effekt, 430); },
    stein(t) { zisch(t, .02, .16, .3, 'lowpass', 420, 180, effekt); ton('sine', 110, t + .15, .002, .09, .28, effekt, 70); },
    ort(t) { ton('sine', 1180, t, .005, .9, .22, effekt, 1150); ton('sine', 1180, t + .38, .005, .7, .07, effekt, 1150); },
    liefern(t, stufe = 0) { const m = 79 + [0, 2, 4, 7, 9, 12][Math.min(5, stufe)]; ton('square', hz(m), t, .003, .07, .05, effekt); ton('square', hz(m + 5), t + .06, .003, .12, .05, effekt); },
    auftrag(t) { [69, 74, 69, 74].forEach((m, i) => ton('triangle', hz(m), t + i * .12, .005, .16, .2, effekt)); },
    warnung(t) { for (const i of [0, .22, .44]) ton('square', 330, t + i, .005, .13, .08, effekt, 290); },
    strom(t) { zisch(t, .5, .9, .3, 'bandpass', 300, 1500, effekt); ton('triangle', 220, t, .02, .7, .18, effekt, 440); },
    richtig(t) { [72, 76, 79].forEach((m, i) => ton('triangle', hz(m), t + i * .08, .005, .25, .2, effekt)); },
    falsch(t) { ton('triangle', 196, t, .01, .28, .2, effekt, 165); },
    lohn(t) { [67, 72, 76, 79, 84].forEach((m, i) => ton('square', hz(m), t + i * .09, .005, .22, .06, effekt)); },
    perle(t) { ton('triangle', hz(84), t, .003, .14, .13, effekt); ton('triangle', hz(91), t + .07, .003, .25, .11, effekt); },
    ende(t) { [64, 60, 57, 52].forEach((m, i) => ton('triangle', hz(m), t + i * .22, .01, .45, .2, effekt)); }
  };
  // Wasserplätschern: Dauerrauschen, dazu viele kleine Tropfen. staerke 0 bis 1
  const bach = ac.createGain(), bq = ac.createBiquadFilter(), bs = ac.createBufferSource(); bach.gain.value = 0; bq.type = 'bandpass'; bq.frequency.value = 950; bq.Q.value = .5; bs.buffer = rausch; bs.loop = true; bs.connect(bq); bq.connect(bach); bach.connect(effekt); bs.start();
  const wasser = v => bach.gain.setTargetAtTime(v * .22, ac.currentTime, v ? .12 : .3);
  const tropfen = (t, v) => { for (let i = 0; i < 1 + v * 4; i++) if (Math.random() < .75) { const f = 450 + Math.random() * 1100; ton('sine', f, t + Math.random() * .12, .004, .05 + Math.random() * .05, v * (.03 + Math.random() * .06), effekt, f * (1.3 + Math.random() * .5)); } };
  return { STUECKE, EFFEKTE, neuerAusgang, musik, proben, wasser, tropfen };
}

// Steuerung im Spiel. Safari gibt Ton erst nach dem ersten Antippen frei, darum wecken() bei jeder Berührung.
const Klang = (() => {
  let ac = null, werk, haupt, stumm = false, karte = null, nr = 0, naechste = 0, leiser = null, stufe = 0, letzte = 0, geladen = false, nass = 0;
  const bereit = () => ac && ac.state === 'running' && !stumm;
  return {
    wecken() {
      if (stumm) return;
      try {
        if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); haupt = ac.createDynamicsCompressor(); haupt.connect(ac.destination); werk = Klangwerk(ac, haupt); setInterval(() => this.planen(), 120); this.lade(); }
        if (ac.state !== 'running') ac.resume().catch(() => {});
      } catch { ac = null; }
    },
    lade() { // Walaufnahmen erst holen, wenn der Pfeilgraben läuft
      if (!ac || karte !== 'graben' || geladen) return; geladen = true;
      [1, 2, 3].forEach(n => fetch(`wal${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => new Promise((ja, nein) => ac.decodeAudioData(b, ja, nein))).then(p => { werk.proben[n - 1] = p; }).catch(() => { geladen = false; }));
    },
    planen() {
      if (bereit() && nass) werk.tropfen(ac.currentTime + .05, nass);
      if (!bereit() || !karte) return; if (naechste < ac.currentTime) naechste = ac.currentTime + .08;
      while (naechste < ac.currentTime + .5) { const s = werk.STUECKE[karte]; s.spiel(nr++, naechste); naechste += s.laenge; }
    },
    musik(k) { if (k !== karte) { karte = k; nr = 0; naechste = 0; if (werk) werk.neuerAusgang(); this.lade(); } },
    leise(an) { if (!ac || an === leiser) return; leiser = an; werk.musik.gain.setTargetAtTime(an ? .22 : .8, ac.currentTime, .25); },
    spiele(name) {
      if (!bereit()) return; const t = ac.currentTime;
      if (name === 'liefern') { if (t - letzte < .09) return; stufe = t - letzte < 1.2 ? stufe + 1 : 0; letzte = t; }
      werk.EFFEKTE[name](t + .01, stufe);
    },
    stumm(an) { stumm = an; if (an) this.ruhe(); else this.wecken(); },
    wasser(v) { nass = v; if (ac) werk.wasser(v); },
    ruhe() { if (ac && ac.state === 'running') ac.suspend().catch(() => {}); },
    get wale() { return werk ? werk.proben.filter(Boolean).length : 0; },
    get zustand() { return ac ? ac.state : 'aus'; }
  };
})();
