// Nur in der Beta: Kennzeichnung und Schalter zum Testen. Die Spielekiste selbst bekommt diese Datei nie.
(() => {
  const SCHALTER = 'tiefgang-beta-alles-offen', an = () => { try { return localStorage.getItem(SCHALTER) === 'true'; } catch { return false; } };
  const b = document.createElement('button'); b.id = 'allesOffen'; b.setAttribute('aria-pressed', an()); b.textContent = an() ? 'Alles offen: an' : 'Alles offen: aus';
  b.addEventListener('click', () => { try { an() ? localStorage.removeItem(SCHALTER) : localStorage.setItem(SCHALTER, 'true'); } catch {} location.reload(); });
  document.getElementById('standHub').after(b);
})();
