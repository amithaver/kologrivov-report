// Сторінка «Тотальні реабілітації». Рух рахуємо самі: на частині комп'ютерів анімація системи вимкнена, а перехід тут і є змістом.
{
  const $ = (s, r = document) => r.querySelector(s);
  const mark = (l, k, at) => l.forEach((x, i) => { x.classList.toggle('on', i === k); if (at) x.setAttribute(at, i === k) });
  // прокрутка веде --p від 0 до 1, без стрибків; поза екраном нічого не рахуємо
  const lead = (w, s, set) => { const l = $$('.sl2', s); let r = 0, p = 0, was = 0, side = -1;
    const goal = () => Math.max(0, Math.min(1, (bar.offsetHeight - w.getBoundingClientRect().top) / s.offsetHeight));
    const put = () => { s.style.setProperty('--p', p.toFixed(4)); const k = p > .5 ? 1 : 0; if (k !== side) { side = k; l.forEach(x => mark([...x.children], k)) } if (set) set(p) };
    const run = n => { r = 0; const g = goal(), dt = Math.min(.1, (n - was) / 1000); was = n; p += (g - p) * (1 - Math.exp(-dt * 6)); if (Math.abs(g - p) < .001) p = g; put(); if (p !== g) r = requestAnimationFrame(run) };
    const kick = () => { if (!r && goal() !== p) { was = performance.now(); r = requestAnimationFrame(run) } };
    addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); p = goal(); put() };
  lead($('#w3'), $('.t3'));
  { const s = $('.t6'); lead($('#w6'), s, p => s.style.setProperty('--l', p > .002 && p < .998 ? 1 : 0)) }
  // перший екран: робота м'яко стає на місце
  $('.t1>img').animate([{ transform: 'scale(1.07)' }, { transform: 'none' }], { duration: 1500, easing: 'cubic-bezier(.2,.7,.1,1)' });
  // фото з точками: рядок або точка наближає місце, повторне натискання повертає ціле
  $$('.zi').forEach(z => { const s = z.closest('section'), b = $$('.op button', s), d = $$('.sp', z), q = +z.dataset.z; let k = -1, a = [1, 0, 0], id = 0;
    const f = i => { k = i === k ? -1 : i; mark(b, k, 'aria-pressed'); mark(d, k); const from = [...a], W = z.offsetWidth, H = z.offsetHeight, P = z.parentElement, mx = Math.max(0, (W - P.offsetWidth) / 2), my = Math.max(0, (H - P.offsetHeight) / 2); let to = [1, 0, 0];
      const lim = (v, S, m) => Math.max(S - m - S * q, Math.min(m, v)); // край фото не заходить у кадр
      if (k >= 0) to = [q, lim(W / 2 - parseFloat(d[k].style.left) / 100 * W * q, W, mx), lim(H / 2 - parseFloat(d[k].style.top) / 100 * H * q, H, my)];
      cancelAnimationFrame(id); const t0 = performance.now(), run = n => { const x = Math.max(0, Math.min(1, (n - t0) / 850)), e = x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2; a = from.map((v, j) => v + (to[j] - v) * e); z.style.transform = `translate(${a[1]}px,${a[2]}px) scale(${a[0]})`; z.style.setProperty('--z', a[0]); if (x < 1) id = requestAnimationFrame(run) }; id = requestAnimationFrame(run) };
    b.forEach((x, i) => x.onclick = () => f(i)); d.forEach((x, i) => x.onclick = () => f(i)); addEventListener('resize', () => { if (k >= 0) { const i = k; k = -1; f(i) } }) });
  // схема зубів і форма (демо: нічого не надсилає)
  { const t = $$('.tt'), o = $('.pk .big'), f = $('.r form'), ok = $('.ok');
    const upd = () => { const on = t.filter(x => x.getAttribute('aria-pressed') === 'true'), R = [['верхня щелепа', '12'], ['нижня щелепа', '34']].map(([n, q]) => { const all = t.filter(x => q.includes(x.dataset.n[0])), a = on.filter(x => q.includes(x.dataset.n[0])); return a.length === all.length ? n : a.map(x => x.dataset.n).join(', ') }).filter(Boolean).join(', '); o.textContent = R === 'верхня щелепа, нижня щелепа' ? 'Верхня й нижня щелепа' : R ? R[0].toUpperCase() + R.slice(1) : o.dataset.e };
    t.forEach(x => x.onclick = () => { x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') !== 'true'); upd() }); upd(); f.onsubmit = e => { e.preventDefault(); ok.hidden = false } }
  // поділки в шапці
  { const g = $$('.seg a'), ob = new IntersectionObserver(x => x.forEach(i => { if (i.isIntersecting) g.forEach(a => a.classList.toggle('on', a.hash === '#' + i.target.id)) }), { rootMargin: '-50% 0px -49% 0px' }); $$('.fr-m').forEach(s => ob.observe(s)) }
  // фото наступних двох екранів готуємо заздалегідь, щоб прокрутка не спотикалась
  { const ob = new IntersectionObserver(x => x.forEach(i => { if (i.isIntersecting) { ob.unobserve(i.target); i.target.loading = 'eager'; i.target.decode().catch(() => {}) } }), { rootMargin: '0px 0px 200% 0px' }); $$('main img[loading=lazy]').forEach(i => ob.observe(i)) }
}
