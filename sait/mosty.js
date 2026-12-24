// Сторінка «Мости». Рух рахуємо самі: на частині комп'ютерів анімація системи вимкнена, а перехід тут і є змістом.
{
  const $ = (s, r = document) => r.querySelector(s);
  const mark = (l, k, at) => l.forEach((x, i) => { x.classList.toggle('on', i === k); if (at) x.setAttribute(at, i === k) });
  const cl = v => Math.max(0, Math.min(1, v));
  // прокрутка веде p від 0 до n-1, без стрибків; поза екраном нічого не рахуємо
  const lead = (w, s, n, set) => { const l = $$('.sl2', s); let r = 0, p = 0, was = 0, side = -1;
    const goal = () => Math.max(0, Math.min(n - 1, (bar.offsetHeight - w.getBoundingClientRect().top) / s.offsetHeight));
    const put = () => { const k = Math.round(p); if (k !== side) { side = k; l.forEach(x => mark([...x.children], k)) } set(p) };
    const run = t => { r = 0; const g = goal(), dt = Math.min(.1, (t - was) / 1000); was = t; p += (g - p) * (1 - Math.exp(-dt * 5)); if (Math.abs(g - p) < .001) p = g; put(); if (p !== g) r = requestAnimationFrame(run) };
    const kick = () => { if (!r && goal() !== p) { was = performance.now(); r = requestAnimationFrame(run) } };
    addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); p = goal(); put() };
  // міст опускається на опори й закриває балку, у кінці справжній знімок із мостом
  { const s = $('.mo1'), c = $('.moS', s), m = $('.m', s), z = $('.z', s), ez = v => v * v * (3 - 2 * v);
    lead($('#w1'), s, 2, p => { const q = ez(cl(p / .86)); m.style.transform = `translateY(${(q - 1) * 31}%)`; c.style.setProperty('--up', q); const f = cl((p - .84) / .14); z.style.opacity = f; m.style.opacity = f < 1 ? 1 : 0 }) }
  // спочатку весь міст, потім дві опори, потім три зуби між ними
  { const s = $('.mo2'), [a, o, t] = $$('.moB img', s), lo = $('.lo', s), lt = $('.lt', s);
    lead($('#w2'), s, 3, p => { const x = cl((p - .2) / .6), y = cl((p - 1.2) / .6); a.style.opacity = 1 - .72 * x; o.style.opacity = x * (1 - y); t.style.opacity = y; lo.style.setProperty('--k', x * (1 - y)); lt.style.setProperty('--k', y) }) }
  // жувальна поверхня: наближення до борозен
  { const s = $('.mo4'), g = $('.ph img', s); const h = $('.ph', s), b = $('.moP4', s), P = $$('.moP4 i', s);
    // точки стоять на своїх місцях знімка за будь-якого розміру вікна, при наближенні зникають
    const put = () => { const W = h.offsetWidth, H = h.offsetHeight, k = Math.max(W / 1600, H / 1380), tel = innerWidth <= 860, vuz = !tel && W / H < 1.04, x0 = (W - 1600 * k) * (vuz ? .08 : .3) + h.offsetLeft, y0 = (H - 1380 * k) / 2; s.classList.toggle('num', tel || vuz); g.style.objectPosition = vuz ? '8% 50%' : ''; P.forEach(i => { const x = i.dataset.x * 1600 * k; i.style.left = x0 + x + 'px'; i.style.top = y0 + i.dataset.y * 1380 * k + 'px'; i.style.setProperty('--l', x - .08 * 1600 * k + 'px') }) };
    put(); addEventListener('resize', put);
    lead($('#w4'), s, 2, p => { g.style.transform = `scale(${1 + p * .5})`; b.style.opacity = cl(1 - p * 4) }) }
  // схема зубів і форма (демо: нічого не надсилає)
  { const t = $$('.tt'), o = $('.pk .big'), f = $('.r form'), ok = $('.ok');
    const upd = () => { const on = t.filter(x => x.getAttribute('aria-pressed') === 'true'), R = [['верхня щелепа', '12'], ['нижня щелепа', '34']].map(([n, q]) => { const all = t.filter(x => q.includes(x.dataset.n[0])), a = on.filter(x => q.includes(x.dataset.n[0])); return a.length === all.length ? n : a.map(x => x.dataset.n).join(', ') }).filter(Boolean).join(', '); o.textContent = R === 'верхня щелепа, нижня щелепа' ? 'Верхня й нижня щелепа' : R ? R[0].toUpperCase() + R.slice(1) : o.dataset.e };
    t.forEach(x => x.onclick = () => { x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') !== 'true'); upd() }); upd(); f.onsubmit = e => { e.preventDefault(); ok.hidden = false } }
  // поділки в шапці
  { const g = $$('.seg a'), ob = new IntersectionObserver(x => x.forEach(i => { if (i.isIntersecting) g.forEach(a => a.classList.toggle('on', a.hash === '#' + i.target.id)) }), { rootMargin: '-50% 0px -49% 0px' }); $$('.fr-m').forEach(s => ob.observe(s)) }
  // фото наступних двох екранів готуємо заздалегідь, щоб прокрутка не спотикалась
  { const ob = new IntersectionObserver(x => x.forEach(i => { if (i.isIntersecting) { ob.unobserve(i.target); i.target.loading = 'eager'; i.target.decode().catch(() => {}) } }), { rootMargin: '0px 0px 200% 0px' }); $$('main img[loading=lazy]').forEach(i => ob.observe(i)) }
}
