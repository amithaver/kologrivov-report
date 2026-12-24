// Сторінка «Лабораторія». Рух рахуємо самі: на частині комп'ютерів анімація системи вимкнена, а перехід тут і є змістом.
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
  // стрічка їде вбік: друк, фрезерування, кераміка, піч, готова робота
  { const s = $('.lb2'), f = $$('.lent figure'); lead($('#w2'), s, 3, p => { s.style.setProperty('--x', p.toFixed(4)); f.forEach((x, i) => x.classList.toggle('off', i < p - .4 || i > p + 2.4)) }) }
  // цифрова сітка переходить у гіпсову модель, посередині гібрид
  { const s = $('.lb5'), l = $$('.pr li'); let k = -1; lead($('#w5'), s, 3, p => { s.style.setProperty('--c', (p < 1 ? 13 + 37.5 * p : 50.5 + 37.5 * (p - 1)).toFixed(2) + '%'); const n = Math.round(p); if (n !== k) mark(l, k = n) }) }
  // відео грає лише на екрані
  { const ob = new IntersectionObserver(x => x.forEach(i => { const v = i.target; if (i.isIntersecting) { v.play().then(() => v.classList.add('on')).catch(() => {}) } else v.pause() }), { threshold: .15 }); $$('.vd video').forEach(v => ob.observe(v)) }
  // схема зубів і форма (демо: нічого не надсилає)
  { const t = $$('.tt'), o = $('.pk .big'), f = $('.r form'), ok = $('.ok');
    const upd = () => { const on = t.filter(x => x.getAttribute('aria-pressed') === 'true'), R = [['верхня щелепа', '12'], ['нижня щелепа', '34']].map(([n, q]) => { const all = t.filter(x => q.includes(x.dataset.n[0])), a = on.filter(x => q.includes(x.dataset.n[0])); return a.length === all.length ? n : a.map(x => x.dataset.n).join(', ') }).filter(Boolean).join(', '); o.textContent = R === 'верхня щелепа, нижня щелепа' ? 'Верхня й нижня щелепа' : R ? R[0].toUpperCase() + R.slice(1) : o.dataset.e };
    t.forEach(x => x.onclick = () => { x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') !== 'true'); upd() }); upd(); f.onsubmit = e => { e.preventDefault(); ok.hidden = false } }
  // поділки в шапці
  { const g = $$('.seg a'), ob = new IntersectionObserver(x => x.forEach(i => { if (i.isIntersecting) g.forEach(a => a.classList.toggle('on', a.hash === '#' + i.target.id)) }), { rootMargin: '-50% 0px -49% 0px' }); $$('.fr-m').forEach(s => ob.observe(s)) }
  // фото наступних двох екранів готуємо заздалегідь, щоб прокрутка не спотикалась
  { const ob = new IntersectionObserver(x => x.forEach(i => { if (i.isIntersecting) { ob.unobserve(i.target); i.target.loading = 'eager'; i.target.decode().catch(() => {}) } }), { rootMargin: '0px 0px 200% 0px' }); $$('main img[loading=lazy]').forEach(i => ob.observe(i)) }
}
