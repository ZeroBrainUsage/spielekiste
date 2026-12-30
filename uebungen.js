// Andere Antwortarten für die Fragen aus lernstoff.js, damit weniger angekreuzt wird. Die Nummern der Fragen dort bleiben gültig.
// TIPPEN: Antwort selbst schreiben. { Thema: { Nummer: [weitere richtige Antworten] } }. Nur Fragen aufnehmen, auf die es wirklich nur diese Antworten gibt.
const SYNONYME = {
  Nomen: ['Substantiv', 'Hauptwort', 'Namenwort'], Verb: ['Tunwort', 'Tuwort', 'Zeitwort'], Adjektiv: ['Wiewort', 'Eigenschaftswort'], Pronomen: ['Fürwort', 'Personalpronomen'], Artikel: ['Begleiter'], Präposition: ['Verhältniswort'],
  Präsens: ['Gegenwart'], Präteritum: ['Imperfekt'], Perfekt: [], 'Futur I': ['Futur', 'Futur 1', 'Futur eins', 'Zukunft'],
  Aussagesatz: ['Aussage'], Fragesatz: ['Frage'], Aufforderungssatz: ['Aufforderung', 'Befehlssatz', 'Befehl'], 'Präfix (Vorsilbe)': ['Vorsilbe'], 'Suffix (Nachsilbe)': ['Nachsilbe'],
  Säugetiere: ['Säugetier', 'Säuger'], Fische: ['Fisch'], Reptilien: ['Reptil', 'Kriechtiere', 'Kriechtier'], Vögel: ['Vogel'], Amphibien: ['Amphibie', 'Amphibium', 'Lurche', 'Lurch']
};
const TIPPEN = {
  satzglieder: { 7: ['wer', 'was'], 8: ['Umstellen'], 15: [] },
  zeiten: { 5: [], 6: [], 7: [], 8: [], 13: [], 14: [], 15: [] },
  bausteine: { 0: [], 4: [], 7: [], 10: [] },
  lesen: { 0: ['Ben'], 1: ['eins', 'eine Lampe'], 3: ['grün', 'das grüne Boot'], 4: ['Qualle'], 6: [], 8: ['zwei Inseln'], 9: ['Höhle'], 11: ['vier Kinder'] },
  fische: { 0: [], 2: ['Schwanz'], 4: [], 5: ['Stromlinie', 'stromlinienförmig', 'Spindelform', 'spindelförmig'], 7: ['Seitenlinie', 'Seitenlinien'], 10: ['Teich', 'Tümpel'] },
  wasser: { 1: ['verdunsten', 'sieden', 'kochen', 'Verdampfung', 'Verdunstung'], 2: ['Schmelze', 'tauen'], 6: ['gefrieren', 'Erstarrung'], 7: ['Kondensation'] },
  trennen: { 0: ['verdampfen', 'verdunsten', 'verdampfen lassen', 'verdunsten lassen', 'destillieren', 'kochen'], 3: ['Magnet', 'Magneten'], 4: [], 5: ['Sieb', 'aussieben'], 7: ['Filterrückstand'], 9: ['Altglas', 'Altglascontainer', 'Glas'] },
  zeit: { 0: ['vor Christus', 'vor Christi', 'vor Christi Geburt'], 2: ['Quelle', 'historische Quellen'], 6: ['Archäologe', 'Archäologin', 'Archäologinnen'] },
  aegypten: { 0: ['Pharaonen'], 1: [], 4: ['Hieroglyphe'], 5: [], 7: ['Vielgötterei', 'Vielgötterglaube'] },
  griechen: { 0: ['Poleis'], 1: [], 2: ['Volksherrschaft', 'das Volk herrscht'], 3: ['Zeus'], 4: [], 7: [], 10: [], 11: ['Athene', 'Göttin Athene'] },
  roemer: { 0: ['Lateinisch'], 1: ['Romulus und Remus'], 4: ['Arena', 'Kolosseum'], 8: ['Kastelle', 'Castrum'], 10: [] },
  mittelalter: { 0: ['Karl', 'Kaiser Karl'], 1: [], 2: ['Konstantin der Große', 'Constantin'], 3: ['Muhammad', 'Muhammed', 'Mohamed'], 4: ['Quran'], 7: ['Königspfalz', 'Kaiserpfalz'], 8: [], 9: ['Arabisch'], 10: ['Mission', 'missionieren', 'Christianisierung'] },
  karte: { 0: ['Nord'], 1: ['Ost'], 3: ['West'], 5: [], 7: ['Nordost'], 8: [], 10: ['Ost'], 11: ['West'] },
  kontinente: { 0: [], 1: ['Pazifischer Ozean', 'Pazifische Ozean', 'Stiller Ozean'], 2: [], 3: ['Atlantischer Ozean', 'Atlantische Ozean'], 4: [], 5: [], 6: [], 8: [], 9: [], 10: [], 11: ['Meridiane', 'Längengrade', 'Längenhalbkreise'] },
  deutschland: { 1: [], 2: [], 3: [], 4: [], 5: ['Nordsee und Ostsee', 'Ostsee und Nordsee', 'Nordsee Ostsee', 'Ostsee Nordsee', 'Nord und Ostsee'], 7: [], 8: ['Schwarzes Meer', 'Schwarze Meer'], 9: [], 10: [], 11: [] },
  landschaften: { 4: ['Tide', 'Tiden'], 6: [], 8: ['Deich', 'Dämme', 'Damm'], 9: ['Schnee und Eis'] },
  vokabeln: { 0: ['Lehrer', 'Lehrerin'], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: ['bicycle'], 8: [], 9: [], 10: [], 11: [], 12: ['Unterseeboot'], 13: [] },
  gegenwart: { 0: [], 1: [], 2: [], 3: [], 5: [], 6: [], 7: ['’s running'], 8: [], 10: [] },
  vergangenheit: { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 9: [], 10: [], 11: [] },
  bausteine_en: { 0: [], 1: [], 4: [], 5: [], 7: [], 8: [], 11: [] },
  fragen_en: { 0: [], 1: [], 2: [], 8: ['halb 7'], 11: [] }
};
// Grundform für Lücken, sonst passen mehrere Wörter
const GRUNDFORM = { gegenwart: { 0: 'live', 1: 'be', 2: 'be', 3: 'play', 5: 'have', 6: 'have', 7: 'run', 8: 'be', 10: 'go' }, vergangenheit: { 2: 'be', 3: 'be' }, bausteine_en: { 4: 'big', 7: 'be', 8: 'interesting' } };
// ZAHLEN: Antwort ist eine Zahl. { Thema: { Nummer: [Zahl, Einheit] } }
const ZAHLEN = { wasser: { 0: [100, '°C'], 8: [0, '°C'] }, zeit: { 1: [100, 'Jahre'] }, roemer: { 11: [14, ''] }, deutschland: { 0: [16, ''], 6: [9, ''] } };
// Statt „Was ist markiert?“ das Wort selbst antippen. Nur Sätze, in denen es das Gesuchte genau einmal gibt.
const ANTIPPEN = { wortarten: [0, 3, 4, 5, 6, 7, 11, 12, 13, 15], satzglieder: [0, 1, 2, 3, 4, 5, 6, 9, 10, 11, 13, 14] };

// Hier zählt jeder Buchstabe, weil genau die Form geübt wird. Knapp daneben gibt es einen zweiten Versuch, sonst wird ein Tippfehler verziehen.
const formZaehlt = (id, f) => /^(gegenwart|vergangenheit|bausteine_en|fragen_en)$/.test(id) || id === 'zeiten' && f.startsWith('Wie heißt') || id === 'bausteine' && f.startsWith('Was ist der Wortstamm') || id === 'vokabeln' && f.includes('auf Englisch');
function glatt(s) { // Schreibweise angleichen: klein, ohne Zeichen, Artikel und Verhältniswörter am Anfang
  let t = s.toLocaleLowerCase('de-DE').replace(/\([^)]*\)/g, '').replace(/[’'`´.,!?„“"-]/g, '').replace(/\s+/g, ' ').trim();
  for (let m; (m = t.match(/^(der|die|das|den|dem|ein|eine|einen|einem|im|in|ins|am|an|auf|aus|mit|von|vom|zu|zum|zur|ehren|nur) (.+)$/));) t = m[2];
  return t;
}
function abstandWort(a, b) { // Zahl der Tippfehler: falsch, zu viel, zu wenig oder zwei vertauscht
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
function bewerte(ein, id, f, antworten, weitere = []) { // 'richtig', 'fast' (Tippfehler) oder 'falsch'
  const person = s => id === 'zeiten' && f.startsWith('Wie heißt') ? s.replace(/^(ich|du|er|sie|es|wir|ihr) /, '') : s, form = s => person(glatt(s));
  const e = form(ein), gut = [antworten[0], ...weitere, ...(SYNONYME[antworten[0]] || [])].map(form), schlecht = antworten.slice(1).map(form).filter(x => !gut.includes(x));
  if (gut.includes(e)) return 'richtig'; if (schlecht.includes(e)) return 'falsch';
  const [n, ziel] = gut.map(g => [abstandWort(e, g), g]).sort((a, b) => a[0] - b[0])[0], erlaubt = ziel.length > 8 ? 2 : ziel.length > 4 ? 1 : formZaehlt(id, f) && ziel.length > 2 ? 1 : 0;
  return n <= erlaubt && schlecht.every(s => abstandWort(e, s) > n) ? 'fast' : 'falsch';
}

// PAARE: Was gehört zusammen? [Frage, [[links, rechts], ...], Erklärung]. Rechts darf öfter dasselbe stehen, gezogen wird es nur einmal.
const PAARE_ZU = {
  bausteine: ['Welche Wörter sind verwandt?', [['fahren', 'Gefährte'], ['schwimmen', 'Schwimmbad'], ['sprechen', 'Gespräch'], ['fliegen', 'Flugzeug'], ['ziehen', 'Umzug'], ['schließen', 'Schloss'], ['trinken', 'Getränk'], ['singen', 'Gesang'], ['graben', 'Grube'], ['binden', 'Verband']], 'In einer Wortfamilie kann sich der Vokal im Stamm ändern: singen, sang, Gesang.'],
  wirbeltiere: ['Welches Tier gehört zu welcher Gruppe?', [['Delfin', 'Säugetiere'], ['Fledermaus', 'Säugetiere'], ['Igel', 'Säugetiere'], ['Hai', 'Fische'], ['Seepferdchen', 'Fische'], ['Aal', 'Fische'], ['Schildkröte', 'Reptilien'], ['Eidechse', 'Reptilien'], ['Blindschleiche', 'Reptilien'], ['Pinguin', 'Vögel'], ['Strauß', 'Vögel'], ['Eule', 'Vögel'], ['Frosch', 'Amphibien'], ['Molch', 'Amphibien'], ['Kröte', 'Amphibien']], 'Achte auf Federn, Fell, Kiemen, trockene Schuppen oder feuchte Haut.'],
  fische: ['Was macht welcher Körperteil?', [['Kiemen', 'atmen'], ['Schwanzflosse', 'antreiben'], ['Schuppen', 'schützen'], ['Schwimmblase', 'schweben lassen'], ['Seitenlinienorgan', 'Strömung spüren'], ['Fettschicht der Wale', 'warm halten']], 'Jeder Körperteil hilft beim Leben im Wasser.'],
  wasser: ['Wie heißt der Vorgang?', [['fest wird flüssig', 'schmelzen'], ['Ein Eiswürfel liegt in der Sonne', 'schmelzen'], ['flüssig wird gasförmig', 'verdampfen'], ['Nudelwasser kocht', 'verdampfen'], ['gasförmig wird flüssig', 'kondensieren'], ['Der Spiegel im Bad beschlägt', 'kondensieren'], ['flüssig wird fest', 'erstarren'], ['Ein See friert zu', 'erstarren']], 'Beim Erwärmen: schmelzen, dann verdampfen. Beim Abkühlen: kondensieren, dann erstarren.'],
  trennen: ['Wie trennst du das?', [['Salz aus Salzwasser', 'eindampfen'], ['Kaffeepulver aus Kaffee', 'filtrieren'], ['Kies aus feinem Sand', 'sieben'], ['Eisennägel aus Holzspänen', 'Magnet benutzen']], 'Überleg, worin sich die Stoffe unterscheiden.'],
  zeit: ['Was gehört zu welcher Zeit?', [['Faustkeil', 'Steinzeit'], ['Pyramiden', 'altes Ägypten'], ['Akropolis', 'Griechen'], ['Limes', 'Römer'], ['Ritterburg', 'Mittelalter'], ['Dampfmaschine', 'Neuzeit']], 'Gebäude und Werkzeuge verraten, aus welcher Zeit sie stammen.'],
  aegypten: ['Was gehört zusammen?', [['Pharao', 'Herrscher'], ['Nil', 'Fluss'], ['Papyrus', 'Schreibmaterial'], ['Hieroglyphen', 'Schriftzeichen'], ['Pyramide', 'Königsgrab'], ['Mumie', 'haltbar gemachter Leichnam']], 'Alles davon gehört zum alten Ägypten.'],
  griechen: ['Was gehört zusammen?', [['Zeus', 'oberster Gott'], ['Poseidon', 'Gott des Meeres'], ['Athene', 'Schutzgöttin von Athen'], ['Olymp', 'Berg der Götter'], ['Polis', 'Stadtstaat'], ['Demokratie', 'Herrschaft des Volkes'], ['Parthenon', 'Tempel']], 'Viele dieser Wörter benutzen wir noch heute.'],
  roemer: ['Was gehört zusammen?', [['Forum', 'Marktplatz'], ['Thermen', 'Bäder'], ['Aquädukt', 'Wasserleitung'], ['Limes', 'Grenze'], ['Kastell', 'Militärlager'], ['Amphitheater', 'Gladiatorenkämpfe'], ['Latein', 'Sprache'], ['Augustus', 'erster Kaiser']], 'Reste davon findest du auch in Baden-Württemberg.'],
  mittelalter: ['Was gehört zusammen?', [['Koran', 'Islam'], ['Thora', 'Judentum'], ['Bibel', 'Christentum'], ['Karl der Große', 'König der Franken'], ['Pfalz', 'Wohnort des reisenden Königs'], ['Kloster', 'Mönche oder Nonnen']], 'Drei Religionen glauben an einen Gott: Judentum, Christentum und Islam.'],
  karte: ['Was gehört zusammen?', [['Kompass', 'zeigt nach Norden'], ['Globus', 'Modell der Erde'], ['Atlas', 'Buch mit Karten'], ['Legende', 'erklärt die Zeichen'], ['Maßstab', 'sagt, wie stark verkleinert ist'], ['Höhenlinie', 'verbindet gleiche Höhen']], 'Mit diesen Hilfen findest du dich zurecht.'],
  kontinente: ['Welche Hauptstadt gehört zu welchem Land?', [['Frankreich', 'Paris'], ['Schweiz', 'Bern'], ['Österreich', 'Wien'], ['Italien', 'Rom'], ['Spanien', 'Madrid'], ['Polen', 'Warschau'], ['Großbritannien', 'London'], ['Griechenland', 'Athen'], ['Dänemark', 'Kopenhagen'], ['Tschechien', 'Prag'], ['Niederlande', 'Amsterdam'], ['Belgien', 'Brüssel']], 'Alle diese Länder liegen in Europa.'],
  deutschland: ['Welche Hauptstadt gehört zu welchem Bundesland?', [['Baden-Württemberg', 'Stuttgart'], ['Bayern', 'München'], ['Hessen', 'Wiesbaden'], ['Sachsen', 'Dresden'], ['Niedersachsen', 'Hannover'], ['Thüringen', 'Erfurt'], ['Nordrhein-Westfalen', 'Düsseldorf'], ['Saarland', 'Saarbrücken'], ['Rheinland-Pfalz', 'Mainz'], ['Schleswig-Holstein', 'Kiel'], ['Brandenburg', 'Potsdam'], ['Sachsen-Anhalt', 'Magdeburg'], ['Mecklenburg-Vorpommern', 'Schwerin']], 'In der Landeshauptstadt sitzt die Regierung des Bundeslands.'],
  landschaften: ['Was gehört zusammen?', [['Alpen', 'Hochgebirge'], ['Schwarzwald', 'Mittelgebirge'], ['Lava', 'Vulkan'], ['Deich', 'Schutz vor Sturmfluten'], ['Tropfstein', 'Höhle'], ['Lawine', 'Schnee'], ['Fjord', 'Tal voll Meerwasser'], ['Humus', 'fruchtbarer Boden']], 'Wasser, Eis und Kräfte aus der Erde formen die Landschaft.'],
  vokabeln: ['Welche Wörter bedeuten dasselbe?', [['church', 'Kirche'], ['kitchen', 'Küche'], ['chicken', 'Hähnchen'], ['wall', 'Wand'], ['wave', 'Welle'], ['shark', 'Hai'], ['become', 'werden'], ['get', 'bekommen'], ['gift', 'Geschenk'], ['poison', 'Gift'], ['spoon', 'Löffel'], ['fork', 'Gabel'], ['knife', 'Messer'], ['island', 'Insel'], ['cheap', 'billig'], ['expensive', 'teuer'], ['angry', 'wütend'], ['tired', 'müde'], ['thirsty', 'durstig'], ['weather', 'Wetter'], ['window', 'Fenster']], 'Manche Wörter klingen wie deutsche, bedeuten aber etwas anderes, zum Beispiel „gift“ und „become“.'],
  vergangenheit: ['Welche Vergangenheit gehört zu welchem Verb?', [['go', 'went'], ['see', 'saw'], ['eat', 'ate'], ['have', 'had'], ['buy', 'bought'], ['find', 'found'], ['run', 'ran'], ['take', 'took'], ['write', 'wrote'], ['swim', 'swam'], ['give', 'gave'], ['come', 'came']], 'Diese Verben sind unregelmäßig. Die Formen musst du auswendig lernen.'],
  bausteine_en: ['Welche Mehrzahl gehört zu welchem Wort?', [['child', 'children'], ['foot', 'feet'], ['tooth', 'teeth'], ['mouse', 'mice'], ['man', 'men'], ['woman', 'women'], ['box', 'boxes'], ['city', 'cities'], ['knife', 'knives'], ['dog', 'dogs']], 'Aus y wird oft -ies, aus fe wird -ves. Einige Wörter ändern den Vokal.'],
  fragen_en: ['Welche Antwort passt zu welcher Frage?', [['What’s your name?', 'I’m Tom.'], ['How old are you?', 'I’m eleven.'], ['Where are you from?', 'I’m from Germany.'], ['How are you?', 'I’m fine, thanks.'], ['What time is it?', 'It’s half past six.'], ['What colour is it?', 'It’s blue.'], ['What day is it today?', 'It’s Monday.'], ['Can you swim?', 'Yes, I can.'], ['Do you like fish?', 'Yes, I do.']], 'Das Fragewort verrät, was gesucht ist: where = wo, how old = wie alt.']
};
// FOLGEN: In die richtige Reihenfolge bringen. [Frage, Teile in richtiger Reihenfolge, Erklärung]
const SATZ_EN = 'Bau den englischen Satz.', SATZ_DE = 'Bau den Satz richtig zusammen.';
const FOLGEN = {
  satzarten: [[SATZ_DE, ['Wir warten,', 'weil', 'es', 'stürmt.'], 'Im Nebensatz steht das gebeugte Verb am Ende: weil es stürmt.'], [SATZ_DE, ['Ich weiß,', 'dass', 'Wale', 'singen.'], 'Nach dem Komma beginnt der Nebensatz mit „dass“. Das Verb steht am Ende.'],
    [SATZ_DE, ['Als', 'es', 'dunkel wurde,', 'tauchten', 'wir', 'auf.'], 'Der Nebensatz kann vorne stehen. Danach kommt sofort das Verb des Hauptsatzes.'], [SATZ_DE, ['Wir tauchen auf,', 'wenn', 'die Luft', 'knapp', 'wird.'], 'Im Nebensatz mit „wenn“ steht das gebeugte Verb ganz am Ende.']],
  zeit: [['Was war zuerst? Tippe von früher nach später.', ['Steinzeit', 'Antike', 'Mittelalter', 'Neuzeit'], 'Auf die Steinzeit folgen die Antike mit Griechen und Römern, dann das Mittelalter und die Neuzeit.'], ['Tippe von früher nach später.', ['500 v. Chr.', '100 v. Chr.', '100 n. Chr.', '800 n. Chr.'], 'Vor Christus zählt man rückwärts. 500 v. Chr. ist also länger her als 100 v. Chr.'],
    ['Was gab es zuerst? Tippe von früher nach später.', ['Faustkeil', 'Pyramiden', 'Ritterburg', 'Dampfmaschine'], 'Steinzeit, altes Ägypten, Mittelalter, Neuzeit.']],
  fische: [['Wie wächst ein Frosch heran?', ['Laich', 'Kaulquappe', 'Kaulquappe mit Beinen', 'Frosch'], 'Aus den Eiern schlüpfen Kaulquappen. Sie bekommen Beine und werden zum Frosch: Das ist die Metamorphose.']],
  roemer: [['Tippe von früher nach später.', ['Gründung Roms (Sage)', 'Cäsar wird ermordet', 'Augustus wird Kaiser', 'Ende des Weströmischen Reichs'], '753 v. Chr., 44 v. Chr., 27 v. Chr. und 476 n. Chr.']],
  karte: [['Fang mit Norden an und geh im Uhrzeigersinn.', ['Norden', 'Osten', 'Süden', 'Westen'], 'Merksatz: Nie ohne Seife waschen.']],
  deutschland: [['Tippe die Städte von Norden nach Süden.', ['Hamburg', 'Hannover', 'Frankfurt', 'München'], 'Hamburg liegt nahe der Küste, München nahe den Alpen.'], ['Fahr den Rhein hinunter bis zur Nordsee.', ['Bodensee', 'Mannheim', 'Köln', 'Nordsee'], 'Der Rhein fließt durch den Bodensee und dann nach Norden.']],
  gegenwart: [[SATZ_EN, ['The dog', 'is', 'running', 'now.'], 'Passiert es gerade, brauchst du is und die Form mit -ing.'], [SATZ_EN, ['He', 'does', 'not', 'like', 'fish.'], 'Verneinung: does not und danach das Verb ohne s.'], [SATZ_EN, ['Do', 'you', 'like', 'pizza?'], 'Die Frage beginnt mit „do“, dann kommt die Person.']],
  vergangenheit: [[SATZ_EN, ['I', 'did', 'not', 'see', 'the whale.'], 'Verneinung in der Vergangenheit: did not und danach die Grundform.'], [SATZ_EN, ['Did', 'you', 'go', 'to school?'], 'Fragen in der Vergangenheit beginnen mit „did“. Danach steht die Grundform.']],
  fragen_en: [[SATZ_EN, ['Where', 'do', 'you', 'live?'], 'Nach dem Fragewort kommt „do“, dann die Person, dann das Verb.'], [SATZ_EN, ['What time', 'do', 'you', 'get up?'], 'Nach dem Fragewort kommt „do“, dann die Person, dann das Verb.'], [SATZ_EN, ['Can', 'you', 'help', 'me?'], 'Die Frage beginnt mit „can“, dann kommt die Person.']]
};
