// Speichert das ganze Spiel auf dem Gerät, damit es ohne Internet läuft. Wird beim Bauen der Seite ausgefüllt.
// DATEIEN: Pfad und Prüfsumme. Ändert sich eine Datei, ändert sich dieses Skript, und der Browser holt die neue Fassung.
const TEIL = 'kiste-beta-', FASSUNG = '2e90131f17', DATEIEN = {"./": "714465d73acca6eb", "app.webmanifest": "a2397abe63ee112b", "aqua.js": "40e1bde8dccd02b4", "beta.js": "e46741f83d9d7af5", "eltern.js": "2ec814bcdceb38cf", "hub.js": "b19786277b665c4f", "klang.js": "1916893155ff31e7", "krimi.js": "eea64f8b53f99f82", "lernstoff.js": "0a405b823b03c494", "offline.js": "4207f5cb4acb4967", "statistik.js": "07596e8615916f6d", "sudoku.js": "0c12b07c5552d690", "symbol-180.png": "ae5405e4124c6b39", "symbol-512.png": "9e46b45801d6ce35", "uebungen.js": "f82dcda47057cc07", "wal1.mp3": "0bbbdad4d7adfd9f", "wal2.mp3": "5b9b58f07bbd351f", "wal3.mp3": "b35229c94ecd344d", "../schrift/barlow-500.woff2": "0d7513795eaf8fda", "../schrift/barlow-600.woff2": "f158417e9207b536", "../schrift/barlow-700.woff2": "fb958c8c20a05552", "../schrift/schrift.css": "5f299c0f0f49cfa4"}, LAGER = TEIL + FASSUNG, FREMD = "";
const adresse = pfad => new URL(pfad, self.registration.scope).href;
async function fuelle() { // holt alles, was im Lager noch fehlt, und prüft, dass jede Datei zu dieser Fassung gehört
  const lager = await caches.open(LAGER);
  await Promise.all(Object.entries(DATEIEN).map(async ([pfad, summe]) => {
    if (await lager.match(adresse(pfad))) return;
    const a = await fetch(adresse(pfad), { cache: 'reload' }); if (!a.ok) throw new Error(pfad);
    const inhalt = await a.arrayBuffer(), h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', inhalt))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
    if (h !== summe) throw new Error('andere Fassung: ' + pfad);
    await lager.put(adresse(pfad), new Response(inhalt, { headers: { 'Content-Type': a.headers.get('Content-Type') || 'application/octet-stream', 'Content-Length': inhalt.byteLength } }));
  }));
}
self.addEventListener('install', e => e.waitUntil(fuelle()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const n of await caches.keys()) if (n.startsWith(TEIL) && n !== LAGER) await caches.delete(n); await self.clients.claim(); })()));
self.addEventListener('message', e => {
  if (e.data === 'neu') self.skipWaiting();
  if (e.data === 'pruefen') e.waitUntil(fuelle().then(() => true, () => false).then(gut => e.ports[0].postMessage(gut)));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), wurzel = self.registration.scope; if (e.request.method !== 'GET') return;
  let ziel = u.origin + u.pathname; if (FREMD && ziel.startsWith(wurzel + FREMD)) return; if (ziel === wurzel + 'index.html') ziel = wurzel;
  if (!Object.keys(DATEIEN).some(p => adresse(p) === ziel)) return;
  e.respondWith((async () => {
    const a = await (await caches.open(LAGER)).match(ziel); if (!a) return fetch(e.request);
    const teil = /^bytes=(\d*)-(\d*)$/.exec(e.request.headers.get('range') || ''); if (!teil || !teil[1] && !teil[2]) return a;
    const b = await a.arrayBuffer(), n = b.byteLength, von = teil[1] ? +teil[1] : Math.max(0, n - teil[2]), bis = teil[1] && teil[2] ? Math.min(+teil[2], n - 1) : n - 1; // Safari fragt Töne gern in Stücken an
    if (von > bis) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
    return new Response(b.slice(von, bis + 1), { status: 206, headers: { 'Content-Type': a.headers.get('Content-Type'), 'Content-Range': `bytes ${von}-${bis}/${n}`, 'Content-Length': bis - von + 1, 'Accept-Ranges': 'bytes' } });
  })());
});
