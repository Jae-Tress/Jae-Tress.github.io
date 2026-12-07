// The puck is a switch: click to turn the light off, click again to power it up with a flicker.
(() => {
  const body = document.body;
  const puck = document.getElementById('puck');
  const mirror = document.getElementById('mirror');
  const remember = body.dataset.remember === 'true';
  const KEY = 'jt-light';

  const store = {
    get() { try { return localStorage.getItem(KEY); } catch { return null; } },
    set(v) { try { localStorage.setItem(KEY, v); } catch {} }
  };

  if (remember && store.get() === 'off') body.classList.add('off');

  // Reflection: a live copy of the lit puck, without ids so references stay unique.
  if (puck && mirror) {
    const copy = puck.querySelector('svg').cloneNode(true);
    copy.removeAttribute('id');
    copy.querySelectorAll('defs').forEach(d => d.remove());
    copy.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
    mirror.replaceChildren(copy);
  }

  const label = () => {
    const on = !body.classList.contains('off');
    puck.setAttribute('aria-pressed', String(on));
    puck.setAttribute('aria-label', on ? 'Light switch, on' : 'Light switch, off');
  };

  if (!puck) return;
  label();
  puck.addEventListener('click', () => {
    const turningOn = body.classList.contains('off');
    body.classList.toggle('off', !turningOn);
    if (turningOn) {
      body.classList.remove('powering');
      void body.offsetWidth;
      body.classList.add('powering');
      setTimeout(() => body.classList.remove('powering'), 450);
    }
    if (remember) store.set(turningOn ? 'on' : 'off');
    label();
  });
})();

(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
