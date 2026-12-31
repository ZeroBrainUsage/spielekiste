// Zeigt, ob das Spiel schon auf dem Gerät gespeichert ist, und holt neue Fassungen, wenn gerade niemand spielt.
(() => {
  const start = document.getElementById('hub'), blatt = document.getElementById('blatt'), NAME = 'Die Spielekiste Beta', MERK = 'kiste-beta-gezeigt';
  if (!('serviceWorker' in navigator) || !window.caches) return;
  const sw = navigator.serviceWorker, app = navigator.standalone === true || matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches;
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1, nurSafari = apple && !app;
  const gezeigt = () => { try { return localStorage.getItem(MERK); } catch { return null; } };
  const zettel = document.createElement('div'); zettel.id = 'offline'; zettel.hidden = true; zettel.setAttribute('role', 'status'); zettel.innerHTML = '<p></p><button>OK</button>'; start.append(zettel);
  const zeile = document.createElement('p'); zeile.id = 'offlineZeile'; start.querySelector('footer').append(zeile);
  function zeige(art, text, kurz) { zettel.className = art; zettel.firstChild.textContent = text; zettel.lastChild.hidden = art === 'laedt'; zettel.hidden = false; zeile.textContent = kurz; }
  zettel.lastChild.addEventListener('click', () => { if (zettel.className === 'gut') try { localStorage.setItem(MERK, nurSafari ? 'safari' : 'ja'); } catch {} zettel.hidden = true; });
  const fertig = () => {
    const kurz = nurSafari ? 'Ohne Internet: über „Zum Home-Bildschirm“.' : '✓ Gespeichert, läuft ohne Internet.'; zeile.textContent = kurz;
    if (gezeigt() === (nurSafari ? 'safari' : 'ja')) { zettel.hidden = true; return; }
    zeige('gut', nurSafari ? `Für das Spielen ohne Internet fehlt noch ein Schritt: Tipp unten auf „Teilen“, dann auf „Zum Home-Bildschirm“. Öffne das Spiel danach einmal über das neue Symbol, solange das Internet noch da ist.` : `Fertig gespeichert! ${NAME} läuft jetzt auch ohne Internet.`, kurz);
  };
  const schief = () => zeige('schlecht', 'Noch nicht gespeichert. Prüf die Internetverbindung und öffne das Spiel noch einmal.', 'Noch nicht für ohne Internet gespeichert.');
  const frage = w => new Promise(ja => { const k = new MessageChannel(); k.port1.onmessage = e => ja(e.data); w.postMessage('pruefen', [k.port2]); setTimeout(() => ja(false), 60000); });
  let reg = null, neuLaden = false, laeuft = false, zuletzt = 0;
  sw.addEventListener('controllerchange', () => { if (neuLaden) location.reload(); });
  function wechsel() { // neue Fassung liegt bereit: nur auf der Startseite umschalten, nie mitten im Spiel
    if (!reg || !reg.waiting || neuLaden || start.hidden || !blatt.hidden) return; neuLaden = true; reg.waiting.postMessage('neu');
  }
  async function los() {
    if (laeuft) return; laeuft = true;
    try {
      reg = await sw.register('sw.js', { updateViaCache: 'none' }); zuletzt = Date.now();
      if (!reg.active) { zeige('laedt', 'Das Spiel wird gespeichert. Lass das Internet noch kurz an …', 'Wird gespeichert …');
        const w = reg.installing || reg.waiting; await new Promise((ja, nein) => { const s = () => { if (w.state === 'activated') ja(); if (w.state === 'redundant') nein(); }; w.addEventListener('statechange', s); s(); }); }
      if (await frage(reg.active)) fertig(); else schief();
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    } catch { schief(); }
    laeuft = false; wechsel();
  }
  los(); setInterval(wechsel, 3000);
  addEventListener('online', () => { if (zettel.className === 'schlecht') los(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && reg && Date.now() - zuletzt > 600000) { zuletzt = Date.now(); reg.update().catch(() => {}); } });
})();
