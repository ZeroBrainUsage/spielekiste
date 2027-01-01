// Lernstoff Klasse 5 (Realschule BW, Grundniveau zuerst).
// Neue Fragen immer hinten anhängen, das Spiel merkt sich ihre Nummern.
// Ein Thema = {fach, name, ansatz (Lösungsansatz bei Fehlern), schwer:[Nummern der schweren Fragen], fragen:[[Frage, [richtig, falsch, ...], Erklärung], ...]} oder zum Selbstrechnen
// {fach, name, gen(stufe 1-3): {art, frage, loesung, einheit, weg:[Schritte], tipp, trick:[Schritte]}}: Antwort eintippen, bei einem Fehler erscheint der Rechenweg.
// tipp = nur der erste Schritt, nie die Lösung (Knopf vor der Antwort). trick = geschickter Weg, steht nach jeder Antwort.
// typ (nur Deutsch): finden = Wörter antippen, sortieren, fehler = Fehler im Satz antippen, lesen = Text genau lesen. Aufbau der Fragen steht am jeweiligen Thema.
// *Wort* in einer Frage wird hervorgehoben. Die richtige Antwort steht immer zuerst, gemischt wird im Spiel.
// Beim gezielten Versuch (G.saat) sind Orte, Ladung und Aufträge bei jedem Mal gleich. Jeder Topf (o.z) hat seine eigene feste Zahlenfolge
let topf = null; const wuerfel = () => topf ? ((topf.z = topf.z * 16807 % 2147483647) - 1) / 2147483646 : Math.random();
const zufall = (a, b) => a + Math.floor(wuerfel() * (b - a + 1));
const eins = a => a[Math.floor(wuerfel() * a.length)];
function mische(a) { for (let i = a.length - 1; i > 0; i--) { const j = zufall(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const zahl = n => n.toLocaleString('de-DE');
const WA = r => [r, ...mische(['Nomen', 'Verb', 'Adjektiv', 'Pronomen', 'Artikel', 'Präposition'].filter(x => x !== r)).slice(0, 3)];
const SG = r => [r, ...['Subjekt', 'Prädikat', 'Objekt'].filter(x => x !== r)];
const SA = r => [r, ...['Aussagesatz', 'Fragesatz', 'Aufforderungssatz'].filter(x => x !== r)];
const ZF = r => [r, ...['Präsens', 'Präteritum', 'Perfekt', 'Futur I'].filter(x => x !== r)];
const WT = r => [r, ...mische(['Fische', 'Amphibien', 'Reptilien', 'Vögel', 'Säugetiere'].filter(x => x !== r)).slice(0, 3)];

// Rechentricks mit den Zahlen der Aufgabe: { tipp, s: Schritte }
function malTrick(a, b) {
  const x = Math.max(a, b), y = Math.min(a, b), p = x * y, e = x % 10, z = x - e, m = `${x} · ${y}`;
  if (x === 10 || y === 10) return { tipp: 'Mal 10 heißt: eine Null anhängen.', s: ['Mal 10 heißt: eine Null anhängen.', `${m} = ${p}`] };
  if (y === 2) return { tipp: `Mal 2 heißt verdoppeln, also ${x} + ${x}.`, s: ['Mal 2 heißt verdoppeln.', `${x} + ${x} = ${p}`] };
  if (x > 10 && e === 0) return { tipp: `Rechne erst ${z / 10} · ${y} und häng dann eine Null an.`, s: [`${z / 10} · ${y} = ${z / 10 * y}`, `Eine Null anhängen: ${p}`] };
  if (x > 10 && e >= 8) { const o = z + 10, d = 10 - e; return { tipp: `${x} liegt nah an ${o}. Rechne erst ${o} · ${y} und zieh dann ab, was zu viel ist.`, s: [`${m} = ${o} · ${y} − ${d} · ${y}`, `${o * y} − ${d * y} = ${p}`] }; }
  if (x > 10) return { tipp: `Zerlege ${x} in ${z} + ${e} und rechne erst ${z} · ${y}.`, s: [`${m} = ${z} · ${y} + ${e} · ${y}`, `${z * y} + ${e * y} = ${p}`] };
  if (x === 9) return { tipp: `Rechne erst 10 · ${y} und zieh dann einmal ${y} ab.`, s: [`9 · ${y} = 10 · ${y} − ${y}`, `${10 * y} − ${y} = ${p}`] };
  if (y === 4) return { tipp: `Mal 4 heißt: zweimal verdoppeln. Fang mit ${x} + ${x} an.`, s: ['Mal 4 heißt: zweimal verdoppeln.', `2 · ${x} = ${2 * x}`, `2 · ${2 * x} = ${p}`] };
  if (x === 5 || y === 5) { const n = x === 5 ? y : x; return { tipp: `Mal 5 ist die Hälfte von mal 10. Rechne erst 10 · ${n}.`, s: ['Mal 5 ist die Hälfte von mal 10.', `10 · ${n} = ${10 * n}`, `${10 * n} : 2 = ${p}`] }; }
  if (y === 3) return { tipp: `Mal 3 heißt: verdoppeln und noch einmal dazu. Fang mit 2 · ${x} an.`, s: [`3 · ${x} = 2 · ${x} + ${x}`, `${2 * x} + ${x} = ${p}`] };
  return { tipp: `Zerlege ${x} in 5 + ${x - 5} und rechne erst 5 · ${y}.`, s: [`${m} = 5 · ${y} + ${x - 5} · ${y}`, `${5 * y} + ${(x - 5) * y} = ${p}`] };
}
function plusTrick(a, b) { // über den vollen Zehner
  const x = Math.max(a, b), y = Math.min(a, b), d = (10 - x % 10) % 10;
  return x % 10 + y % 10 > 9 && y > d && d ? [`Geh über den vollen Zehner: ${x} + ${d} = ${x + d}`, ...(y - d ? [`${x + d} + ${y - d} = ${x + y}`] : [])] : [`${a} + ${b} = ${a + b}`];
}
function minusTrick(a, b) { // erst die Zehner, dann die Einer
  const z = b - b % 10, e = b % 10; return z && e ? [`Zieh erst ${z} ab, dann ${e}: ${a} − ${z} = ${a - z}`, `${a - z} − ${e} = ${a - b}`] : [`${a} − ${b} = ${a - b}`];
}
function rundenTrick(x, s, u) { const m = u + s / 2; return { trick: [`${zahl(x)} liegt zwischen ${zahl(u)} und ${zahl(u + s)}.`, `Die Mitte ist ${zahl(m)}.`, x === m ? `Genau auf der Mitte wird aufgerundet: ${zahl(u + s)}` : `${zahl(x)} ist ${x > m ? 'größer' : 'kleiner'} als die Mitte: ${zahl(x > m ? u + s : u)}`] }; }
function einheitTrick(n, f, zurueck) {
  const nullen = String(f).length - 1, wort = ['', 'eine Null', 'zwei Nullen', 'drei Nullen'][nullen], p = n * f;
  if (f === 60) return zurueck ? { tipp: `Streich bei beiden Zahlen eine Null: ${p / 10} : 6.`, trick: [`Bei beiden Zahlen eine Null wegstreichen: ${p / 10} : 6`, `Frag umgekehrt: 6 · ${n} = ${p / 10}, also ${n}`] }
    : { tipp: `Rechne erst ${n} · 6 und häng dann eine Null an.`, trick: [...malTrick(n, 6).s, `Eine Null anhängen: ${zahl(p)}`] };
  return zurueck ? { tipp: `Geteilt durch ${zahl(f)} heißt: ${wort} wegstreichen.`, trick: [`Geteilt durch ${zahl(f)} heißt: ${wort} wegstreichen.`, `Aus ${zahl(p)} wird ${n}.`] }
    : { tipp: `Mal ${zahl(f)} heißt: ${wort} anhängen.`, trick: [`Mal ${zahl(f)} heißt: ${wort} anhängen.`, `Aus ${n} wird ${zahl(p)}.`] };
}
function quadratTrick(n) {
  if (n % 10 === 5 && n > 5) { const z = (n - 5) / 10; return { tipp: `Endet die Zahl auf 5, endet das Ergebnis auf 25. Davor kommt ${z} · ${z + 1}.`, trick: ['Endet die Zahl auf 5, endet das Ergebnis auf 25.', `Davor kommt ${z} · ${z + 1} = ${z * (z + 1)}, zusammen ${n * n}.`] }; }
  if (n > 10 && n % 10 && n % 10 < 8) { const v = n - 1; return { tipp: `Zerlege ${n} in 10 + ${n - 10} und rechne erst 10 · ${n}.`, trick: [`Von der Quadratzahl davor aus: ${v}² = ${v * v}`, `Dann ${v} und ${n} dazu: ${v * v} + ${v} + ${n} = ${n * n}`] }; }
  const t = malTrick(n, n); return { tipp: t.tipp, trick: t.s };
}
function teilerTrick(x, t, z) {
  const qs = n => [...String(n)], sum = n => qs(n).reduce((a, b) => a + +b, 0), regel = { 2: 'Durch 2 teilbar sind Zahlen, die auf 0, 2, 4, 6 oder 8 enden.', 5: 'Durch 5 teilbar sind Zahlen, die auf 0 oder 5 enden.', 3: 'Durch 3 teilbar: Die Quersumme muss durch 3 teilbar sein.', 9: 'Durch 9 teilbar: Die Quersumme muss durch 9 teilbar sein.', 6: 'Durch 6 teilbar: Die Zahl ist gerade und ihre Quersumme durch 3 teilbar.' }[t];
  return { tipp: regel, trick: [regel, t === 2 || t === 5 ? `Die nächste solche Zahl nach ${x} ist ${z}.` : `Quersumme von ${z}: ${qs(z).join(' + ')} = ${sum(z)}. Das passt${t === 6 ? ', und die Zahl ist gerade' : ''}.`] };
}

// Was in Klasse 5, erstes Halbjahr (Realschule BW), noch nicht dran war. true = ganzes Thema, sonst die Nummern der Fragen. Zum Freigeben hier einfach löschen.
const SPAETER = {
  aegypten: true, griechen: true, roemer: true, mittelalter: true, zeit: [2, 3, 4, 5, 8, 10, 11], // Geschichte beginnt je nach Schule erst in Klasse 6
  trennen: true, wasser: [4, 5], landschaften: true, // Dichte, Stoffe trennen, Küste und Alpen kommen später
  fische: [4, 7], karte: [9], kontinente: [11], // Metamorphose, Seitenlinienorgan, Höhenlinien, Längenkreise
  vergangenheit: true, gegenwart: [7], bausteine_en: [3, 4, 6, 8, 10], // Vergangenheit, Form mit -ing, Steigerung, some/any und much/many
  flaeche: ['Fläche'] // nur der Umfang, den kennt man aus der Grundschule
};
const istDran = id => SPAETER[id] !== true, frageDran = (id, x) => istDran(id) && !(SPAETER[id] || []).includes(x);
const THEMEN = {
  wortarten: { fach: 'Deutsch', name: 'Wortarten',
    schwer: [4, 6, 7, 9, 12], ansatz: 'Frag dich: Tut jemand etwas (Verb), ist es ein Ding oder Lebewesen (Nomen), sagt es, wie etwas ist (Adjektiv), oder wo etwas ist (Präposition)?', fragen: [
    ['Welche Wortart ist markiert? Das U-Boot *taucht* tief.', WA('Verb'), '„Tauchen“ sagt, was jemand tut. Du kannst es beugen: ich tauche, du tauchst.'],
    ['Welche Wortart ist markiert? Der *dunkle* Graben ist nah.', WA('Adjektiv'), '„Dunkel“ sagt, wie etwas ist. Es lässt sich steigern: dunkel, dunkler, am dunkelsten.'],
    ['Welche Wortart ist markiert? Die *Taucherin* findet ein Wrack.', WA('Nomen'), 'Nomen schreibt man groß und sie können einen Artikel haben: die Taucherin.'],
    ['Welche Wortart ist markiert? *Wir* suchen den Schatz.', WA('Pronomen'), '„Wir“ steht für Personen, ohne sie zu nennen. Das ist ein Personalpronomen.'],
    ['Welche Wortart ist markiert? Der Krebs sitzt *unter* dem Stein.', WA('Präposition'), '„Unter“ sagt, wo etwas ist. Solche Verhältniswörter heißen Präpositionen.'],
    ['Welche Wortart ist markiert? *Die* Qualle leuchtet.', WA('Artikel'), 'Der, die, das, ein und eine sind Artikel. Sie begleiten ein Nomen.'],
    ['Welche Wortart ist markiert? Das Meer ist heute *ruhig*.', WA('Adjektiv'), '„Ruhig“ sagt, wie das Meer ist. Auch hinter „ist“ bleibt es ein Adjektiv.'],
    ['Welche Wortart ist markiert? *Sie* repariert den Motor.', WA('Pronomen'), '„Sie“ ersetzt hier einen Namen. Das macht ein Pronomen.'],
    ['Welches Wort ist ein Verb?', ['schwimmen', 'Schwimmer', 'schnell', 'unter'], 'Schwimmen kannst du beugen: ich schwimme, er schwimmt.'],
    ['Welches Wort ist eine Präposition?', ['zwischen', 'tief', 'tauchen', 'Tiefe'], '„Zwischen“ sagt, wo etwas liegt: zwischen den Felsen.'],
['Welche Wortart ist markiert? Der Taucher steuert ein *Boot*.', WA('Nomen'), 'Du kannst einen Artikel davorsetzen: das Boot. Nomen schreibt man groß.'],
    ['Welche Wortart ist markiert? *Ein* Krake versteckt sich.', WA('Artikel'), '„Ein“ begleitet das Nomen Krake. Es ist ein unbestimmter Artikel.'],
    ['Welche Wortart ist markiert? Wir fahren *durch* den Tunnel.', WA('Präposition'), '„Durch“ zeigt, wo wir entlangfahren. Das ist eine Präposition.'],
    ['Welche Wortart ist markiert? Der Motor *brummt* laut.', WA('Verb'), 'Du kannst es beugen: ich brumme, du brummst, er brummt.'],
    ['Welche Wortart ist markiert? Das *alte* Wrack ist voller Fische.', WA('Adjektiv'), '„Alt“ sagt, wie das Wrack ist, und lässt sich steigern: alt, älter, am ältesten.'],
    ['Welche Wortart ist markiert? *Ihr* habt das Riff gefunden.', WA('Pronomen'), '„Ihr“ steht für Personen, ohne ihre Namen zu nennen.'],
    ['Welches Wort ist ein Adjektiv?', ['mutig', 'Mut', 'tauchen', 'gegen'], 'Mutig lässt sich steigern: mutig, mutiger, am mutigsten.'],
    ['Welches Wort ist ein Nomen?', ['Freude', 'freuen', 'fröhlich', 'froh'], 'Freude hat einen Artikel: die Freude. Auch Gefühle sind Nomen.'] ] },
  satzglieder: { fach: 'Deutsch', name: 'Satzglieder',
    schwer: [4, 6, 12, 14, 15], ansatz: 'Such zuerst das Verb, das ist das Prädikat. Frag dann „Wer oder was?“ nach dem Subjekt und „Wen oder was?“ oder „Wem?“ nach dem Objekt.', fragen: [
    ['Welches Satzglied ist markiert? *Der Hai* jagt einen Fisch.', SG('Subjekt'), 'Frage: Wer jagt einen Fisch? Der Hai. „Wer oder was?“ führt zum Subjekt.'],
    ['Welches Satzglied ist markiert? Der Hai *jagt* einen Fisch.', SG('Prädikat'), 'Das Prädikat sagt, was jemand tut. Es ist immer ein Verb.'],
    ['Welches Satzglied ist markiert? Der Hai jagt *einen Fisch*.', SG('Objekt'), 'Frage: Wen oder was jagt der Hai? Einen Fisch. Das ist ein Objekt.'],
    ['Welches Satzglied ist markiert? Heute repariert *Mia* das Boot.', SG('Subjekt'), 'Wer repariert das Boot? Mia. Das Subjekt muss nicht vorne stehen.'],
    ['Welches Satzglied ist markiert? Die Forscher helfen *dem Wal*.', SG('Objekt'), 'Frage: Wem helfen die Forscher? Dem Wal. Das ist ein Objekt.'],
    ['Welches Satzglied ist markiert? Am Abend *leuchtet* das Riff.', SG('Prädikat'), '„Leuchtet“ ist das Verb im Satz, also das Prädikat.'],
    ['Welches Satzglied ist markiert? *Den Schatz* findet Tom.', SG('Objekt'), 'Wer findet? Tom, das Subjekt. Wen oder was findet er? Den Schatz, das Objekt.'],
    ['Mit welcher Frage findest du das Subjekt?', ['Wer oder was?', 'Wem?', 'Wen oder was?', 'Wo?'], 'Das Subjekt steht im Nominativ. Du fragst: Wer oder was?'],
    ['Welche Probe zeigt dir, was ein Satzglied ist?', ['Umstellprobe', 'Reimprobe', 'Hörprobe'], 'Was beim Umstellen zusammenbleibt, ist ein Satzglied.'],
['Welches Satzglied ist markiert? *Das kleine Boot* fährt zum Riff.', SG('Subjekt'), 'Wer oder was fährt zum Riff? Das kleine Boot.'],
    ['Welches Satzglied ist markiert? Lena *öffnet* die Luke.', SG('Prädikat'), '„Öffnet“ sagt, was Lena tut.'],
    ['Welches Satzglied ist markiert? Lena öffnet *die Luke*.', SG('Objekt'), 'Wen oder was öffnet Lena? Die Luke.'],
    ['Welches Satzglied ist markiert? Der Lehrer gibt *den Kindern* eine Karte.', SG('Objekt'), 'Wem gibt der Lehrer eine Karte? Den Kindern. Das ist ein Dativobjekt.'],
    ['Welches Satzglied ist markiert? Gestern *fanden* wir eine Muschel.', SG('Prädikat'), '„Fanden“ ist das Verb im Satz.'],
    ['Welches Satzglied ist markiert? Im Riff wohnt *ein Krake*.', SG('Subjekt'), 'Wer oder was wohnt im Riff? Ein Krake. Das Subjekt steht hier hinten.'],
    ['Mit welcher Frage findest du das Dativobjekt?', ['Wem?', 'Wer oder was?', 'Wen oder was?', 'Wann?'], 'Zum Beispiel: Wem hilft Mia? Dem Wal.'] ] },
  zeiten: { fach: 'Deutsch', name: 'Zeitformen',
    schwer: [5, 7, 13, 14, 15], ansatz: 'Schau auf die Verben: nur eines und jetzt (Präsens), nur eines und vorbei (Präteritum), „haben“ oder „sein“ mit Partizip (Perfekt), „werden“ mit Grundform (Futur I).', fragen: [
    ['Welche Zeitform? Das Boot *sinkt*.', ZF('Präsens'), 'Es passiert jetzt: Präsens, die Gegenwart.'],
    ['Welche Zeitform? Das Boot *sank*.', ZF('Präteritum'), '„Sank“ ist vergangen und besteht aus nur einem Verb: Präteritum.'],
    ['Welche Zeitform? Das Boot *ist gesunken*.', ZF('Perfekt'), 'Eine Form von „sein“ oder „haben“ im Präsens und das Partizip: Perfekt.'],
    ['Welche Zeitform? Das Boot *wird sinken*.', ZF('Futur I'), '„Werden“ und die Grundform zeigen die Zukunft: Futur I.'],
    ['Welche Zeitform? Wir *haben* einen Wal *gesehen*.', ZF('Perfekt'), '„Haben“ und das Partizip „gesehen“ bilden das Perfekt.'],
    ['Wie heißt „er schwimmt“ im Präteritum?', ['er schwamm', 'er schwimmte', 'er ist geschwommen', 'er wird schwimmen'], 'Schwimmen ist ein starkes Verb: Der Vokal ändert sich zu „schwamm“.'],
    ['Wie heißt „ich tauche“ im Präteritum?', ['ich tauchte', 'ich toch', 'ich bin getaucht', 'ich werde tauchen'], 'Tauchen ist ein schwaches Verb: Es bekommt die Endung -te.'],
    ['Wie heißt „sie findet“ im Präteritum?', ['sie fand', 'sie findete', 'sie hat gefunden', 'sie fandete'], 'Finden ist stark: finden, fand, gefunden.'],
    ['Wie heißt „wir fahren“ im Futur I?', ['wir werden fahren', 'wir fuhren', 'wir sind gefahren', 'wir fahren bald'], 'Futur I: eine Form von „werden“ und die Grundform.'],
['Welche Zeitform? Die Robbe *schlief*.', ZF('Präteritum'), 'Schlafen, schlief, geschlafen: „schlief“ ist das Präteritum.'],
    ['Welche Zeitform? Die Robbe *hat geschlafen*.', ZF('Perfekt'), '„Hat“ und das Partizip „geschlafen“ bilden das Perfekt.'],
    ['Welche Zeitform? Morgen *werden* wir *tauchen*.', ZF('Futur I'), '„Werden“ und die Grundform „tauchen“ bilden das Futur I.'],
    ['Welche Zeitform? Der Krebs *läuft* seitwärts.', ZF('Präsens'), 'Es passiert jetzt oder immer: Präsens.'],
    ['Wie heißt „ich sehe“ im Präteritum?', ['ich sah', 'ich sehte', 'ich habe gesehen', 'ich werde sehen'], 'Sehen ist stark: sehen, sah, gesehen.'],
    ['Wie heißt „er geht“ im Perfekt?', ['er ist gegangen', 'er ging', 'er hat gegangen', 'er wird gehen'], 'Verben der Bewegung bilden das Perfekt meist mit „sein“.'],
    ['Wie heißt „wir bringen“ im Präteritum?', ['wir brachten', 'wir bringten', 'wir haben gebracht', 'wir brangen'], 'Bringen ist unregelmäßig: bringen, brachte, gebracht.'] ] },
  satzarten: { fach: 'Deutsch', name: 'Satzarten',
    schwer: [4, 5, 6, 10, 11], ansatz: 'Überleg, was der Satz will: etwas mitteilen, etwas wissen oder jemanden auffordern. Schau dann, wo das gebeugte Verb steht. Im Nebensatz steht es ganz am Ende.', fragen: [
    ['Welche Satzart? Das Wrack liegt in 40 Metern Tiefe', SA('Aussagesatz'), 'Der Satz teilt etwas mit, und das Verb „liegt“ steht an zweiter Stelle. Am Ende kommt ein Punkt.'],
    ['Welche Satzart? Taucht das Boot schon auf', SA('Fragesatz'), 'Das Verb „taucht“ steht vorne, und man kann mit Ja oder Nein antworten. Am Ende kommt ein Fragezeichen.'],
    ['Welche Satzart? Schließ bitte die Luke', SA('Aufforderungssatz'), 'Jemand soll etwas tun. „Schließ“ ist die Befehlsform. Am Ende kommt oft ein Ausrufezeichen.'],
    ['Welches Zeichen fehlt? Wohin fährt das U-Boot', ['?', '.', '!'], '„Wohin“ ist ein Fragewort. Der Satz braucht ein Fragezeichen.'],
    ['An welcher Stelle steht das gebeugte Verb? „Morgen fährt das Boot los.“', ['an zweiter Stelle', 'an erster Stelle', 'ganz am Ende'], '„Morgen“ ist das erste Satzglied, dann kommt „fährt“. Im Aussagesatz steht es an zweiter Stelle.'],
    ['Welcher Teil ist der Nebensatz? „Wir warten, weil es stürmt.“', ['weil es stürmt', 'Wir warten', 'es gibt keinen'], 'Im Nebensatz steht das gebeugte Verb am Ende: weil es stürmt.'],
    ['Wo fehlt ein Komma? „Ich weiß dass Wale singen.“', ['vor „dass“', 'nach „dass“', 'vor „singen“', 'nirgends'], 'Vor „dass“ beginnt ein Nebensatz. Dort steht ein Komma.'],
['Welche Satzart? Wie tief ist der Graben', SA('Fragesatz'), 'Der Satz beginnt mit dem Fragewort „wie“. Am Ende kommt ein Fragezeichen.'],
    ['Welche Satzart? Im Riff leben viele Fische', SA('Aussagesatz'), 'Der Satz teilt etwas mit. Das Verb „leben“ steht an zweiter Stelle. Am Ende kommt ein Punkt.'],
    ['Welche Satzart? Nimm die Taschenlampe mit', SA('Aufforderungssatz'), '„Nimm“ ist die Befehlsform. Jemand soll etwas tun. Am Ende kommt oft ein Ausrufezeichen.'],
    ['Welcher Teil ist der Nebensatz? „Als es dunkel wurde, tauchten wir auf.“', ['Als es dunkel wurde', 'tauchten wir auf', 'es gibt keinen'], 'Im Nebensatz steht das gebeugte Verb am Ende: „wurde“. Er kann auch vorne stehen.'],
    ['Wo fehlt ein Komma? „Wir tauchen auf wenn die Luft knapp wird.“', ['vor „wenn“', 'nach „wenn“', 'vor „knapp“', 'nirgends'], 'Mit „wenn“ beginnt ein Nebensatz. Davor steht ein Komma.'] ] },
  bausteine: { fach: 'Deutsch', name: 'Wortbausteine',
    schwer: [5, 6, 7, 11], ansatz: 'Such verwandte Wörter. Was in allen gleich bleibt, ist der Stamm. Davor steht das Präfix, dahinter das Suffix.', fragen: [
    ['Was ist der Wortstamm von „abtauchen“?', ['tauch', 'ab', 'en', 'abtau'], 'ab + tauch + en. Der Stamm steckt auch in Taucher und getaucht.'],
    ['Welcher Baustein ist „un“ in „unsichtbar“?', ['Präfix (Vorsilbe)', 'Suffix (Nachsilbe)', 'Wortstamm'], '„Un“ steht vor dem Stamm. Das ist ein Präfix.'],
    ['Welcher Baustein ist „ung“ in „Strömung“?', ['Suffix (Nachsilbe)', 'Präfix (Vorsilbe)', 'Wortstamm'], '„Ung“ steht hinter dem Stamm. Das ist ein Suffix.'],
    ['Welches Wort ist aus zwei Nomen zusammengesetzt?', ['Meerestier', 'Rettung', 'mutig', 'verlaufen'], 'Meer + Tier, verbunden durch „es“: ein Kompositum.'],
    ['Welchen Artikel hat „Tiefseeboot“?', ['das', 'die', 'der'], 'Bei zusammengesetzten Nomen bestimmt der letzte Teil: das Boot.'],
    ['Welche Endung macht aus „sauber“ ein Nomen?', ['-keit', '-ung', '-lich', '-bar'], 'Sauber wird zu Sauberkeit. Wörter auf -keit, -heit und -ung sind Nomen, man schreibt sie groß.'],
    ['Welches Wort gehört zur Wortfamilie „fahren“?', ['Gefährte', 'Gefahr', 'Farbe', 'Fahne'], 'Ein Gefährte ist jemand, der mit dir fährt. Gefahr hat einen anderen Ursprung.'],
['Was ist der Wortstamm von „bezahlbar“?', ['zahl', 'be', 'bar', 'bezahl'], 'be + zahl + bar. Verwandt sind Zahlung und zahlen.'],
    ['Welcher Baustein ist „ver“ in „verlaufen“?', ['Präfix (Vorsilbe)', 'Suffix (Nachsilbe)', 'Wortstamm'], '„Ver“ steht vor dem Stamm „lauf“.'],
    ['Welcher Baustein ist „lich“ in „freundlich“?', ['Suffix (Nachsilbe)', 'Präfix (Vorsilbe)', 'Wortstamm'], '„Lich“ steht hinter dem Stamm „freund“ und macht daraus ein Adjektiv.'],
    ['Welchen Artikel hat „Hafenmauer“?', ['die', 'der', 'das'], 'Der letzte Teil bestimmt den Artikel: die Mauer.'],
    ['Welches Wort besteht aus einem Adjektiv und einem Nomen?', ['Blauwal', 'Seestern', 'Taucher', 'Rettung'], 'blau + Wal. Seestern besteht aus zwei Nomen.'],
    ['Welches Wort gehört zur Wortfamilie „schwimmen“?', ['Schwimmbad', 'schwer', 'schwanken', 'Schwan'], 'Der Stamm „schwimm“ steckt in Schwimmbad.'] ] },
  finden: { fach: 'Deutsch', name: 'Wörter finden', typ: 'finden',
    schwer: [8, 10, 14, 16, 17, 18, 19, 20, 21], ansatz: 'Lies jedes Wort einzeln und mach die Probe. Nomen: Passt ein Artikel davor? Verb: Kannst du es mit ich und du beugen? Adjektiv: Kannst du es steigern?', fragen: [
    ['Adjektive', ['Der *mutige* Taucher sieht im *dunklen* Wrack eine *kleine* Krabbe.'], 'Sie sagen, wie etwas ist: Wie ist der Taucher? Mutig.'],
    ['Adjektive', ['Ein *alter* Anker liegt neben der *schweren* Kiste.'], 'Wie ist der Anker? Alt. Wie ist die Kiste? Schwer.'],
    ['Adjektive', ['Das *blaue* Boot bringt *frisches* Wasser zur *einsamen* Insel.'], 'Jedes davon beschreibt das Nomen dahinter.'],
    ['Adjektive', ['Der *hungrige* Hai folgt dem *bunten* Schwarm durch das *klare* Wasser.'], 'Wie ist der Hai? Hungrig. Wie ist das Wasser? Klar.'],
    ['Adjektive', ['Die *neugierige* Robbe spielt mit einem *runden* Stein.'], 'Wie ist die Robbe? Neugierig. Wie ist der Stein? Rund.'],
    ['Adjektive', ['Im *tiefen* Graben wohnt ein *scheuer* Krake mit *langen* Armen.'], 'Alle drei kannst du steigern: tief, tiefer, am tiefsten.'],
    ['Verben', ['Die Robbe *taucht* und *fängt* einen Fisch.'], 'Was tut die Robbe? Sie taucht und sie fängt.'],
    ['Verben', ['Mia *öffnet* die Luke, Ben *startet* den Motor und Tom *winkt*.'], 'Frag bei jeder Person: Was tut sie?'],
    ['Verben', ['Der Wal *singt*, während die Fische *schlafen*.'], '„Während“ verbindet nur die beiden Teile. Du kannst es nicht beugen.'],
    ['Verben', ['Wir *suchen* den Schatz, aber wir *finden* nur Sand.'], 'Du kannst sie beugen: ich suche, du suchst. Ich finde, du findest.'],
    ['Verben', ['Das Boot *sinkt*, weil Wasser in den Rumpf *läuft*.'], 'Im Nebensatz mit „weil“ steht das Verb ganz am Ende.'],
    ['Nomen', ['Der *Hai* jagt einen *Fisch* durch das *Riff*.'], 'Vor alle drei passt ein Artikel: der Hai, der Fisch, das Riff.'],
    ['Nomen', ['Am *Abend* leuchtet die *Qualle* im *Wasser*.'], 'Der Abend, die Qualle, das Wasser: Nomen schreibt man groß.'],
    ['Nomen', ['Die *Forscherin* findet unter dem *Sand* eine alte *Münze*.'], 'Die Forscherin, der Sand, die Münze: Nomen schreibt man groß.'],
    ['Nomen', ['Das kleine *Boot* bringt der *Insel* neue *Hoffnung*.'], 'Auch Dinge, die du nicht anfassen kannst, sind Nomen: die Hoffnung.'],
    ['Nomen', ['Nach dem *Sturm* hilft die *Mannschaft* einem jungen *Wal*.'], 'Der Sturm, die Mannschaft, der Wal: Nomen schreibt man groß.'],
    ['Präpositionen', ['Der Krebs sitzt *unter* dem Stein *neben* der Muschel.'], 'Beide sagen, wo etwas ist.'],
    ['Präpositionen', ['Wir fahren *durch* den Tunnel *zwischen* den Felsen.'], 'Beide zeigen, wo etwas ist oder entlangführt.'],
    ['Präpositionen', ['*Auf* dem Deck steht eine Kiste *mit* Seilen.'], '„Auf“ sagt, wo die Kiste steht. „Mit“ sagt, was dabei ist.'],
    ['Präpositionen', ['*Ohne* Lampe taucht niemand *in* die Höhle.'], 'Präpositionen stehen meist vor einem Nomen und verändern sich nie.'],
    ['Personalpronomen', ['*Wir* rufen den Kapitän, aber *er* hört *uns* nicht.'], '„Er“ steht für den Kapitän. „Uns“ gehört zu „wir“.'],
    ['Personalpronomen', ['*Sie* gibt *ihm* die Karte, und *ich* halte die Lampe.'], 'Sie stehen für Personen, ohne deren Namen zu nennen.'] ] },
  sortieren: { fach: 'Deutsch', name: 'Wörter sortieren', typ: 'sortieren',
    schwer: [3, 4, 6, 8], ansatz: 'Mach die Probe: Passt ein Artikel davor, ist es ein Nomen. Kannst du es beugen, ist es ein Verb. Kannst du es steigern, ist es ein Adjektiv.', fragen: [ // [Art, [Nomen, Verben, Adjektive], Erklärung]
    ['Wortarten', [['die Welle', 'der Anker'], ['sinkt', 'leuchtet'], ['salzig', 'mutig']], 'Wörter auf -ig sind meist Adjektive.'],
    ['Wortarten', [['die Muschel', 'der Taucher'], ['schwimmt', 'findet'], ['eckig', 'bunt']], 'Beugen hilft bei Verben: ich finde, er findet.'],
    ['Wortarten', [['die Insel', 'der Motor'], ['repariert', 'taucht'], ['hungrig', 'gefährlich']], 'Wörter auf -ig und -lich sind meist Adjektive.'],
    ['Wortarten', [['die Freiheit', 'die Strömung'], ['rettet', 'flüchtet'], ['friedlich', 'sandig']], 'Wörter auf -heit, -keit und -ung sind Nomen.'],
    ['Wortarten', [['die Krankheit', 'die Rettung'], ['hilft', 'verliert'], ['ängstlich', 'kräftig']], 'Wörter auf -heit, -keit und -ung sind Nomen.'],
    ['Wortarten', [['die Qualle', 'der Hafen'], ['singt', 'öffnet'], ['ruhig', 'langsam']], 'Steigern hilft bei Adjektiven: langsam, langsamer, am langsamsten.'],
    ['Wortarten', [['die Freude', 'der Mut'], ['freut', 'lacht'], ['fröhlich', 'lustig']], 'Auch Gefühle sind Nomen: die Freude, der Mut.'],
    ['Wortarten', [['die Nahrung', 'die Angst'], ['jagt', 'frisst'], ['giftig', 'winzig']], 'Auch Gefühle sind Nomen: die Angst.'],
    ['Wortarten', [['die Dunkelheit', 'das Abenteuer'], ['beginnt', 'endet'], ['neblig', 'stürmisch']], 'Aus „dunkel“ wird mit -heit ein Nomen: die Dunkelheit.'],
    ['Wortarten', [['der Leuchtturm', 'die Karte'], ['klettert', 'trägt'], ['rostig', 'wertvoll']], 'Beugen hilft bei Verben: ich trage, er trägt.'],
    ['Wortarten', [['der Delfin', 'die Höhle'], ['gräbt', 'schläft'], ['steinig', 'freundlich']], 'Beugen hilft bei Verben: ich grabe, er gräbt.'] ] },
  fehler: { fach: 'Deutsch', name: 'Fehler suchen', typ: 'fehler',
    schwer: [6, 7, 8, 12, 14, 15], ansatz: 'Lies den Satz Wort für Wort, am besten von hinten nach vorn. Verlängern hilft bei d und t, ein verwandtes Wort bei h und ä. Prüf dann, ob das Verb zur Person passt.', fragen: [ // [Art, [Satz, {falsch: [richtig, Regel]}]]
    ['Rechtschreibfehler', ['Die kleine robbe schwimt zum Boot.', { robbe: ['Robbe', 'Es heißt die Robbe. Nomen schreibt man groß.'], schwimt: ['schwimmt', 'Das i ist kurz, deshalb steht ein doppeltes m wie in schwimmen.'] }]],
    ['Rechtschreibfehler', ['Der Taucher siet eine alte kiste.', { siet: ['sieht', 'Es kommt von sehen. Das h bleibt.'], kiste: ['Kiste', 'Es heißt die Kiste. Nomen schreibt man groß.'] }]],
    ['Rechtschreibfehler', ['Im Haffen liegt ein Grünes Boot.', { Haffen: ['Hafen', 'Das a ist lang. Danach steht nur ein f.'], Grünes: ['grünes', 'Es sagt, wie das Boot ist. Adjektive schreibt man klein.'] }]],
    ['Rechtschreibfehler', ['Wir Suchen einen schatz.', { Suchen: ['suchen', 'Wir tun etwas. Verben schreibt man klein.'], schatz: ['Schatz', 'Es heißt der Schatz. Nomen schreibt man groß.'] }]],
    ['Rechtschreibfehler', ['Der Krebs verstekt sich unter dem Sant.', { verstekt: ['versteckt', 'Nach dem kurzen e steht ck.'], Sant: ['Sand', 'Ein verwandtes Wort hilft: sandig. Also mit d.'] }]],
    ['Rechtschreibfehler', ['Am Abent wird das Wasser kald.', { Abent: ['Abend', 'Verlängern hilft: die Abende. Also mit d.'], kald: ['kalt', 'Verlängern hilft: kälter. Also mit t.'] }]],
    ['Rechtschreibfehler', ['Die Freiheid ist uns sehr wichtich.', { Freiheid: ['Freiheit', 'Die Endung heißt -heit, immer mit t.'], wichtich: ['wichtig', 'Verlängern hilft: wichtige. Also mit g.'] }]],
    ['Rechtschreibfehler', ['Der Wal ist gros und wiegt fiel.', { gros: ['groß', 'Das o ist lang. Danach steht ß.'], fiel: ['viel', 'Mit v bedeutet es eine Menge. „Fiel“ kommt von fallen.'] }]],
    ['Rechtschreibfehler', ['Ich glaube, das der Motor kaput ist.', { das: ['dass', 'Hier beginnt ein Nebensatz. „Dieses“ passt nicht, also dass mit ss.'], kaput: ['kaputt', 'Das u ist kurz, deshalb steht ein doppeltes t.'] }]],
    ['Grammatikfehler', ['Der Hai jagen einen Fisch.', { jagen: ['jagt', 'Es ist nur ein Hai: er jagt.'] }]],
    ['Grammatikfehler', ['Viele Fische schwimmt durch das Riff.', { schwimmt: ['schwimmen', 'Es sind mehrere: sie schwimmen.'] }]],
    ['Grammatikfehler', ['Das Boot ist größer wie der Wal.', { wie: ['als', 'Bei einem Unterschied steht als. „Wie“ steht nur, wenn etwas gleich ist.'] }]],
    ['Grammatikfehler', ['Ben hilft den kleinen Wal.', { den: ['dem', 'Frag: Wem hilft Ben? Dem kleinen Wal.'] }]],
    ['Grammatikfehler', ['Mia sucht der goldenen Schatz.', { der: ['den', 'Frag: Wen oder was sucht Mia? Den goldenen Schatz.'] }]],
    ['Grammatikfehler', ['Wir haben gestern ein großen Wal gesehen.', { ein: ['einen', 'Frag: Wen oder was haben wir gesehen? Einen großen Wal.'] }]],
    ['Grammatikfehler', ['Tom hat schon nach Hause gegangen.', { hat: ['ist', 'Gehen ist eine Bewegung. Das Perfekt heißt: ist gegangen.'] }]] ] },
  lesen: { fach: 'Deutsch', name: 'Genau lesen', typ: 'lesen',
    schwer: [3, 9, 10, 11, 14], ansatz: 'Lies zuerst die Frage, dann den Text und dann noch einmal die Frage. Achte auf kleine Wörter wie nicht, kein, nur, außer, aber und erst.', fragen: [ // [Frage, [richtig, falsch, ...], Erklärung, Text]: *Stelle* wird erst beim zweiten Lesen markiert
    ['Wer tauchte am Dienstag?', ['nur Ben', 'Mia und Ben', 'nur Mia', 'niemand'], 'Beide wollten tauchen, aber Mia blieb im Boot.', 'Am Montag tauchten Mia und Ben zum Wrack. Am Dienstag wollten beide zum Riff. *Wegen der Strömung blieb Mia aber im Boot.* Ben fand dort eine Muschel.'],
    ['Wie viele heile Lampen hat Lena noch bei sich?', ['eine', 'zwei', 'drei', 'keine'], 'Von drei Lampen fallen zwei weg: die kaputte und die verliehene.', 'Lena hat drei Lampen eingepackt. *Eine ist kaputt, und eine heile verleiht sie an Tom.* Dann geht sie an Bord.'],
    ['Wann fährt das Boot heute ab?', ['um 11 Uhr', 'um 9 Uhr', 'um 10 Uhr', 'gar nicht'], 'Heute ist Sonntag, und sonntags fährt es erst um 11 Uhr.', 'Das Boot fährt jeden Tag um 9 Uhr ab, *nur sonntags erst um 11 Uhr. Heute ist Sonntag.*'],
    ['Welches Boot ist am langsamsten?', ['das grüne', 'das blaue', 'das rote'], 'Rot ist schneller als Blau, und Grün ist langsamer als Blau.', 'Im Hafen liegen drei Boote. Das rote ist schneller als das blaue. *Das grüne ist langsamer als das blaue.*'],
    ['Welche Tiere mag Jo nicht?', ['Quallen', 'Rochen', 'Wale', 'alle Meerestiere'], '„Außer“ heißt: Quallen sind die Ausnahme.', 'Kapitänin Jo mag alle Meerestiere *außer Quallen*. Am liebsten beobachtet sie Rochen.'],
    ['Was tat Tom zuerst?', ['Er startete den Motor', 'Er schloss die Luke', 'Er tat beides gleichzeitig'], '„Umgekehrt“ dreht die Reihenfolge um.', 'Tom sollte zuerst die Luke schließen und danach den Motor starten. *Er machte es genau umgekehrt.*'],
    ['Wer hat das Netz zerrissen?', ['der Delfin', 'der Hai', 'beide zusammen'], '„Nicht der Hai, sondern der Delfin“: Der Hai war es also nicht.', '*Nicht der Hai, sondern der Delfin* hat das Netz zerrissen. Der Hai schwamm nur vorbei.'],
    ['Wann isst Ida heute etwas?', ['nach dem Tauchen', 'vor dem Tauchen', 'während des Tauchens'], '„Nie“ schließt das Essen vor dem Tauchen aus.', '*Vor dem Tauchen isst Ida nie etwas.* Danach hat sie immer großen Hunger und isst ein Brot. Heute taucht sie um 10 Uhr.'],
    ['Auf wie vielen Inseln gibt es keine Palmen?', ['auf zwei', 'auf drei', 'auf fünf', 'auf keiner'], 'Fünf Inseln, davon drei mit Palmen: Es bleiben zwei.', 'Die Karte zeigt fünf Inseln. Auf drei davon wachsen Palmen, *auf den anderen gibt es nur Felsen*.'],
    ['Wo ist der Schatz wirklich?', ['in der Höhle', 'im Wrack', 'im Boot'], 'Paul glaubt nur, dass er im Wrack liegt.', 'Paul glaubt, dass der Schatz im Wrack liegt. *In Wahrheit hat Nora ihn längst in die Höhle gebracht.*'],
    ['Was geschah zuerst?', ['Das Schiff fuhr vorbei', 'Der Wal tauchte auf', 'Beides geschah gleichzeitig'], '„Nachdem“ zeigt, was vorher war.', 'Der Wal tauchte auf, *nachdem das Schiff vorbeigefahren war*. Dann wurde es still.'],
    ['Wie viele Kinder tragen eine Schwimmweste?', ['vier', 'sechs', 'zwei', 'fünf'], 'Sechs Kinder, nur Finn und Marie haben keine an: Es bleiben vier.', 'An Bord sind sechs Kinder, darunter Finn und Marie. *Alle außer Finn und Marie* tragen eine Schwimmweste.'],
    ['Welches Wort ist *kein* Verb?', ['mutig', 'tauchen', 'singen', 'öffnen'], 'Mutig ist ein Adjektiv. Die anderen kannst du beugen.'],
    ['Welches Wort ist *kein* Adjektiv?', ['Angst', 'mutig', 'salzig', 'bunt'], 'Es heißt die Angst. Das ist ein Nomen.'],
    ['Welches Wort schreibt man *nicht* groß?', ['LEUCHTET', 'INSEL', 'RETTUNG', 'ANKER'], 'Leuchtet ist ein Verb. Die anderen sind Nomen: die Insel, die Rettung, der Anker.'],
    ['Welcher Satz ist *keine* Frage?', ['Komm bitte her!', 'Wo bist du?', 'Kommst du mit?', 'Wann geht es los?'], 'Das ist eine Aufforderung mit Ausrufezeichen.'],
    ['Welches Wort ist *kein* Nomen?', ['fröhlich', 'Freude', 'Boot', 'Hoffnung'], 'Fröhlich ist ein Adjektiv. Vor die anderen passt ein Artikel.'],
    ['Welches Tier kommt *nicht* vor? Hai, Wal und Robbe schwimmen zum Riff.', ['der Krake', 'der Hai', 'der Wal', 'die Robbe'], 'Im Satz stehen nur Hai, Wal und Robbe.'] ] },
  runden: { fach: 'Mathe', name: 'Runden', gen(st = 2) {
    const [s, n] = eins([[10, 'Zehner'], [100, 'Hunderter'], [1000, 'Tausender'], [10000, 'Zehntausender']].slice(st > 2 ? 1 : 0, st + 1));
    let x = zufall(s * 2, s * [0, 30, 90, 900][st]); if (x % s === 0) x += s / 10 * 3;
    const u = Math.floor(x / s) * s, z = Math.floor(x / (s / 10)) % 10, auf = z >= 5, r = auf ? u + s : u;
    return { ...rundenTrick(x, s, u), tipp: `Such die ${n}-Stelle. Entscheidend ist nur die Ziffer rechts daneben.`, art: n, frage: `Runde ${zahl(x)} auf ${n}.`, loesung: r, weg: [`Die ${n}-Stelle in ${zahl(x)} ist die ${Math.floor(x / s) % 10}.`, `Die Ziffer rechts daneben ist die ${z}.`,
      auf ? `${z} ist 5 oder mehr, also aufrunden.` : `${z} ist kleiner als 5, also abrunden.`, `${zahl(x)} ≈ ${zahl(r)}`] }; } },
  rechnen: { fach: 'Mathe', name: 'Rechenregeln', gen(st = 2) {
    const [u, o] = [0, [2, 6], [2, 9], [6, 12]][st], a = zufall(...[0, [3, 10], [3, 20], [12, 40]][st]), b = zufall(u, o), c = zufall(3, o), d = zufall(u, o), k = zufall(0, 5), g = b * c + a, punkt = 'Punkt vor Strich: zuerst malnehmen.', bc = malTrick(b, c);
    if (k === 0) return { tipp: `Punkt vor Strich, also erst ${b} · ${c}. ${bc.tipp}`, trick: [...bc.s, ...plusTrick(a, b * c)], art: k, frage: `${a} + ${b} · ${c} = ?`, loesung: g, weg: [punkt, `${b} · ${c} = ${b * c}`, `${a} + ${b * c} = ${g}`] };
    if (k === 1) return { tipp: `Erst die Klammer: ${a} + ${b}. Rechne das Ergebnis dann mal ${c}.`, trick: [`In der Klammer steht ${a + b}.`, ...malTrick(a + b, c).s], art: k, frage: `(${a} + ${b}) · ${c} = ?`, loesung: (a + b) * c, weg: ['Die Klammer kommt zuerst.', `${a} + ${b} = ${a + b}`, `${a + b} · ${c} = ${(a + b) * c}`] };
    if (k === 2) return { tipp: `Punkt vor Strich, also erst beide Malaufgaben. Bei ${d} · ${a} hilft: ${malTrick(d, a).tipp}`, trick: [`${b} · ${c} = ${b * c}`, ...malTrick(d, a).s, ...plusTrick(b * c, d * a)], art: k, frage: `${b} · ${c} + ${d} · ${a} = ?`, loesung: b * c + d * a, weg: ['Punkt vor Strich: zuerst beide Malaufgaben.', `${b} · ${c} = ${b * c} und ${d} · ${a} = ${d * a}`, `${b * c} + ${d * a} = ${b * c + d * a}`] };
    if (k === 3) return { tipp: `Erst die Klammer: ${a + b} − ${b}. Rechne das Ergebnis dann mal ${c}.`, trick: [`In der Klammer steht ${a}.`, ...malTrick(a, c).s], art: k, frage: `(${a + b} − ${b}) · ${c} = ?`, loesung: a * c, weg: ['Die Klammer kommt zuerst.', `${a + b} − ${b} = ${a}`, `${a} · ${c} = ${a * c}`] };
    if (k === 4) return { tipp: `Punkt vor Strich, also erst teilen. Frag umgekehrt: ${b} mal was ist ${b * c}?`, trick: [`Frag umgekehrt: ${b} · ${c} = ${b * c}, also ${b * c} : ${b} = ${c}`, ...plusTrick(a, c)], art: k, frage: `${a} + ${b * c} : ${b} = ?`, loesung: a + c, weg: ['Punkt vor Strich: zuerst teilen.', `${b * c} : ${b} = ${c}`, `${a} + ${c} = ${a + c}`] };
    return { tipp: `Punkt vor Strich, also erst ${b} · ${c}. ${bc.tipp}`, trick: [...bc.s, ...minusTrick(g, b * c)], art: k, frage: `${g} − ${b} · ${c} = ?`, loesung: a, weg: [punkt, `${b} · ${c} = ${b * c}`, `Die Reihenfolge bleibt: Von ${g} ziehst du ${b * c} ab.`, `${g} − ${b * c} = ${a}`] }; } },
  einheiten: { fach: 'Mathe', name: 'Einheiten umrechnen', gen(st = 2) {
    const [g, k, f] = eins([['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['kg', 'g', 1000], ['t', 'kg', 1000], ['h', 'min', 60], ['min', 's', 60]]), n = st > 2 ? zufall(11, 35) : zufall(2, 9);
    if (st > 1 && Math.random() < .4) return { ...einheitTrick(n, f, true), art: 'zurück', frage: `Wie viele ${g} sind ${zahl(n * f)} ${k}?`, loesung: n, einheit: g, weg: [`${zahl(f)} ${k} = 1 ${g}`, `Wie oft passt ${zahl(f)} in ${zahl(n * f)}?`, `${zahl(n * f)} : ${zahl(f)} = ${n}, also ${n} ${g}`] };
    return { ...einheitTrick(n, f), art: 'hin', frage: `Wie viele ${k} sind ${n} ${g}?`, loesung: n * f, einheit: k, weg: [`1 ${g} = ${zahl(f)} ${k}`, `${n} ${g} = ${n} · ${zahl(f)} ${k}`, `${n} · ${zahl(f)} = ${zahl(n * f)}, also ${zahl(n * f)} ${k}`] }; } },
  flaeche: { fach: 'Mathe', name: frageDran('flaeche', 'Fläche') ? 'Umfang und Fläche' : 'Umfang', gen(st = 2) {
    const [u, o] = [0, [2, 9], [2, 12], [11, 25]][st], a = zufall(u + 1, o), b = zufall(u, a - 1), text = `Ein Rechteck ist ${a} m lang und ${b} m breit.`;
    return !frageDran('flaeche', 'Fläche') || Math.random() < .5
      ? { tipp: `Rechne erst ${a} + ${b}. Das ist der halbe Umfang.`, trick: [`Länge und Breite sind der halbe Umfang: ${a} + ${b} = ${a + b}`, `Verdoppeln: 2 · ${a + b} = ${2 * (a + b)}`], art: 'Umfang', frage: `${text} Wie groß ist der Umfang?`, loesung: 2 * (a + b), einheit: 'm', weg: ['Umfang = 2 · Länge + 2 · Breite', `2 · ${a} m + 2 · ${b} m`, `${2 * a} m + ${2 * b} m = ${2 * (a + b)} m`] }
      : { tipp: `Fläche = Länge · Breite. ${malTrick(a, b).tipp}`, trick: malTrick(a, b).s, art: 'Fläche', frage: `${text} Wie groß ist die Fläche?`, loesung: a * b, einheit: 'm²', weg: ['Fläche = Länge · Breite', `${a} m · ${b} m = ${a * b} m²`] }; } },
  quadrate: { fach: 'Mathe', name: 'Quadratzahlen und Teilbarkeit', gen(st = 2) {
    if (Math.random() < .5) {
      const n = zufall(...[0, [3, 10], [4, 15], [11, 20]][st]), e = n - 10;
      return { ...quadratTrick(n), art: 'Quadrat', frage: `${n}² = ?`, loesung: n * n, weg: [`${n}² heißt ${n} · ${n}.`, ...(e > 0 ? [`Zerlege: 10 · ${n} = ${10 * n} und ${e} · ${n} = ${e * n}`, `${10 * n} + ${e * n} = ${n * n}`] : [`${n} · ${n} = ${n * n}`])] };
    }
    const t = eins([0, [2, 5, 3], [3, 5, 9], [6, 9, 3]][st]), q = zufall(...[0, [3, 10], [5, 20], [15, 40]][st]), rest = zufall(1, t - 1), x = q * t + rest;
    return { ...teilerTrick(x, t, (q + 1) * t), art: 'Teiler', frage: `Welche Zahl kommt als nächste nach ${x} und ist durch ${t} teilbar?`, loesung: (q + 1) * t, weg: [`${x} : ${t} = ${q} Rest ${rest}`, `Bis zur nächsten Zahl fehlen ${t} − ${rest} = ${t - rest}.`, `${x} + ${t - rest} = ${(q + 1) * t}`, `Probe: ${(q + 1) * t} : ${t} = ${q + 1}`] }; } },
  wirbeltiere: { fach: 'Natur', name: 'Wirbeltiere',
    schwer: [4, 5, 7, 8], ansatz: 'Prüf der Reihe nach: Federn (Vogel), Milch für die Jungen (Säugetier), Kiemen und Flossen (Fisch), trockene Schuppenhaut (Reptil), feuchte Haut und Larven im Wasser (Amphibium).', fragen: [
    ['Zu welcher Gruppe gehört der Delfin?', WT('Säugetiere'), 'Delfine atmen mit Lungen und säugen ihre Jungen.'],
    ['Zu welcher Gruppe gehört der Hai?', WT('Fische'), 'Haie atmen mit Kiemen. Ihr Skelett besteht aus Knorpel.'],
    ['Zu welcher Gruppe gehört die Meeresschildkröte?', WT('Reptilien'), 'Sie atmet mit Lungen und legt ihre Eier an Land in den Sand.'],
    ['Zu welcher Gruppe gehört der Pinguin?', WT('Vögel'), 'Pinguine haben Federn und legen Eier, auch wenn sie nicht fliegen.'],
    ['Zu welcher Gruppe gehört der Molch?', WT('Amphibien'), 'Die Larven leben im Wasser und atmen mit Kiemen, die erwachsenen Tiere haben Lungen.'],
    ['Zu welcher Gruppe gehört die Fledermaus?', WT('Säugetiere'), 'Sie hat Fell und säugt ihre Jungen. Fliegen kann sie trotzdem.'],
    ['Was haben alle Wirbeltiere gemeinsam?', ['eine Wirbelsäule', 'vier Beine', 'ein Fell', 'Lungen von Geburt an'], 'Alle fünf Gruppen haben ein Innenskelett mit Wirbelsäule.'],
    ['Welches Tier ist kein Wirbeltier?', ['Krake', 'Seepferdchen', 'Wal', 'Frosch'], 'Kraken haben keine Knochen. Sie sind Weichtiere.'],
['Zu welcher Gruppe gehört das Seepferdchen?', WT('Fische'), 'Es atmet mit Kiemen und hat Flossen, auch wenn es anders aussieht.'],
    ['Zu welcher Gruppe gehört die Robbe?', WT('Säugetiere'), 'Robben haben Fell, atmen mit Lungen und säugen ihre Jungen.'],
    ['Zu welcher Gruppe gehört die Möwe?', WT('Vögel'), 'Sie hat Federn und einen Schnabel und legt Eier.'],
    ['Zu welcher Gruppe gehört das Krokodil?', WT('Reptilien'), 'Es hat eine trockene Haut mit Hornschuppen und atmet mit Lungen.'],
    ['Zu welcher Gruppe gehört der Frosch?', WT('Amphibien'), 'Er beginnt als Kaulquappe im Wasser und hat eine feuchte Haut.'],
    ['Welche Gruppe hat Federn?', WT('Vögel'), 'Nur Vögel haben Federn.'],
    ['Welche Gruppe säugt ihre Jungen mit Milch?', WT('Säugetiere'), 'Daher kommt der Name Säugetiere.'] ] },
  fische: { fach: 'Natur', name: 'Leben im Wasser',
    schwer: [1, 4, 7], ansatz: 'Überleg, wozu das Tier den Körperteil im Wasser braucht: zum Atmen, Schweben, Schwimmen, Fühlen oder zum Schutz.', fragen: [
    ['Womit atmen Fische?', ['mit Kiemen', 'mit Lungen', 'mit Flossen', 'mit Schuppen'], 'Kiemen nehmen den Sauerstoff aus dem Wasser auf.'],
    ['Wozu dient vielen Fischen die Schwimmblase?', ['zum Schweben', 'zum Atmen', 'zum Verdauen', 'zum Hören'], 'Mit dem Gas darin sinken sie nicht ab und steigen nicht auf.'],
    ['Welche Flosse treibt die meisten Fische an?', ['Schwanzflosse', 'Rückenflosse', 'Brustflosse'], 'Die Schwanzflosse gibt Schub, die anderen steuern und halten das Gleichgewicht.'],
    ['Warum müssen Wale auftauchen?', ['Sie atmen mit Lungen', 'Sie frieren', 'Sie schlafen an Land', 'Sie trinken Regen'], 'Wale sind Säugetiere und holen an der Oberfläche Luft.'],
    ['Wie heißt die Verwandlung von der Kaulquappe zum Frosch?', ['Metamorphose', 'Mauser', 'Winterschlaf', 'Bestäubung'], 'Aus der Larve mit Kiemen wird ein Tier mit Lungen und Beinen.'],
    ['Welche Körperform hilft beim schnellen Schwimmen?', ['Stromlinienform', 'Kugelform', 'Würfelform'], 'An einem spindelförmigen Körper gleitet das Wasser leicht vorbei.'],
['Wozu haben Fische Schuppen?', ['Sie schützen den Körper', 'zum Atmen', 'zum Hören', 'zum Fressen'], 'Schuppen liegen wie Dachziegel übereinander und schützen die Haut.'],
    ['Womit spüren Fische Strömungen?', ['mit dem Seitenlinienorgan', 'mit den Kiemen', 'mit der Schwimmblase', 'mit den Zähnen'], 'Das Seitenlinienorgan läuft an beiden Körperseiten entlang.'],
    ['Wie vermehren sich die meisten Fische?', ['Sie legen Eier (Laich)', 'Sie säugen ihre Jungen', 'Sie brüten auf Bäumen'], 'Die Eier der Fische heißen Laich.'],
    ['Wozu dient die dicke Fettschicht der Wale?', ['Sie hält warm', 'zum Atmen', 'zum Hören', 'zum Steuern'], 'Wale sind gleichwarm. Das Fett schützt sie im kalten Wasser.'],
    ['Wo entwickeln sich die Larven von Fröschen?', ['im Wasser', 'in der Erde', 'auf Bäumen'], 'Kaulquappen atmen zuerst mit Kiemen.'] ] },
  wasser: { fach: 'Natur', name: 'Wasser',
    schwer: [3, 4, 5, 7], ansatz: 'Denk an die drei Zustände fest, flüssig und gasförmig. Beim Erwärmen geht es in diese Richtung, beim Abkühlen zurück.', fragen: [
    ['Bei welcher Temperatur kocht Wasser?', ['100 °C', '0 °C', '50 °C', '200 °C'], 'Bei etwa 100 °C wird flüssiges Wasser zu Wasserdampf.'],
    ['Wie nennt man das? Wasser wird zu Dampf.', ['verdampfen', 'erstarren', 'schmelzen', 'kondensieren'], 'Flüssig zu gasförmig heißt verdampfen. Der umgekehrte Weg heißt kondensieren.'],
    ['Wie nennt man das? Eis wird zu Wasser.', ['schmelzen', 'erstarren', 'verdampfen', 'kondensieren'], 'Eis schmilzt bei 0 °C zu Wasser.'],
    ['Was passiert mit Wasser beim Gefrieren?', ['Es dehnt sich aus', 'Es schrumpft', 'Es wird schwerer', 'Es löst sich auf'], 'Eis braucht mehr Platz als Wasser. Darum platzen volle Flaschen im Gefrierfach.'],
    ['Warum schwimmt Eis auf Wasser?', ['Es hat eine kleinere Dichte', 'Es ist kälter', 'Es ist glatt', 'Es ist härter'], 'Ein Liter Eis wiegt weniger als ein Liter Wasser.'],
    ['Ein Körper schwebt im Wasser. Was gilt?', ['gleiche Dichte wie Wasser', 'größere Dichte als Wasser', 'kleinere Dichte als Wasser'], 'Größere Dichte: sinken. Kleinere Dichte: aufsteigen. Gleiche Dichte: schweben.'],
['Wie nennt man das? Wasser wird zu Eis.', ['erstarren', 'schmelzen', 'verdampfen', 'kondensieren'], 'Wasser erstarrt bei 0 °C zu Eis.'],
    ['Wie nennt man das? Dampf wird wieder zu Wasser.', ['kondensieren', 'erstarren', 'schmelzen', 'verdampfen'], 'Das siehst du an der beschlagenen Fensterscheibe.'],
    ['Bei welcher Temperatur gefriert Süßwasser?', ['0 °C', '10 °C', '−50 °C', '100 °C'], 'Bei 0 °C wird Wasser zu Eis. Salzwasser braucht es etwas kälter.'],
    ['Was sinkt im Wasser?', ['ein Stein', 'ein Korken', 'ein Eiswürfel', 'ein Holzstück'], 'Ein Stein ist schwerer als genauso viel Wasser. Darum geht er unter.'],
    ['Was löst sich gut in Wasser?', ['Zucker', 'Sand', 'Öl', 'Eisen'], 'Zucker verteilt sich so fein, dass du ihn nicht mehr siehst.'] ] },
  trennen: { fach: 'Natur', name: 'Stoffe trennen',
    schwer: [2, 4, 7], ansatz: 'Überleg, worin sich die Stoffe unterscheiden: Größe (sieben, filtrieren), Siedetemperatur (eindampfen), Dichte (absetzen lassen) oder Magnetismus.', fragen: [
    ['Wie gewinnst du Salz aus Salzwasser?', ['eindampfen', 'filtrieren', 'sieben', 'mit einem Magneten'], 'Das Wasser verdampft und das Salz bleibt zurück.'],
    ['Wie trennst du Sand von Wasser am besten?', ['filtrieren', 'eindampfen und auffangen', 'mit einem Magneten', 'umrühren'], 'Der Filter hält die Sandkörner zurück, das Wasser läuft durch.'],
    ['Warum hält ein Filter gelöstes Salz nicht zurück?', ['Die Teilchen sind zu klein', 'Salz ist zu schwer', 'Salz ist weiß', 'Der Filter löst sich auf'], 'Gelöstes Salz passt mit dem Wasser durch die Poren.'],
    ['Womit trennst du Eisennägel von Holzspänen?', ['mit einem Magneten', 'mit einem Kaffeefilter', 'durch Eindampfen'], 'Eisen wird von Magneten angezogen, Holz nicht.'],
    ['Sand setzt sich ab und du gießt das Wasser vorsichtig ab. Wie heißt das?', ['dekantieren', 'filtrieren', 'eindampfen', 'schmelzen'], 'Abgießen über dem Bodensatz heißt dekantieren.'],
['Wie trennst du Kies von feinem Sand?', ['sieben', 'eindampfen', 'mit einem Magneten', 'lösen'], 'Der Sand fällt durch das Sieb, der Kies bleibt liegen.'],
    ['Warum schwimmt Öl auf Wasser?', ['Es hat eine kleinere Dichte', 'Es ist klebrig', 'Es ist gelb', 'Es ist wärmer'], 'Ein Liter Öl wiegt weniger als ein Liter Wasser.'],
    ['Wie heißt das, was beim Filtrieren im Filter bleibt?', ['Rückstand', 'Filtrat', 'Dampf'], 'Im Filter bleibt der Rückstand. Das Filtrat läuft durch.'],
    ['Was ist Salzwasser?', ['eine Lösung', 'ein Reinstoff', 'ein Metall'], 'Das Salz ist im Wasser gelöst. Du siehst keine einzelnen Körner mehr.'],
    ['Wohin gehören leere Marmeladengläser?', ['in den Glascontainer', 'in den Biomüll', 'in die Papiertonne'], 'Getrenntes Altglas wird eingeschmolzen und wiederverwendet.'] ] },
  zeit: { fach: 'Geschichte', name: 'Früher und heute',
    schwer: [4, 5, 8, 11], ansatz: 'Überleg, was du schon über früher weißt, zum Beispiel aus dem Museum. Oft hilft auch das Wort selbst: In „Jahrhundert“ steckt „hundert“.', fragen: [
    ['Was bedeutet „v. Chr.“?', ['vor Christi Geburt', 'viele Jahre her', 'von Christen'], 'Unsere Zeitrechnung teilt die Jahre in „vor Christus“ und „nach Christus“.'],
    ['Wie viele Jahre hat ein Jahrhundert?', ['100', '10', '1.000', '50'], 'Im Wort steckt „hundert“. Ein Jahrtausend hat 1.000 Jahre.'],
    ['Wie nennt man alles, woraus wir etwas über die Vergangenheit erfahren?', ['Quellen', 'Märchen', 'Epochen', 'Legenden'], 'Zum Beispiel Urkunden, Bilder, Werkzeuge, Gebäude und Erzählungen von Zeitzeugen.'],
    ['Welche Quelle ist eine schriftliche Quelle?', ['ein Brief', 'eine Vase', 'ein Knochen', 'eine Burgruine'], 'Ein Brief besteht aus Text. Vase und Ruine sind Gegenstände oder Bauwerke.'],
    ['Was ist länger her?', ['500 v. Chr.', '100 v. Chr.', '100 n. Chr.', '500 n. Chr.'], 'Vor Christus zählt man rückwärts. 500 v. Chr. liegt also vor 100 v. Chr.'],
    ['Zu welchem Jahrhundert gehört das Jahr 1450?', ['zum 15. Jahrhundert', 'zum 14. Jahrhundert', 'zum 16. Jahrhundert'], 'Das 1. Jahrhundert umfasst die Jahre 1 bis 100. Deshalb gehört 1450 schon zum 15.'],
    ['Wer gräbt Überreste früherer Zeiten aus und untersucht sie?', ['Archäologen', 'Astronomen', 'Architekten', 'Apotheker'], 'Archäologinnen und Archäologen finden zum Beispiel Scherben, Knochen und Mauern.'],
    ['Wovon lebten die Menschen in der Altsteinzeit?', ['vom Jagen und Sammeln', 'von Ackerbau und Viehzucht', 'vom Handel mit Münzen'], 'Sie zogen den Tieren nach. Felder und Vieh kamen erst in der Jungsteinzeit.'],
    ['Was war in der Jungsteinzeit neu?', ['Menschen wurden sesshaft und bauten Getreide an', 'Menschen entdeckten das Feuer', 'Menschen bauten Eisenbahnen'], 'Aus Jägern und Sammlern wurden Bauern. Feuer nutzten die Menschen schon lange vorher.'],
    ['Woraus waren viele Werkzeuge in der Steinzeit?', ['aus Feuerstein', 'aus Eisen', 'aus Plastik', 'aus Stahl'], 'Feuerstein lässt sich zu scharfen Klingen schlagen. Eisen nutzte man erst viel später.'],
    ['Welche Quelle besteht nicht aus Text?', ['ein Tonkrug', 'ein Tagebuch', 'ein Brief', 'ein Vertrag'], 'Auch ein Tonkrug erzählt etwas: Form, Bilder und Reste verraten, wie die Menschen lebten.'],
    ['Welche Reihenfolge stimmt?', ['Steinzeit, Antike, Mittelalter', 'Antike, Steinzeit, Mittelalter', 'Mittelalter, Antike, Steinzeit'], 'Zuerst kam die Steinzeit, dann die Antike mit Griechen und Römern, danach das Mittelalter.'],
    ['Wer wohnte im Mittelalter auf einer Burg?', ['Ritter', 'Piraten', 'Steinzeitmenschen', 'Cowboys'], 'Auf einer Burg lebte ein Ritter oder Adliger mit seiner Familie, dazu Mägde und Knechte.'],
    ['Wie viele Jahre hat ein Jahrtausend?', ['1.000', '100', '10', '10.000'], 'Im Wort steckt „tausend“. Ein Jahrhundert hat 100 Jahre.'],
    ['Womit reisten viele Menschen, bevor es Züge und Autos gab?', ['mit der Kutsche', 'mit dem Motorrad', 'mit dem Flugzeug', 'mit der U-Bahn'], 'Pferde zogen die Kutschen. Die meisten Leute gingen aber zu Fuß.'],
    ['Wozu hatten viele Burgen einen Graben?', ['zum Schutz vor Angreifern', 'zum Baden', 'um Fische zu züchten', 'damit es schöner aussieht'], 'Angreifer kamen so schlechter an die Mauer heran. Hinein ging es nur über die Brücke.'],
    ['Wo kannst du dir echte Dinge aus früheren Zeiten ansehen?', ['im Museum', 'im Supermarkt', 'im Schwimmbad', 'an der Tankstelle'], 'Museen sammeln alte Dinge und erklären, wozu man sie benutzt hat.'],
    ['Welche Erfindung ist die neueste?', ['das Smartphone', 'das Rad', 'die Dampflok', 'das Buch'], 'Smartphones gibt es erst seit etwa 30 Jahren. Das Rad ist schon mehrere Tausend Jahre alt.'],
    ['Was malten Menschen in der Steinzeit oft an Höhlenwände?', ['Tiere', 'Autos', 'Burgen', 'Landkarten'], 'Man sieht dort zum Beispiel Pferde und Stiere, also Tiere, die sie kannten.'] ] },
  aegypten: { fach: 'Geschichte', name: 'Altes Ägypten',
    schwer: [3, 7, 9, 10], ansatz: 'Denk an den Nil, denn von ihm hing alles ab: Wasser, Felder und Vorräte. An der Spitze stand der Pharao, und die Menschen glaubten an ein Leben nach dem Tod.', fragen: [
    ['Wie hieß der Herrscher im alten Ägypten?', ['Pharao', 'Kaiser', 'Konsul', 'Sultan'], 'Der Pharao herrschte über das ganze Land und galt als göttlich.'],
    ['An welchem Fluss lag das alte Ägypten?', ['am Nil', 'am Tiber', 'am Rhein', 'an der Donau'], 'Der Nil brachte Wasser in ein Land, das sonst fast nur Wüste ist.'],
    ['Wofür wurden die Pyramiden gebaut?', ['als Gräber für Pharaonen', 'als Wohnhäuser', 'als Getreidespeicher', 'als Leuchttürme'], 'Der Pharao sollte dort nach seinem Tod weiterleben.'],
    ['Warum war die Nilschwemme wichtig?', ['Sie brachte fruchtbaren Schlamm auf die Felder', 'Sie vertrieb die Krokodile', 'Sie füllte die Pyramiden'], 'Nach der Überschwemmung blieb dunkler Schlamm zurück. Darauf wuchs das Getreide gut.'],
    ['Wie heißen die Schriftzeichen der alten Ägypter?', ['Hieroglyphen', 'Runen', 'Buchstaben', 'Noten'], 'Hieroglyphen sind Bildzeichen. Sie stehen für Laute oder ganze Wörter.'],
    ['Worauf schrieben die Ägypter?', ['auf Papyrus', 'auf Pappe', 'auf Leinwand', 'auf Schiefertafeln'], 'Papyrus stellte man aus einer Pflanze her, die am Nil wuchs. Unser Wort Papier kommt daher.'],
    ['Was ist eine Mumie?', ['ein haltbar gemachter Leichnam', 'eine Götterstatue', 'ein Tempeldiener', 'ein Grabräuber'], 'Der Körper sollte für das Leben nach dem Tod erhalten bleiben.'],
    ['Wie nennt man den Glauben an viele Götter?', ['Polytheismus', 'Monotheismus', 'Pharaonismus'], '„Poly“ heißt viel, „mono“ heißt eins. Die Ägypter verehrten viele Götter.'],
    ['Wer konnte im alten Ägypten lesen und schreiben?', ['vor allem die Schreiber', 'alle Kinder', 'nur die Bauern', 'niemand'], 'Schreiber lernten jahrelang und waren angesehen. Sie verwalteten zum Beispiel die Vorräte.'],
    ['Was gehört zu den Merkmalen einer Hochkultur?', ['Schrift und Verwaltung', 'nur Jagen und Sammeln', 'keine festen Häuser'], 'Dazu gehören auch Arbeitsteilung, große Bauten und ein Herrscher.'],
    ['Warum legten die Ägypter Vorräte an?', ['für Jahre mit schlechter Ernte', 'als Futter für Krokodile', 'um Pyramiden zu bauen'], 'Kam zu wenig oder zu viel Wasser, fiel die Ernte schlecht aus. Dann halfen die Speicher.'],
    ['Wo steht die berühmte Cheops-Pyramide?', ['in Gizeh', 'in Rom', 'in Athen', 'in Babylon'], 'Gizeh liegt bei Kairo. Die Cheops-Pyramide ist die größte in Ägypten.'] ] },
  griechen: { fach: 'Geschichte', name: 'Griechen',
    schwer: [2, 5, 8, 10], ansatz: 'Denk an viele kleine Stadtstaaten statt an ein großes Reich. Verbunden waren sie durch Sprache, Götter und Spiele. In Athen entstand die Volksherrschaft.', fragen: [
    ['Wie nannten die Griechen einen Stadtstaat?', ['Polis', 'Provinz', 'Kastell', 'Pfalz'], 'Athen und Sparta waren solche Stadtstaaten. Die Mehrzahl heißt Poleis.'],
    ['Wer war der oberste Gott der Griechen?', ['Zeus', 'Mars', 'Poseidon', 'Apollon'], 'Zeus herrschte über Himmel und Blitz. Poseidon war der Gott des Meeres.'],
    ['Was bedeutet das Wort „Demokratie“?', ['Herrschaft des Volkes', 'Herrschaft der Götter', 'Herrschaft eines Königs'], '„Demos“ heißt Volk und „kratein“ heißt herrschen.'],
    ['Zu wessen Ehren fanden die Olympischen Spiele statt?', ['zu Ehren von Zeus', 'zu Ehren von Cäsar', 'zu Ehren des Pharaos'], 'Sie waren ein Fest für den Gott Zeus in Olympia.'],
    ['Wer war der griechische Gott des Meeres?', ['Poseidon', 'Zeus', 'Hermes', 'Ares'], 'Poseidon trägt einen Dreizack. Bei den Römern heißt er Neptun.'],
    ['Wer durfte in Athen in der Volksversammlung abstimmen?', ['nur freie Männer mit Bürgerrecht', 'alle Menschen in der Stadt', 'nur die Frauen', 'nur Sklaven'], 'Frauen, Sklaven und Fremde waren ausgeschlossen. Das ist heute anders.'],
    ['Wofür war Sparta besonders bekannt?', ['für seine Krieger', 'für seine Pyramiden', 'für seine Aquädukte'], 'Jungen wurden dort schon früh hart für den Kampf erzogen.'],
    ['Auf welchem Berg wohnten nach dem Glauben der Griechen die Götter?', ['auf dem Olymp', 'auf dem Vesuv', 'auf der Zugspitze'], 'Der Olymp ist der höchste Berg Griechenlands.'],
    ['Warum gründeten die Griechen Kolonien am Mittelmeer?', ['weil Land und Nahrung knapp wurden', 'weil sie Ägypten verlassen mussten', 'weil Rom es befahl'], 'Es gab wenig gutes Ackerland. Auch der Handel lockte sie in die Ferne.'],
    ['Wie oft fanden die Olympischen Spiele der Antike statt?', ['alle vier Jahre', 'jedes Jahr', 'alle zehn Jahre'], 'Der Abstand von vier Jahren gilt für die Sommerspiele bis heute.'],
    ['Wie heißt der Tempel der Athene auf der Akropolis?', ['Parthenon', 'Kolosseum', 'Pantheon', 'Zirkus'], 'Der Parthenon steht in Athen. Das Pantheon steht in Rom.'],
    ['Woher hat Athen seinen Namen?', ['von der Göttin Athene', 'von einem Pharao', 'von einem Fluss'], 'Athene war die Schutzgöttin der Stadt.'] ] },
  roemer: { fach: 'Geschichte', name: 'Römer',
    schwer: [3, 6, 9, 11], ansatz: 'Denk an ein riesiges Reich rund um das Mittelmeer. Straßen, Soldaten und Städte hielten es zusammen. Viele Wörter aus dem Lateinischen helfen dir weiter.', fragen: [
    ['Welche Sprache sprachen die Römer?', ['Latein', 'Italienisch', 'Griechisch', 'Germanisch'], 'Aus dem Lateinischen entstanden später Italienisch, Spanisch und Französisch.'],
    ['Wer hat der Sage nach Rom gegründet?', ['Romulus', 'Cäsar', 'Odysseus', 'Cheops'], 'In der Sage wurden Romulus und sein Bruder Remus von einer Wölfin gesäugt.'],
    ['Was war der Limes?', ['eine befestigte Grenze', 'ein römisches Bad', 'ein Kampfwagen', 'eine Frucht'], 'Er sicherte die Grenze des Römischen Reiches und verlief auch durch das heutige Baden-Württemberg.'],
    ['Wozu diente ein Aquädukt?', ['als Wasserleitung', 'als Stadtmauer', 'als Theater', 'als Tempel'], '„Aqua“ heißt Wasser. Die Leitungen brachten frisches Wasser in die Städte.'],
    ['Wo kämpften Gladiatoren?', ['im Amphitheater', 'im Tempel', 'in den Thermen', 'im Senat'], 'Das berühmteste Amphitheater ist das Kolosseum in Rom.'],
    ['Was waren Thermen?', ['öffentliche Bäder', 'Vorratsräume', 'Marktplätze', 'Kasernen'], 'Dort konnten die Menschen baden, Sport treiben und sich treffen.'],
    ['Wann wurde Rom der Sage nach gegründet?', ['753 v. Chr.', '753 n. Chr.', '476 n. Chr.', '44 v. Chr.'], 'Das ist nur eine Sage. Menschen siedelten dort schon früher.'],
    ['Wer war Augustus?', ['der erste römische Kaiser', 'der letzte Pharao', 'ein griechischer Gott'], 'Er hieß eigentlich Octavian. Den Namen Augustus bekam er 27 v. Chr.'],
    ['Wie nannten die Römer ein Militärlager?', ['Kastell', 'Polis', 'Forum', 'Villa'], 'Am Limes lagen viele Kastelle, zum Beispiel in Aalen.'],
    ['Was geschah im Jahr 476 n. Chr.?', ['Der letzte weströmische Kaiser wurde abgesetzt', 'Rom wurde gegründet', 'Cäsar wurde ermordet'], 'Damit endete das Weströmische Reich. Das Oströmische Reich bestand weiter.'],
    ['Wie nannten die Römer ihren Marktplatz mit wichtigen Gebäuden?', ['Forum', 'Limes', 'Arena', 'Aquädukt'], 'Das Forum war der Mittelpunkt einer römischen Stadt.'],
    ['Welche römische Zahl ist XIV?', ['14', '16', '9', '104'], 'X ist 10 und IV ist 4, denn die 1 steht vor der 5 und wird abgezogen.'] ] },
  mittelalter: { fach: 'Geschichte', name: 'Weg ins Mittelalter',
    schwer: [2, 5, 7, 9], ansatz: 'Denk an die Zeit nach dem Weströmischen Reich: Neue Reiche entstehen, etwa das der Franken. Das Christentum breitet sich aus, und der Islam entsteht.', fragen: [
    ['Wer wurde im Jahr 800 in Rom zum Kaiser gekrönt?', ['Karl der Große', 'Augustus', 'Cäsar', 'Konstantin'], 'Der Papst krönte ihn. Karl war König der Franken.'],
    ['Wie nennt man den Glauben an nur einen Gott?', ['Monotheismus', 'Polytheismus', 'Atheismus'], '„Mono“ heißt eins. Judentum, Christentum und Islam glauben an einen Gott.'],
    ['Welcher Kaiser erlaubte den Christen, ihren Glauben frei zu leben?', ['Konstantin', 'Nero', 'Augustus', 'Karl der Große'], 'Vorher waren Christen im Römischen Reich immer wieder verfolgt worden.'],
    ['Wer verkündete im 7. Jahrhundert den Islam?', ['Mohammed', 'Moses', 'Konstantin', 'Petrus'], 'Muslime verehren Mohammed als Propheten. Er lebte in Mekka und Medina.'],
    ['Wie heißt die heilige Schrift des Islam?', ['Koran', 'Bibel', 'Thora'], 'Der Koran ist die heilige Schrift der Muslime, die Thora gehört zum Judentum.'],
    ['Warum reisten die Könige im frühen Mittelalter durch ihr Reich?', ['um überall selbst zu herrschen und Recht zu sprechen', 'um Urlaub zu machen', 'um neue Kontinente zu suchen'], 'Es gab keine feste Hauptstadt. Man nennt das Reisekönigtum.'],
    ['Wer lebte und arbeitete in einem Kloster?', ['Mönche oder Nonnen', 'Gladiatoren', 'Pharaonen', 'Ritter mit ihren Pferden'], 'Sie beteten, arbeiteten auf Feldern und schrieben Bücher ab.'],
    ['Wie nannte man einen Ort, an dem der reisende König wohnte?', ['Pfalz', 'Polis', 'Kastell', 'Therme'], 'In einer Pfalz konnte der König mit seinem Gefolge übernachten und Gericht halten.'],
    ['Welches Volk gründete nach den Römern ein großes Reich in Westeuropa?', ['die Franken', 'die Ägypter', 'die Griechen'], 'Der Name Frankreich erinnert noch heute an die Franken.'],
    ['Aus welcher Sprache kommt das Wort „Algebra“?', ['aus dem Arabischen', 'aus dem Lateinischen', 'aus dem Englischen'], 'Arabische Gelehrte waren in Mathematik und Medizin führend. Auch „Ziffer“ kommt von dort.'],
    ['Wie nennt man das Verbreiten des christlichen Glaubens?', ['Missionierung', 'Kolonisierung', 'Mumifizierung'], 'Mönche zogen durch das Land und warben für das Christentum.'] ] },
  karte: { fach: 'Geographie', name: 'Karte und Himmelsrichtungen',
    schwer: [4, 6, 9, 11], ansatz: 'Auf den meisten Karten ist Norden oben. Dann ist rechts Osten, unten Süden und links Westen. Was Farben und Zeichen bedeuten, steht in der Legende.', fragen: [
    ['Welche Himmelsrichtung ist auf den meisten Karten oben?', ['Norden', 'Süden', 'Osten', 'Westen'], 'Karten sind meist „eingenordet“. Süden ist dann unten.'],
    ['Wo geht die Sonne auf?', ['im Osten', 'im Westen', 'im Norden'], 'Mittags steht sie bei uns im Süden, abends geht sie im Westen unter.'],
    ['Was erklärt die Legende einer Karte?', ['die Farben und Zeichen', 'die Geschichte des Landes', 'das Wetter von morgen'], 'Dort steht zum Beispiel, dass eine blaue Linie ein Fluss ist.'],
    ['Welche Himmelsrichtung liegt gegenüber von Osten?', ['Westen', 'Norden', 'Süden'], 'Osten ist rechts, Westen ist links auf der Karte.'],
    ['Maßstab 1 : 100.000: Wie lang ist 1 cm auf der Karte in Wirklichkeit?', ['1 km', '100 m', '10 km', '100 km'], '1 cm sind in Wirklichkeit 100.000 cm. Das sind 1.000 m, also 1 km.'],
    ['Welches Gerät zeigt immer nach Norden?', ['der Kompass', 'das Thermometer', 'das Barometer', 'die Waage'], 'Die Nadel ist magnetisch und richtet sich am Magnetfeld der Erde aus.'],
    ['Wie entstehen Tag und Nacht?', ['Die Erde dreht sich um sich selbst', 'Die Sonne kreist um die Erde', 'Der Mond verdeckt die Sonne'], 'Eine Drehung dauert etwa 24 Stunden. Auf der Seite zur Sonne ist Tag.'],
    ['Welche Himmelsrichtung liegt zwischen Norden und Osten?', ['Nordosten', 'Nordwesten', 'Südosten'], 'Man nennt zuerst Nord oder Süd und dann Ost oder West.'],
    ['Wie nennt man ein verkleinertes Modell der Erdkugel?', ['Globus', 'Atlas', 'Kompass', 'Lupe'], 'Ein Atlas ist dagegen ein Buch mit vielen Karten.'],
    ['Was zeigen Höhenlinien auf einer Karte?', ['Punkte mit gleicher Höhe', 'Straßen im Gebirge', 'die Grenzen der Länder'], 'Liegen die Linien eng zusammen, ist der Hang steil.'],
    ['Du schaust nach Norden. Was liegt rechts von dir?', ['Osten', 'Westen', 'Süden'], 'Es ist wie auf der Karte: Norden vorne, Osten rechts, Westen links.'],
    ['Du schaust nach Süden. Was liegt rechts von dir?', ['Westen', 'Osten', 'Norden'], 'Du hast dich umgedreht. Deshalb ist jetzt Westen rechts und Osten links.'] ] },
  kontinente: { fach: 'Geographie', name: 'Kontinente und Ozeane',
    schwer: [4, 7, 9, 11], ansatz: 'Stell dir die Weltkarte vor: Amerika links, Europa und Afrika in der Mitte, Asien und Australien rechts, die Antarktis ganz unten.', fragen: [
    ['Welcher Kontinent ist der größte?', ['Asien', 'Afrika', 'Europa', 'Nordamerika'], 'In Asien leben auch die meisten Menschen.'],
    ['Welcher Ozean ist der größte?', ['der Pazifik', 'der Atlantik', 'der Indische Ozean'], 'Der Pazifik liegt zwischen Amerika und Asien mit Australien.'],
    ['Auf welchem Kontinent liegt Deutschland?', ['Europa', 'Asien', 'Afrika', 'Nordamerika'], 'Deutschland liegt in der Mitte Europas.'],
    ['Welcher Ozean liegt zwischen Europa und Amerika?', ['der Atlantik', 'der Pazifik', 'der Indische Ozean'], 'Wer von Hamburg nach New York fährt, überquert den Atlantik.'],
    ['Wie heißt die Linie, die die Erde in Nordhalbkugel und Südhalbkugel teilt?', ['Äquator', 'Nullmeridian', 'Horizont', 'Polarkreis'], 'Der Äquator ist überall gleich weit von Nordpol und Südpol entfernt.'],
    ['Auf welchem Kontinent liegt der Südpol?', ['Antarktis', 'Australien', 'Südamerika', 'Asien'], 'Die Antarktis ist fast ganz von Eis bedeckt. Am Nordpol gibt es kein Land, nur Eis auf dem Meer.'],
    ['Auf welchem Kontinent liegt Ägypten?', ['Afrika', 'Europa', 'Australien', 'Südamerika'], 'Ägypten liegt im Nordosten Afrikas. Nur die Halbinsel Sinai gehört zu Asien.'],
    ['Welcher Kontinent liegt ganz auf der Südhalbkugel?', ['Australien', 'Afrika', 'Asien', 'Europa'], 'Durch Afrika verläuft der Äquator. Europa liegt ganz auf der Nordhalbkugel, Asien fast ganz.'],
    ['Wie heißt die Hauptstadt von Frankreich?', ['Paris', 'Lyon', 'Rom', 'Madrid'], 'Rom ist die Hauptstadt von Italien, Madrid die von Spanien.'],
    ['Wie heißt die Hauptstadt der Schweiz?', ['Bern', 'Zürich', 'Genf', 'Basel'], 'Zürich ist zwar größer, die Regierung sitzt aber in Bern. Genau genommen heißt Bern „Bundesstadt“.'],
    ['Wie heißt die Hauptstadt von Österreich?', ['Wien', 'Salzburg', 'Innsbruck', 'Graz'], 'Wien liegt an der Donau.'],
    ['Wie heißen die Linien auf dem Globus vom Nordpol zum Südpol?', ['Längenkreise', 'Breitenkreise', 'Höhenlinien'], 'Breitenkreise verlaufen dagegen parallel zum Äquator.'] ] },
  deutschland: { fach: 'Geographie', name: 'Deutschland',
    schwer: [4, 6, 8, 11], ansatz: 'Stell dir die Deutschlandkarte vor: im Norden die Meere, im Süden die Alpen, Baden-Württemberg im Südwesten. Such dann die Stadt oder den Fluss.', fragen: [
    ['Wie viele Bundesländer hat Deutschland?', ['16', '12', '9', '20'], 'Drei davon sind Stadtstaaten: Berlin, Hamburg und Bremen.'],
    ['Wie heißt die Hauptstadt von Baden-Württemberg?', ['Stuttgart', 'Karlsruhe', 'Mannheim', 'Freiburg'], 'In Stuttgart sitzt die Landesregierung.'],
    ['Wie heißt die Hauptstadt von Bayern?', ['München', 'Nürnberg', 'Augsburg', 'Regensburg'], 'München ist auch die größte Stadt in Bayern.'],
    ['Welcher Berg ist der höchste in Deutschland?', ['die Zugspitze', 'der Feldberg', 'der Brocken', 'der Watzmann'], 'Sie ist 2.962 Meter hoch und liegt in den bayerischen Alpen.'],
    ['Welcher Berg ist der höchste in Baden-Württemberg?', ['der Feldberg', 'die Zugspitze', 'der Belchen', 'der Königstuhl'], 'Er liegt im Schwarzwald und ist 1.493 Meter hoch.'],
    ['An welchen zwei Meeren liegt Deutschland?', ['an Nordsee und Ostsee', 'an Mittelmeer und Nordsee', 'an Ostsee und Atlantik'], 'Beide liegen im Norden des Landes.'],
    ['An wie viele Nachbarstaaten grenzt Deutschland?', ['an 9', 'an 5', 'an 7', 'an 16'], 'Es sind Dänemark, Polen, Tschechien, Österreich, die Schweiz, Frankreich, Luxemburg, Belgien und die Niederlande.'],
    ['Welcher Fluss fließt durch Stuttgart und Heidelberg?', ['der Neckar', 'die Elbe', 'die Donau', 'die Weser'], 'Der Neckar mündet in Mannheim in den Rhein.'],
    ['In welches Meer fließt die Donau?', ['ins Schwarze Meer', 'in die Nordsee', 'in die Ostsee', 'ins Mittelmeer'], 'Sie entsteht bei Donaueschingen und fließt nach Osten durch viele Länder.'],
    ['Welcher Fluss fließt durch Köln?', ['der Rhein', 'die Elbe', 'der Main', 'die Spree'], 'Der Rhein mündet in die Nordsee.'],
    ['Welcher See liegt zwischen Deutschland, Österreich und der Schweiz?', ['der Bodensee', 'der Chiemsee', 'die Müritz', 'der Titisee'], 'Man nennt ihn auch „Schwäbisches Meer“.'],
    ['Wie heißt die Hauptstadt von Hessen?', ['Wiesbaden', 'Frankfurt', 'Kassel', 'Darmstadt'], 'Frankfurt ist die größte Stadt in Hessen, aber nicht die Hauptstadt.'] ] },
  landschaften: { fach: 'Geographie', name: 'Landschaften und Naturereignisse',
    schwer: [3, 5, 7, 10], ansatz: 'Frag dich, was die Landschaft geformt hat: Wasser, Eis, Wind oder Kräfte aus dem Inneren der Erde. Schau auch, ob es um Küste, Mittelgebirge oder Hochgebirge geht.', fragen: [
    ['Was sind die Alpen?', ['ein Hochgebirge', 'ein Mittelgebirge', 'ein Tiefland', 'eine Insel'], 'Hochgebirge haben steile Felsen und oft Gletscher.'],
    ['Was ist der Schwarzwald?', ['ein Mittelgebirge', 'ein Hochgebirge', 'ein Tiefland', 'eine Küste'], 'Mittelgebirge sind niedriger und meist rund und bewaldet.'],
    ['Was ist das Watt?', ['Meeresboden, der bei Ebbe trocken liegt', 'ein Berg an der Küste', 'ein See in den Alpen'], 'Zweimal am Tag kommt das Wasser zurück. Das Wattenmeer liegt an der Nordsee.'],
    ['Wie entstehen Tropfsteine in Höhlen?', ['Aus tropfendem Wasser lagert sich Kalk ab', 'Lava kühlt dort ab', 'Eis wird zu Stein'], 'Solche Höhlen gibt es zum Beispiel auf der Schwäbischen Alb.'],
    ['Wie nennt man Ebbe und Flut zusammen?', ['Gezeiten', 'Jahreszeiten', 'Strömung', 'Brandung'], 'Bei Ebbe sinkt das Wasser, bei Flut steigt es.'],
    ['Was ist ein Fjord?', ['ein vom Gletscher geformtes Tal voll Meerwasser', 'ein Vulkankrater', 'ein künstlicher Kanal'], 'Fjorde gibt es vor allem in Norwegen.'],
    ['Wie nennt man heißes, flüssiges Gestein, das aus einem Vulkan fließt?', ['Lava', 'Magnet', 'Moräne', 'Humus'], 'Solange es noch im Inneren der Erde ist, heißt es Magma.'],
    ['Was ist Humus?', ['fruchtbarer Boden aus zersetzten Pflanzenresten', 'ein Gestein aus der Tiefe', 'Sand am Strand'], 'Regenwürmer und andere Bodenlebewesen helfen beim Zersetzen.'],
    ['Was schützt das Land an der Nordsee vor Sturmfluten?', ['Deiche', 'Lawinenzäune', 'Tunnel', 'Staudämme im Gebirge'], 'Deiche sind lange, hohe Wälle aus Erde.'],
    ['Was rutscht bei einer Lawine den Berg hinunter?', ['Schnee', 'Lava', 'Meerwasser', 'Sand'], 'Zäune und Schutzwald am Hang können Lawinen bremsen.'],
    ['Wie entsteht ein Tal durch einen Fluss?', ['Das Wasser trägt Gestein ab', 'Der Fluss drückt die Berge hoch', 'Der Wind bläst es frei'], 'Man nennt das Abtragung. Es dauert viele Tausend Jahre.'],
    ['Wodurch entstehen Erdbeben meistens?', ['Platten der Erdkruste bewegen sich ruckartig', 'Der Mond stößt an die Erde', 'Zu viel Regen fällt'], 'Die Platten verhaken sich. Löst sich die Spannung plötzlich, bebt die Erde.'] ] },
  vokabeln: { fach: 'Englisch', name: 'Englische Wörter',
    schwer: [5, 8, 11, 13], ansatz: 'Sprich das Wort leise aus und such ein ähnliches deutsches Wort. Vorsicht, manche Wörter klingen ähnlich und bedeuten etwas anderes.', fragen: [
    ['Was heißt „teacher“ auf Deutsch?', ['Lehrer oder Lehrerin', 'Schüler oder Schülerin', 'Tasche', 'Tafel'], '„To teach“ heißt unterrichten. Ein „teacher“ unterrichtet.'],
    ['Was heißt „Schwester“ auf Englisch?', ['sister', 'brother', 'mother', 'daughter'], '„Brother“ heißt Bruder, „daughter“ heißt Tochter.'],
    ['Was heißt „Wednesday“ auf Deutsch?', ['Mittwoch', 'Dienstag', 'Donnerstag', 'Samstag'], 'Dienstag heißt „Tuesday“, Donnerstag heißt „Thursday“.'],
    ['Was heißt „Frühstück“ auf Englisch?', ['breakfast', 'lunch', 'dinner', 'snack'], '„Lunch“ ist das Mittagessen, „dinner“ das Abendessen.'],
    ['Was heißt „kitchen“ auf Deutsch?', ['Küche', 'Kirche', 'Hähnchen', 'Kissen'], '„Chicken“ heißt Hähnchen und „church“ heißt Kirche.'],
    ['Was heißt „become“ auf Deutsch?', ['werden', 'bekommen', 'kommen', 'beginnen'], 'Hier musst du aufpassen: Bekommen heißt „get“.'],
    ['Was heißt „whale“ auf Deutsch?', ['Wal', 'Welle', 'Wand', 'Hai'], 'Welle heißt „wave“, Wand heißt „wall“ und Hai heißt „shark“.'],
    ['Was heißt „Fahrrad“ auf Englisch?', ['bike', 'car', 'train', 'boat'], '„Bike“ ist die Kurzform von „bicycle“.'],
    ['Was heißt „gift“ auf Deutsch?', ['Geschenk', 'Gift', 'Gabel', 'Gast'], 'Auch hier musst du aufpassen: Das deutsche Wort Gift heißt „poison“.'],
    ['Was heißt „regnerisch“ auf Englisch?', ['rainy', 'sunny', 'cloudy', 'windy'], '„Rain“ heißt Regen. Mit „-y“ wird daraus ein Adjektiv.'],
    ['Was heißt „twelve“ auf Deutsch?', ['zwölf', 'zwanzig', 'zwei', 'elf'], 'Zwanzig heißt „twenty“, elf heißt „eleven“.'],
    ['Was heißt „hungrig“ auf Englisch?', ['hungry', 'angry', 'thirsty', 'tired'], '„Angry“ heißt wütend, „thirsty“ durstig und „tired“ müde.'],
    ['Was heißt „submarine“ auf Deutsch?', ['U-Boot', 'Untertasse', 'Seestern', 'Anker'], '„Sub“ bedeutet unter und „marine“ gehört zum Meer.'],
    ['Was heißt „also“ auf Deutsch?', ['auch', 'also', 'als', 'alle'], 'Das deutsche Wort „also“ heißt auf Englisch „so“.'] ] },
  gegenwart: { fach: 'Englisch', name: 'Englisch: Gegenwart',
    schwer: [4, 7, 9, 11], ansatz: 'Schau zuerst, wer etwas tut. Bei he, she und it bekommt das Verb ein s. Bei „be“ heißt es I am, he is und they are.', fragen: [
    ['Was passt in die Lücke? She ___ in Stuttgart.', ['lives', 'live', 'living'], 'Bei he, she und it bekommt das Verb ein s: she lives.'],
    ['Was passt in die Lücke? I ___ eleven years old.', ['am', 'is', 'are', 'be'], 'I am, you are, he is. Auf Englisch „ist“ man elf Jahre alt.'],
    ['Was passt in die Lücke? They ___ my friends.', ['are', 'is', 'am'], 'Bei we, you und they steht „are“.'],
    ['Was passt in die Lücke? Tom ___ football every Saturday.', ['plays', 'play', 'playing'], 'Tom ist „he“, also mit s. „Every Saturday“ zeigt, dass es regelmäßig passiert.'],
    ['Was passt in die Lücke? He ___ like fish.', ['doesn’t', 'don’t', 'isn’t', 'not'], 'Verneinung bei he, she und it: „doesn’t“ und danach das Verb ohne s.'],
    ['Was passt in die Lücke? We ___ got a dog.', ['have', 'has', 'are'], 'We have got, aber he has got.'],
    ['Was passt in die Lücke? My sister ___ got a new bike.', ['has', 'have', 'is'], 'My sister ist „she“. Deshalb steht „has“.'],
    ['Was passt in die Lücke? Look! The dog ___ now.', ['is running', 'runs', 'run', 'running'], '„Look!“ und „now“ zeigen, dass es gerade passiert: is und die Form mit -ing.'],
    ['Was passt in die Lücke? The cat ___ on the sofa. It is asleep.', ['is', 'are', 'am'], 'The cat ist „it“, also „is“.'],
    ['Was passt in die Lücke? ___ you like pizza?', ['Do', 'Does', 'Are', 'Is'], 'Fragen mit einem Vollverb beginnen bei I, you, we und they mit „do“.'],
    ['Was passt in die Lücke? I ___ to school by bus.', ['go', 'goes', 'going'], 'Bei „I“ bleibt das Verb in der Grundform.'],
    ['Was passt in die Lücke? ___ she play the piano?', ['Does', 'Do', 'Is', 'Has'], 'Bei he, she und it fragt man mit „does“. Das Verb danach hat kein s.'] ] },
  vergangenheit: { fach: 'Englisch', name: 'Englisch: Vergangenheit',
    schwer: [4, 6, 8, 10], ansatz: 'Achte auf Wörter wie yesterday, last week oder ago. Regelmäßige Verben bekommen -ed. Bei unregelmäßigen Verben musst du die Form auswendig lernen.', fragen: [
    ['Wie heißt „play“ in der Vergangenheit?', ['played', 'plaid', 'playing', 'plays'], '„Play“ ist regelmäßig und bekommt -ed.'],
    ['Wie heißt „go“ in der Vergangenheit?', ['went', 'goed', 'gone to', 'goes'], '„Go“ ist unregelmäßig: go, went.'],
    ['Was passt in die Lücke? Yesterday I ___ at home.', ['was', 'were', 'am', 'is'], '„Yesterday“ zeigt die Vergangenheit. Bei „I“ heißt es „was“.'],
    ['Was passt in die Lücke? We ___ at the beach last summer.', ['were', 'was', 'are'], 'Bei we, you und they heißt es „were“.'],
    ['Wie heißt „see“ in der Vergangenheit?', ['saw', 'seed', 'seen it', 'sees'], '„See“ ist unregelmäßig: see, saw.'],
    ['Wie heißt „have“ in der Vergangenheit?', ['had', 'haved', 'has', 'having'], '„Have“ ist unregelmäßig: have, had.'],
    ['Wie heißt „stop“ in der Vergangenheit?', ['stopped', 'stoped', 'stop', 'stops'], 'Nach kurzem Vokal wird der letzte Buchstabe verdoppelt: stopped.'],
    ['Welches Wort zeigt dir, dass etwas vorbei ist?', ['yesterday', 'now', 'tomorrow', 'every day'], '„Yesterday“ heißt gestern, „tomorrow“ heißt morgen.'],
    ['Was passt in die Lücke? I ___ see the whale yesterday.', ['didn’t', 'don’t', 'wasn’t', 'doesn’t'], 'Verneinung in der Vergangenheit: „didn’t“ und danach die Grundform.'],
    ['Wie heißt „watch“ in der Vergangenheit?', ['watched', 'watch', 'watches', 'watching'], '„Watch“ ist regelmäßig und bekommt -ed.'],
    ['Wie heißt „eat“ in der Vergangenheit?', ['ate', 'eated', 'eats', 'eating'], '„Eat“ ist unregelmäßig: eat, ate.'],
    ['Wie heißt „help“ in der Vergangenheit?', ['helped', 'holp', 'helps', 'helping'], '„Help“ ist regelmäßig und bekommt -ed.'] ] },
  bausteine_en: { fach: 'Englisch', name: 'Englisch: Mehrzahl und kleine Wörter',
    schwer: [3, 5, 8, 10], ansatz: 'Überleg zuerst, ob es um eins oder um mehrere geht. Bei mehreren bekommt das Nomen meist ein s, und aus „is“ wird „are“.', fragen: [
    ['Wie heißt die Mehrzahl von „dog“?', ['dogs', 'doges', 'dogen', 'dog'], 'Die meisten Nomen bekommen einfach ein s.'],
    ['Wie heißt die Mehrzahl von „child“?', ['children', 'childs', 'childes', 'childrens'], '„Child“ hat eine besondere Mehrzahl: children.'],
    ['Was passt in die Lücke? This is ___ apple.', ['an', 'a', 'are', 'any'], 'Vor einem Vokallaut steht „an“: an apple, aber a banana.'],
    ['Was passt in die Lücke? We haven’t got ___ milk.', ['any', 'some', 'a', 'many'], 'In verneinten Sätzen steht „any“, in Aussagen meist „some“.'],
    ['Was passt in die Lücke? A whale is ___ than a shark.', ['bigger', 'big', 'biggest', 'more big'], 'Beim Vergleich mit „than“ bekommt das kurze Adjektiv -er: bigger.'],
    ['Wie heißt die Mehrzahl von „foot“?', ['feet', 'foots', 'feets', 'footes'], 'Hier ändert sich der Vokal, wie bei „tooth“ und „teeth“.'],
    ['Was passt in die Lücke? This is ___ house in the street.', ['the oldest', 'older', 'old', 'oldest than'], 'Das Höchste bildet man mit „the“ und -est.'],
    ['Was passt in die Lücke? There ___ three boats.', ['are', 'is', 'am'], 'Drei Boote sind mehrere, also „there are“.'],
    ['Was passt in die Lücke? This book is ___ than that one.', ['more interesting', 'interestinger', 'most interesting'], 'Lange Adjektive steigert man mit „more“ und „most“.'],
    ['Was passt in die Lücke? This is Mia. ___ bike is red.', ['Her', 'His', 'She', 'Its'], 'Das Rad gehört Mia, also „her“. „His“ heißt sein.'],
    ['Was passt in die Lücke? How ___ water do you need?', ['much', 'many', 'any', 'more'], 'Wasser kann man nicht zählen: „how much“. Bei zählbaren Dingen: „how many“.'],
    ['Wie heißt die Mehrzahl von „box“?', ['boxes', 'boxs', 'boxen', 'box'], 'Nach x, s, sh und ch wird -es angehängt.'] ] },
  fragen_en: { fach: 'Englisch', name: 'Englisch: Fragen und Antworten',
    schwer: [3, 5, 8, 9], ansatz: 'Schau auf das Fragewort: who fragt nach Personen, where nach dem Ort, when nach der Zeit, why nach dem Grund. Die kurze Antwort nimmt das erste Wort der Frage wieder auf.', fragen: [
    ['Welches Fragewort heißt „wo“?', ['where', 'who', 'when', 'why'], 'Vorsicht: „who“ klingt wie wo, heißt aber wer.'],
    ['Welches Fragewort heißt „wer“?', ['who', 'where', 'what', 'how'], '„Where“ klingt wie wer, heißt aber wo.'],
    ['Welches Fragewort heißt „wann“?', ['when', 'where', 'why', 'which'], '„When“ fragt nach der Zeit.'],
    ['Wie antwortest du kurz? Do you like fish?', ['Yes, I do.', 'Yes, I am.', 'Yes, I like.', 'Yes, I have.'], 'Die Frage beginnt mit „do“. Deshalb steht „do“ auch in der Antwort.'],
    ['Wie antwortest du kurz? Are you tired?', ['No, I’m not.', 'No, I don’t.', 'No, I haven’t.'], 'Die Frage beginnt mit „are“. Dazu gehört „I’m not“.'],
    ['Welche Frage ist richtig?', ['Where do you live?', 'Where you live?', 'Where lives you?', 'Where are you live?'], 'Nach dem Fragewort kommt „do“, dann die Person, dann das Verb.'],
    ['Was antwortest du auf „How are you?“', ['I’m fine, thank you.', 'I’m eleven.', 'I’m Tom.', 'I’m from Germany.'], '„How are you?“ heißt: Wie geht es dir?'],
    ['Was antwortest du auf „What time is it?“', ['It’s half past six.', 'It’s Monday.', 'It’s sunny.', 'It’s blue.'], '„What time is it?“ fragt nach der Uhrzeit.'],
    ['Was bedeutet „half past six“?', ['halb sieben', 'halb sechs', 'sechs Uhr', 'halb acht'], '„Past“ heißt nach. Es ist eine halbe Stunde nach sechs, also halb sieben.'],
    ['Wie antwortest du kurz? Can she swim?', ['Yes, she can.', 'Yes, she does.', 'Yes, she is.', 'Yes, she cans.'], 'Die Frage beginnt mit „can“. Es bekommt nie ein s.'],
    ['Was antwortest du auf „How old are you?“', ['I’m eleven.', 'I’m fine.', 'I have eleven.', 'It’s eleven o’clock.'], 'Beim Alter steht auf Englisch „I am“, nicht „I have“.'],
    ['Welches Fragewort heißt „warum“?', ['why', 'who', 'when', 'where'], 'Die Antwort beginnt oft mit „because“, das heißt weil.'] ] }
};
// ---------- Baukasten für Deutsch: setzt Sätze aus geprüften Wörtern immer neu zusammen ----------
// Nomen: [Geschlecht, Wort, passende Adjektive]. Nur Wörter ohne besondere Endung im Akkusativ und Dativ aufnehmen (also nicht „Matrose“ oder „Krake“).
const ARTIKEL = { m: ['der', 'den', 'dem'], f: ['die', 'die', 'der'], n: ['das', 'das', 'dem'] }; // Nominativ, Akkusativ, Dativ
const LEUTE = [['m', 'Taucher'], ['m', 'Kapitän'], ['f', 'Taucherin'], ['f', 'Forscherin'], ['f', 'Kapitänin'], ['n', 'Mädchen'], ['n', 'Kind'], ['m', 'Forscher'], ['m', 'Fischer']].map(n => [...n, ['mutig', 'klug', 'fröhlich', 'freundlich', 'neugierig', 'vorsichtig']]);
const TIERE = [['m', 'Delfin'], ['m', 'Hai'], ['m', 'Wal'], ['f', 'Robbe'], ['f', 'Schildkröte'], ['m', 'Pinguin']].map(n => [...n, ['klein', 'groß', 'hungrig', 'jung', 'neugierig', 'scheu']]);
const DINGE = [['m', 'Anker', ['alt', 'schwer', 'rostig']], ['m', 'Schatz', ['alt', 'wertvoll', 'geheimnisvoll']], ['f', 'Karte', ['alt', 'bunt', 'nass']], ['f', 'Lampe', ['klein', 'hell', 'neu']], ['f', 'Muschel', ['klein', 'bunt', 'schön']], ['n', 'Seil', ['lang', 'dick', 'nass']],
  ['n', 'Netz', ['alt', 'groß', 'nass']], ['f', 'Kiste', ['schwer', 'alt', 'groß']], ['f', 'Münze', ['alt', 'klein', 'wertvoll']], ['m', 'Schlüssel', ['klein', 'rostig', 'alt']], ['m', 'Rucksack', ['schwer', 'neu', 'nass']], ['n', 'Fernglas', ['neu', 'schwer', 'klein']]];
const ORTE_DE = [['im', 'Wrack', 'dunklen', 'dunkel', 'das'], ['im', 'Hafen', 'kleinen', 'klein', 'der'], ['am', 'Riff', 'bunten', 'bunt', 'das'], ['in der', 'Höhle', 'tiefen', 'tief', 'die'], ['auf der', 'Insel', 'einsamen', 'einsam', 'die'], ['am', 'Strand', 'sonnigen', 'sonnig', 'der'], ['im', 'Boot', 'alten', 'alt', 'das']];
// Verben: [Grundform, ich, er, er Präteritum, wir Präteritum, Partizip, Hilfsverb im Perfekt, falsche Form für die Auswahl]
const VERBEN = [['finden', 'finde', 'findet', 'fand', 'fanden', 'gefunden', 'h', 'findete'], ['suchen', 'suche', 'sucht', 'suchte', 'suchten', 'gesucht', 'h', 'suchtete'], ['holen', 'hole', 'holt', 'holte', 'holten', 'geholt', 'h', 'holtete'], ['verlieren', 'verliere', 'verliert', 'verlor', 'verloren', 'verloren', 'h', 'verlierte'],
  ['tragen', 'trage', 'trägt', 'trug', 'trugen', 'getragen', 'h', 'tragte'], ['schwimmen', 'schwimme', 'schwimmt', 'schwamm', 'schwammen', 'geschwommen', 's', 'schwimmte'], ['tauchen', 'tauche', 'taucht', 'tauchte', 'tauchten', 'getaucht', 's', 'tauchtete'], ['schlafen', 'schlafe', 'schläft', 'schlief', 'schliefen', 'geschlafen', 'h', 'schlafte'],
  ['singen', 'singe', 'singt', 'sang', 'sangen', 'gesungen', 'h', 'singte'], ['sehen', 'sehe', 'sieht', 'sah', 'sahen', 'gesehen', 'h', 'sehte'], ['geben', 'gebe', 'gibt', 'gab', 'gaben', 'gegeben', 'h', 'gebte'], ['nehmen', 'nehme', 'nimmt', 'nahm', 'nahmen', 'genommen', 'h', 'nehmte'], ['laufen', 'laufe', 'läuft', 'lief', 'liefen', 'gelaufen', 's', 'laufte'],
  ['fahren', 'fahre', 'fährt', 'fuhr', 'fuhren', 'gefahren', 's', 'fahrte'], ['helfen', 'helfe', 'hilft', 'half', 'halfen', 'geholfen', 'h', 'helfte'], ['trinken', 'trinke', 'trinkt', 'trank', 'tranken', 'getrunken', 'h', 'trinkte'], ['schreiben', 'schreibe', 'schreibt', 'schrieb', 'schrieben', 'geschrieben', 'h', 'schreibte'], ['lesen', 'lese', 'liest', 'las', 'lasen', 'gelesen', 'h', 'leste'],
  ['kommen', 'komme', 'kommt', 'kam', 'kamen', 'gekommen', 's', 'kommte'], ['gehen', 'gehe', 'geht', 'ging', 'gingen', 'gegangen', 's', 'gehte'], ['fliegen', 'fliege', 'fliegt', 'flog', 'flogen', 'geflogen', 's', 'fliegte'], ['rufen', 'rufe', 'ruft', 'rief', 'riefen', 'gerufen', 'h', 'rufte'], ['bringen', 'bringe', 'bringt', 'brachte', 'brachten', 'gebracht', 'h', 'bringte'],
  ['denken', 'denke', 'denkt', 'dachte', 'dachten', 'gedacht', 'h', 'denkte'], ['lernen', 'lerne', 'lernt', 'lernte', 'lernten', 'gelernt', 'h', 'lerntete'], ['fressen', 'fresse', 'frisst', 'fraß', 'fraßen', 'gefressen', 'h', 'fresste'], ['lachen', 'lache', 'lacht', 'lachte', 'lachten', 'gelacht', 'h', 'lachtete'], ['warten', 'warte', 'wartet', 'wartete', 'warteten', 'gewartet', 'h', 'wartte']];
const verb = g => VERBEN.find(v => v[0] === g);
const MIT_DING = ['finden', 'suchen', 'holen', 'verlieren', 'tragen'].map(verb), LEUTE_TUN = ['schwimmen', 'tauchen', 'lachen', 'warten', 'schlafen'].map(verb), TIERE_TUN = ['schwimmen', 'tauchen', 'schlafen', 'fressen'].map(verb);
const GROSS_KLEIN = { // zum Sortieren, auch in Großbuchstaben eindeutig (also nicht „sucht“, denn es gibt die Sucht)
  n: ['die Welle', 'der Anker', 'die Muschel', 'der Taucher', 'die Insel', 'der Motor', 'die Freiheit', 'die Strömung', 'die Krankheit', 'die Rettung', 'die Qualle', 'der Hafen', 'die Freude', 'die Nahrung', 'die Dunkelheit', 'das Abenteuer', 'der Leuchtturm', 'die Karte', 'der Delfin', 'die Höhle', 'die Küste', 'der Schatz', 'der Kapitän', 'die Robbe', 'die Flosse', 'der Seestern', 'das Geheimnis', 'die Hoffnung', 'die Gesundheit', 'die Mannschaft', 'die Freundschaft', 'die Wohnung', 'das Werkzeug', 'das Gewitter', 'die Kiste', 'der Schlüssel', 'die Lampe', 'das Fenster', 'der Garten', 'das Zeugnis', 'der Pinguin', 'die Fähigkeit', 'die Überraschung', 'die Sicherheit'],
  v: ['sinkt', 'leuchtet', 'schwimmt', 'findet', 'taucht', 'rettet', 'flüchtet', 'hilft', 'verliert', 'singt', 'öffnet', 'lacht', 'jagt', 'frisst', 'beginnt', 'klettert', 'trägt', 'gräbt', 'schläft', 'schreibt', 'wartet', 'springt', 'bringt', 'denkt', 'vergisst', 'kauft', 'zeichnet', 'gewinnt', 'fliegt', 'liest'],
  a: ['salzig', 'mutig', 'eckig', 'bunt', 'hungrig', 'gefährlich', 'friedlich', 'sandig', 'ängstlich', 'kräftig', 'ruhig', 'langsam', 'fröhlich', 'lustig', 'giftig', 'winzig', 'neblig', 'stürmisch', 'rostig', 'wertvoll', 'steinig', 'freundlich', 'neugierig', 'schwierig', 'traurig', 'vorsichtig', 'höflich', 'gemütlich', 'sonnig', 'pünktlich', 'ehrlich', 'schmutzig'] };
const dingFuer = v => eins(DINGE.filter(d => d[1] !== 'Anker' || (v[0] !== 'verlieren' && v[0] !== 'tragen'))); // einen Anker verliert oder trägt niemand so leicht
const satzAnfang = s => s.replace(/^(\*?)(\S)/, (_, m, b) => m + b.toLocaleUpperCase('de-DE'));
const nimm = (liste, n) => mische([...liste]).slice(0, n);
function gruppe(nomen, fall, adj, stern = '') { // Artikel, Adjektiv und Nomen im Fall 0 Nominativ, 1 Akkusativ, 2 Dativ
  const endung = fall === 2 || (fall === 1 && nomen[0] === 'm') ? 'en' : 'e';
  return `${ARTIKEL[nomen[0]][fall]} ${adj ? `${stern}${adj}${endung}${stern} ` : ''}${nomen[1]}`;
}
const oder = (st, n) => st > 1 && Math.random() < .5 ? eins(n[2]) : ''; // ab Stufe 2 manchmal ein Adjektiv dazu

function baueSatzglied(st) {
  const s = eins(LEUTE), as = oder(st, s), wem = Math.random() < .25, v = wem ? verb('helfen') : eins(MIT_DING), o = wem ? eins(TIERE) : dingFuer(v), ao = oder(st, o), fall = wem ? 2 : 1;
  const wer = gruppe(s, 0, as), was = gruppe(o, fall, ao), ort = eins(ORTE_DE), wo = `${ort[0]} ${ort[1]}`, ziel = eins(['Subjekt', 'Prädikat', 'Objekt']), m = (t, art) => art === ziel ? `*${t}*` : t;
  const dreh = wem || o[0] === 'm', form = eins(st === 1 ? ['svo'] : st === 2 ? ['svo', 'ort', 'ort'] : ['ort', 'perfekt', ...(dreh ? ['ovs', 'ovs'] : [])]);
  const S = m(wer, 'Subjekt'), P = m(v[2], 'Prädikat'), O = m(was, 'Objekt');
  const satz = { svo: `${S} ${P} ${O}`, ort: `${wo} ${P} ${S} ${O}`, ovs: `${O} ${P} ${S}`, perfekt: `${S} ${m('hat', 'Prädikat')} ${O} ${m(v[5], 'Prädikat')}` }[form];
  const tun = form === 'perfekt' ? ['hat', ` ${v[5]}`] : [v[2], ''];
  const e = { Subjekt: `Frage: Wer ${tun[0]} ${was}${tun[1]}? ${satzAnfang(wer)}. Das ist das Subjekt.`, Objekt: `Frage: ${wem ? 'Wem' : 'Wen oder was'} ${tun[0]} ${wer}${tun[1]}? ${satzAnfang(was)}. Das ist ein Objekt.`,
    Prädikat: form === 'perfekt' ? `„Hat“ und „${v[5]}“ gehören zusammen. Das Prädikat kann aus zwei Teilen bestehen.` : `„${satzAnfang(v[2])}“ sagt, was jemand tut. Das Prädikat ist immer ein Verb.` }[ziel];
  return { art: ziel, q: [`Welches Satzglied ist markiert? ${satzAnfang(satz)}.`, SG(ziel), e] };
}
const ZEIT_E = { Präsens: 'Es passiert jetzt, und es gibt nur ein Verb: Präsens.', Präteritum: 'Es ist vorbei, und es gibt nur ein Verb: Präteritum.', Perfekt: '„Haben“ oder „sein“ und das Partizip bilden das Perfekt.', 'Futur I': '„Werden“ und die Grundform bilden das Futur I.' };
function baueZeit(st) {
  const zeit = eins(Object.keys(ZEIT_E));
  if (Math.random() < (st === 1 ? .8 : .5)) { // Zeitform erkennen
    const ding = Math.random() < .6, s = ding ? eins(LEUTE) : eins(TIERE), v = ding ? eins(MIT_DING) : eins(TIERE_TUN), ort = eins(ORTE_DE.slice(1, 3)), rest = ding ? gruppe(dingFuer(v), 1) : `${ort[0]} ${ort[1]}`, w = gruppe(s, 0);
    const satz = { Präsens: `${w} *${v[2]}* ${rest}`, Präteritum: `${w} *${v[3]}* ${rest}`, Perfekt: `${w} *${v[6] === 'h' ? 'hat' : 'ist'}* ${rest} *${v[5]}*`, 'Futur I': `${w} *wird* ${rest} *${v[0]}*` }[zeit];
    return { art: 'erkennen ' + zeit, q: [`Welche Zeitform? ${satzAnfang(satz)}.`, ZF(zeit), ZEIT_E[zeit]] };
  }
  const v = eins(VERBEN), p = eins(['ich', 'er', 'wir']), ziel = zeit === 'Präsens' ? 'Präteritum' : zeit, k = { ich: 0, er: 1, wir: 2 }[p];
  const f = { Präsens: [v[1], v[2], v[0]][k], Präteritum: k === 2 ? v[4] : v[3], Perfekt: `${(v[6] === 'h' ? ['habe', 'hat', 'haben'] : ['bin', 'ist', 'sind'])[k]} ${v[5]}`, 'Futur I': `${['werde', 'wird', 'werden'][k]} ${v[0]}` }, falsch = v[7] + (k === 2 ? 'n' : '');
  const andere = ziel === 'Präteritum' ? [falsch, f.Perfekt, f['Futur I']] : ziel === 'Perfekt' ? [f.Präteritum, f['Futur I'], falsch] : [f.Präteritum, f.Perfekt, falsch];
  return { art: 'bilden ' + ziel, q: [`Wie heißt „${p} ${f.Präsens}“ im ${ziel}?`, [f[ziel], ...andere].map(x => `${p} ${x}`), `Merke dir die drei Formen: ${v[0]}, ${v[3]}, ${v[5]}.${ziel === 'Futur I' ? ' Das Futur I braucht „werden“ und die Grundform.' : ''}`] };
}
const PAARE = [['ich', 'dir', 0], ['du', 'mir', 1], ['er', 'ihr', 2], ['sie', 'ihm', 2], ['wir', 'euch', 3], ['ihr', 'uns', 4]], GEBEN = [['zeige', 'zeigst', 'zeigt', 'zeigen', 'zeigt'], ['gebe', 'gibst', 'gibt', 'geben', 'gebt'], ['bringe', 'bringst', 'bringt', 'bringen', 'bringt'], ['hole', 'holst', 'holt', 'holen', 'holt']];
function baueFinden(st) {
  const art = eins(['Adjektive', 'Adjektive', 'Verben', 'Nomen', ...(st > 1 ? ['Präpositionen', 'Personalpronomen'] : [])]), s = eins(LEUTE), v = eins(MIT_DING), o = dingFuer(v), ort = eins(ORTE_DE); let satz, e;
  if (art === 'Adjektive') {
    const as = eins(s[2]), ao = eins(o[2].filter(x => x !== ort[3])), drei = st > 1 && Math.random() < .7;
    satz = `${gruppe(s, 0, as, '*')} ${v[2]} ${drei ? `${ort[0]} *${ort[2]}* ${ort[1]} ` : ''}${gruppe(o, 1, ao, '*')}`; e = `Sie sagen, wie etwas ist: ${[as, ...(drei ? [ort[3]] : []), ao].join(', ')}.`;
  } else if (art === 'Verben') {
    const [t1, t2] = nimm(TIERE, 2), [v1, v2] = nimm(TIERE_TUN, 2);
    if (st > 1 && Math.random() < .5) { satz = `${gruppe(t1, 0)} *${v1[2]}*, während ${gruppe(s, 0)} ${gruppe(o, 1)} *${v[2]}*`; e = `Die Grundformen heißen ${v1[0]} und ${v[0]}. Nach „während“ steht das Verb am Ende.`; }
    else if (Math.random() < .5) { satz = `${gruppe(t1, 0)} *${v1[2]}*, ${gruppe(t2, 0)} *${v2[2]}* und ${gruppe(s, 0)} *${v[2]}* ${gruppe(o, 1)}`; e = `Die Grundformen heißen ${v1[0]}, ${v2[0]} und ${v[0]}.`; }
    else { satz = `${gruppe(t1, 0)} *${v1[2]}*, aber ${gruppe(s, 0)} *${v[2]}* ${gruppe(o, 1)}`; e = `Die Grundformen heißen ${v1[0]} und ${v[0]}.`; }
  } else if (art === 'Nomen') {
    const stern = g => g.replace(/(\S+)$/, '*$1*'); satz = `${stern(gruppe(s, 0, oder(st, s)))} ${v[2]} ${ort[0]} *${ort[1]}* ${stern(gruppe(o, 1, oder(st, o)))}`; e = `Mit Artikel: ${gruppe(s, 0)}, ${ort[4]} ${ort[1]}, ${gruppe(o, 0)}. Nomen schreibt man groß.`;
  } else if (art === 'Präpositionen') {
    const finde = w => DINGE.find(d => d[1] === w), [p1, p2] = nimm(['unter', 'neben', 'hinter', 'vor'], 2), nah = p1 === 'unter' ? ['Netz', 'Seil', 'Kiste', 'Rucksack'] : ['Netz', 'Kiste', 'Anker', 'Rucksack'], fern = p2 === 'unter' ? [['f', 'Treppe'], ['f', 'Bank'], ['m', 'Tisch']] : [['m', 'Felsen'], ['n', 'Boot'], ['m', 'Leuchtturm'], ['f', 'Treppe'], ['f', 'Hütte']];
    satz = `${gruppe(finde(eins(['Münze', 'Schlüssel', 'Muschel', 'Karte', 'Lampe'])), 0)} liegt *${p1}* ${gruppe(finde(eins(nah)), 2)} *${p2}* ${gruppe(eins(fern), 2)}`; e = 'Beide sagen, wo etwas ist.';
  } else {
    const [a, b, n] = eins(PAARE); satz = `*${a}* ${eins(GEBEN)[n]} *${b}* ${gruppe(o, 1, oder(st, o))}`; e = 'Sie stehen für Personen, ohne deren Namen zu nennen.';
  }
  return { art, q: [art, [satzAnfang(satz) + '.'], e] };
}
function baueSortieren() { return { art: 'Wortarten', q: ['Wortarten', [nimm(GROSS_KLEIN.n, 2), nimm(GROSS_KLEIN.v, 2), nimm(GROSS_KLEIN.a, 2)], 'Nomen haben einen Artikel, Verben kannst du beugen, Adjektive kannst du steigern.'] }; }
THEMEN.satzglieder.bau = baueSatzglied; THEMEN.zeiten.bau = baueZeit; THEMEN.finden.bau = baueFinden; THEMEN.sortieren.bau = baueSortieren;

// Fächer im Wechsel, Deutsch-Grammatik als Schwerpunkt: jeder zweite Block ist Deutsch, dazwischen reihum die anderen Fächer.
const themenVon = f => Object.keys(THEMEN).filter(k => THEMEN[k].fach === f && istDran(k));
const ANDERE = []; for (let i = 0; i < 5; i++) for (const f of ['Mathe', 'Geschichte', 'Natur', 'Englisch', 'Geographie']) if (themenVon(f)[i]) ANDERE.push(themenVon(f)[i]);
// Deutsch im Dreierschritt: Grammatik, neue Aufgabenart, Genau lesen.
const GRAMMATIK = themenVon('Deutsch').filter(k => !THEMEN[k].typ), ARTEN_DEUTSCH = ['finden', 'fehler', 'sortieren'];
const deutsch = i => i % 3 === 2 ? 'lesen' : i % 3 ? ARTEN_DEUTSCH[(i / 3 | 0) % 3] : GRAMMATIK[(i / 3 | 0) % GRAMMATIK.length];
const REIHE = Array.from({ length: ANDERE.length * 45 }, (_, i) => [deutsch(i), ANDERE[i % ANDERE.length]]).flat();
