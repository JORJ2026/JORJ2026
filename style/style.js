/* Film Styles: browse the guides, read one, copy it. STYLES comes from catalog.js: [slug, name, Chinese name, category, line, uses, film, has poster]. */
(() => {
  const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const L = window.STYLES.map(s => ({ id: s[0], en: s[1], cn: s[2], cat: s[3], line: s[4], uses: s[5], film: s[6], pic: s[7], hay: [s[0], s[1], s[2], s[3], s[4], s[5]].join(' ').toLowerCase() }));
  const cats = [...new Set(L.map(s => s.cat))].sort(); $('cat').insertAdjacentHTML('beforeend', cats.map(c => `<option>${esc(c)}</option>`).join(''));
  const draw = () => {
    const w = $('q').value.toLowerCase().trim().split(/\s+/).filter(Boolean), c = $('cat').value, m = L.filter(s => (!c || s.cat === c) && w.every(x => s.hay.includes(x)));
    $('count').textContent = m.length ? `${m.length.toLocaleString('en-US')} ${m.length === 1 ? 'style' : 'styles'}` : 'No style matches. Try one word, or choose All 25.';
    $('pics').innerHTML = m.filter(s => s.pic).map(s => `<li><a href="#${s.id}"><img src="cards/${s.id}-poster.webp" alt="" width="420" height="240" loading="lazy"><b>${esc(s.en)}</b><span>${esc(s.cat)}</span></a></li>`).join('');
    $('more').innerHTML = cats.map(k => { const g = m.filter(s => !s.pic && s.cat === k); return g.length ? `<section><h2>${esc(k)}</h2><ul>${g.map(s => `<li><a href="#${s.id}">${esc(s.en)}</a></li>`).join('')}</ul></section>` : ''; }).join('');
  };
  // a small Markdown reader, enough for these guides
  const inl = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (a, t, u) => /^https?:/.test(u) ? `<a href="${u}" rel="noopener">${t}</a>` : t);
  const md = src => {
    const o = [], x = src.replace(/<!--[\s\S]*?-->/g, '').split(/\r?\n/); let i = 0;
    while (i < x.length) {
      const l = x[i]; let m;
      if (!l.trim()) { i++; continue; }
      if (/^```/.test(l)) { const b = []; i++; while (i < x.length && !/^```/.test(x[i])) b.push(x[i++]); i++; o.push(`<pre><code>${esc(b.join('\n'))}</code></pre>`); continue; }
      if ((m = l.match(/^(#{1,4})\s+(.*)/))) { o.push(`<h${m[1].length}>${inl(m[2])}</h${m[1].length}>`); i++; continue; }
      if (/^---+\s*$/.test(l)) { o.push('<hr>'); i++; continue; }
      if (/^>/.test(l)) { const b = []; while (i < x.length && /^>/.test(x[i])) b.push(x[i++].replace(/^>\s?/, '')); o.push(`<blockquote><p>${inl(b.join(' '))}</p></blockquote>`); continue; }
      if (/^\|/.test(l)) { const b = []; while (i < x.length && /^\|/.test(x[i])) b.push(x[i++].trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim())); const h = b[1] && b[1].every(c => /^:?-+:?$/.test(c)); o.push('<div class="t"><table>' + b.filter((r, k) => !(h && k === 1)).map((r, k) => '<tr>' + r.map(c => h && !k ? `<th>${inl(c)}</th>` : `<td>${inl(c)}</td>`).join('') + '</tr>').join('') + '</table></div>'); continue; }
      if ((m = l.match(/^\s*([-*]|\d+\.)\s+/))) { const t = /\d/.test(m[1]) ? 'ol' : 'ul', b = []; while (i < x.length && x[i].trim()) { const n = x[i].match(/^\s*(?:[-*]|\d+\.)\s+(.*)/); if (n) b.push(n[1]); else if (/^(#|>|\||```)/.test(x[i])) break; else b[b.length - 1] += ' ' + x[i].trim(); i++; } o.push(`<${t}>${b.map(c => `<li>${inl(c)}</li>`).join('')}</${t}>`); continue; }
      const b = []; while (i < x.length && x[i].trim() && !/^(#{1,4}\s|>|\||```|\s*[-*]\s|\s*\d+\.\s)/.test(x[i])) b.push(x[i++]); if (!b.length) b.push(x[i++]); o.push(`<p>${inl(b.join(' '))}</p>`);
    }
    return o.join('\n');
  };
  let y = 0, title = document.title;
  const open = async () => {
    const id = decodeURIComponent(location.hash.slice(1)), s = L.find(k => k.id === id), r = $('read');
    if (!s) { if (!r.hidden) { r.hidden = true; $('browse').hidden = false; document.title = title; scrollTo(0, y); } return; }
    if (r.hidden) y = scrollY; $('browse').hidden = true; r.hidden = false; document.title = `${s.en}: Film Styles`;
    r.innerHTML = `<div class="bar"><button id="b">Back to all styles</button><button id="c" class="main">Copy this guide</button>${s.pic ? '<button id="g" aria-pressed="true">Guide</button><button id="d" aria-pressed="false">How the demo was made</button>' : ''}</div><h1>${esc(s.en)}</h1><p class="line">${esc(s.line)}</p>${s.uses ? `<p>Good for: ${esc(s.uses)}</p>` : ''}${s.pic ? `<img class="poster" src="styles/${s.id}/poster.jpg" alt="Poster frame from ${esc(s.film || s.en)}">` : ''}<div class="md" id="md">Loading the guide…</div>`;
    scrollTo(0, 0); let text = '';
    const load = async f => { try { const q = await fetch(`styles/${s.id}/${f}`); if (!q.ok) throw 0; text = await q.text(); $('md').innerHTML = md(text.replace(/^# .*\n/, '')); } catch (e) { $('md').textContent = 'The guide could not be loaded. Check your connection, then open it again.'; } };
    $('b').onclick = () => { if (history.length > 1 && y >= 0 && window.__in) history.back(); else location.hash = ''; };
    $('c').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; } catch (x) { b.textContent = 'Copying is blocked here. Select the text instead'; } setTimeout(() => { b.textContent = 'Copy this guide'; }, 2200); };
    if (s.pic) { const tab = (a, b, f) => { $(a).onclick = () => { $(a).ariaPressed = 'true'; $(b).ariaPressed = 'false'; load(f); }; }; tab('g', 'd', 'STYLE.md'); tab('d', 'g', 'DEMO.md'); }
    load('STYLE.md');
  };
  addEventListener('hashchange', () => { window.__in = 1; open(); }); $('q').oninput = $('cat').onchange = draw; draw(); open();
})();
