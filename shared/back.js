/* A small "All projects" link back to the hub. With a mouse it shows for a few seconds, then again when the pointer nears the
   top-left corner or on Esc. On touch screens it shows for a few seconds after the page opens, then gets out of the way.
   Based on start/hub/back.js. Produced by Jack Orville Rose Jr */
(() => {
  if (window.__jorjBack || window.top !== window.self) return; window.__jorjBack = 1;
  const href = new URL('../', document.currentScript.src).href;
  const make = () => {
    const a = document.createElement('a'), s = document.createElement('style');
    a.id = 'jorj-back'; a.href = href; a.textContent = 'All projects'; a.title = 'Back to the JORJ2026 hub';
    s.textContent = '#jorj-back{position:fixed;left:8px;top:8px;z-index:2147483600;padding:8px 13px;background:#f4b62c;color:#16243d;font:700 14px/1.2 system-ui,sans-serif;text-decoration:none;opacity:0;pointer-events:none;transition:opacity .2s}#jorj-back.on,#jorj-back:focus-visible{opacity:1;pointer-events:auto}@media(pointer:coarse){#jorj-back{top:auto;bottom:8px}}@media print{#jorj-back{display:none}}';
    document.head.append(s); document.body.append(a);
    let hold = 0; const show = ms => { hold = Date.now() + ms; a.classList.add('on'); setTimeout(() => { if (Date.now() >= hold) a.classList.remove('on'); }, ms + 20); };
    addEventListener('keydown', e => { if (e.key === 'Escape') show(5000); }, true);
    if (!matchMedia('(pointer:coarse)').matches) addEventListener('mousemove', e => { if (Date.now() >= hold) a.classList.toggle('on', e.clientX < 140 && e.clientY < 60); }, { passive: true });
    show(5000);
  };
  document.body ? make() : addEventListener('DOMContentLoaded', make);
})();
