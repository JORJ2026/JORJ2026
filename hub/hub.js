/* Points the big picture at the project you hover or tab to. The arrow keys move through the list. */
(() => {
  const links = [...document.querySelectorAll('#list a')], stage = document.getElementById('stage');
  const img = stage.querySelector('img'), name = stage.querySelector('strong'), desc = stage.querySelector('.d'), key = document.getElementById('k');
  const show = a => {
    links.forEach(x => x.classList.toggle('on', x === a));
    stage.href = a.href; img.src = a.querySelector('img').src; key.textContent = a.dataset.k;
    name.textContent = a.querySelector('b').textContent; desc.textContent = a.querySelector('span').textContent;
  };
  links.forEach(a => { a.addEventListener('mouseenter', () => show(a)); a.addEventListener('focus', () => show(a)); a.addEventListener('click', () => { try { localStorage.setItem('jorj-hub-last', a.dataset.k); } catch (e) { } }); });
  let last = null; try { last = localStorage.getItem('jorj-hub-last'); } catch (e) { }
  show(links.find(a => a.dataset.k === last) || links.find(a => a.dataset.k === 'c1'));
  document.addEventListener('keydown', e => {
    const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d || e.altKey || e.ctrlKey || e.metaKey) return;
    const i = links.findIndex(x => x.classList.contains('on')), at = links.indexOf(document.activeElement);
    e.preventDefault(); links[((at < 0 ? i - (d > 0 ? 1 : 0) : at) + d + links.length) % links.length].focus();
  });
})();
