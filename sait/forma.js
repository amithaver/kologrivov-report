{ const $ = (s, r = document) => r.querySelector(s);
  { const t = $$('.tt'), o = $('.pk .big'), f = $('.r form'), ok = $('.ok');
    const upd = () => { const on = t.filter(x => x.getAttribute('aria-pressed') === 'true'), R = [['верхня щелепа', '12'], ['нижня щелепа', '34']].map(([n, q]) => { const all = t.filter(x => q.includes(x.dataset.n[0])), a = on.filter(x => q.includes(x.dataset.n[0])); return a.length === all.length ? n : a.map(x => x.dataset.n).join(', ') }).filter(Boolean).join(', '); o.textContent = R === 'верхня щелепа, нижня щелепа' ? 'Верхня й нижня щелепа' : R ? R[0].toUpperCase() + R.slice(1) : o.dataset.e };
    t.forEach(x => x.onclick = () => { x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') !== 'true'); upd() }); upd(); f.onsubmit = e => { e.preventDefault(); ok.hidden = false } }
}
