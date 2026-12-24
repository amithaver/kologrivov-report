// Сторінка «Коронки», версія 4. Рух рахуємо самі: на частині комп'ютерів анімація системи вимкнена, а перехід тут і є змістом.
{
  const $ = (s, r = document) => r.querySelector(s);
  const mark = (l, k, at) => l.forEach((x, i) => { x.classList.toggle('on', i === k); if (at) x.setAttribute(at, i === k) });
  // прокрутка веде --p від 0 до 1, без стрибків
  const lead = (w, s, set) => { let r = 0, p = 0, was = 0;
    const goal = () => Math.max(0, Math.min(1, (bar.offsetHeight - w.getBoundingClientRect().top) / s.offsetHeight));
    const put = () => { s.style.setProperty('--p', p.toFixed(4)); $$('.sl2', s).forEach(l => mark([...l.children], p > .5 ? 1 : 0)); if (set) set(p) };
    const run = n => { r = 0; const g = goal(), dt = Math.min(.05, (n - was) / 1000); was = n; p += (g - p) * (1 - Math.exp(-dt * 7)); if (Math.abs(g - p) < .001) p = g; put(); if (p !== g) r = requestAnimationFrame(run) };
    const kick = () => { if (!r) { was = performance.now(); r = requestAnimationFrame(run) } };
    addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); p = goal(); put() };
  lead($('#w1'), $('.h1'));
  { const s = $('.b4'); lead($('#w4'), s, p => s.style.setProperty('--a', p > .001 ? 0 : 1)) }
  // коронка: рядок або точка наближає місце, повторне натискання повертає ціле
  { const z = $('.zi'), b = $$('.z2 .op button'), d = $$('.zi .sp'); let k = -1, a = [1, 0, 0], id = 0;
    const f = i => { k = i === k ? -1 : i; mark(b, k, 'aria-pressed'); mark(d, k); const from = [...a], W = z.offsetWidth, H = z.offsetHeight, q = 1.9; let to = [1, 0, 0];
      if (k >= 0) to = [q, W / 2 - parseFloat(d[k].style.left) / 100 * W * q, H / 2 - parseFloat(d[k].style.top) / 100 * H * q];
      cancelAnimationFrame(id); const t0 = performance.now(), run = n => { const x = Math.max(0, Math.min(1, (n - t0) / 850)), e = x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2; a = from.map((v, j) => v + (to[j] - v) * e); z.style.transform = `translate(${a[1]}px,${a[2]}px) scale(${a[0]})`; z.style.setProperty('--z', a[0]); if (x < 1) id = requestAnimationFrame(run) }; id = requestAnimationFrame(run) };
    b.forEach((x, i) => x.onclick = () => f(i)); d.forEach((x, i) => x.onclick = () => f(i)); addEventListener('resize', () => { if (k >= 0) f(k) }) }
  // схема зубів і форма (демо: нічого не надсилає)
  { const t = $$('.tt'), o = $('.pk .big'), f = $('.r form'), ok = $('.ok'), upd = () => { const a = t.filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.dataset.n); o.textContent = a.length ? a.join(', ') : o.dataset.e };
    t.forEach(x => x.onclick = () => { x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') !== 'true'); upd() }); upd(); f.onsubmit = e => { e.preventDefault(); ok.hidden = false } }
  // поділки в шапці
  { const g = $$('.seg a'), ob = new IntersectionObserver(x => x.forEach(i => { if (i.isIntersecting) g.forEach(a => a.classList.toggle('on', a.hash === '#' + i.target.id)) }), { rootMargin: '-50% 0px -49% 0px' }); $$('.fr-m').forEach(s => ob.observe(s)) }
}
