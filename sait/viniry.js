// Сторінка «Вініри», правка 2
{
  const $ = (s, r = document) => r.querySelector(s), fine = matchMedia('(hover:hover)').matches;
  const seen = (el, f, t = .5) => new IntersectionObserver(x => x.forEach(i => f(i.isIntersecting)), { threshold: t }).observe(el);
  const mark = (list, k, attr) => list.forEach((x, i) => { x.classList.toggle('on', i === k); if (attr) (x.matches('button') ? x : $('button', x)).setAttribute(attr, i === k) });
  const pick = (btns, show, hover) => btns.forEach((b, i) => { b.addEventListener('click', () => show(i)); if (hover && fine) b.addEventListener('pointerenter', () => show(i)) });
  // 1. світло йде за прокруткою
  // p наздоганяє прокрутку плавно, навіть якщо екран перегорнувся одразу (вимкнена анімація в системі)
  { const w = $('.hw'), s = $('.v1'), l = $$('.sw2 p'); let r = 0, p = 0, v = 0, was = 0;
    const goal = () => Math.max(0, Math.min(1, (bar.offsetHeight - w.getBoundingClientRect().top) / s.offsetHeight));
    const set = () => { s.style.setProperty('--p', p.toFixed(4)); s.classList.toggle('lit', p > .74); l[0].classList.toggle('on', p < .4); l[1].classList.toggle('on', p > .5) };
    const run = n => { r = 0; const g = goal(), dt = Math.max(.004, Math.min(.034, (n - was) / 1000)); was = n; v += ((g - p) * 42 - v * 13) * dt; p = Math.max(0, Math.min(1, p + v * dt));
      if (Math.abs(g - p) < .001 && Math.abs(v) < .01) { p = g; v = 0; set() } else { set(); r = requestAnimationFrame(run) } };
    const kick = () => { if (!r) { was = performance.now(); r = requestAnimationFrame(run) } };
    addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); p = goal(); set() }
  // 2. об'ємний зуб
  { const s = $('.v2'), b = $$('.op button', s), t = window.Tooth3D($('canvas', s)); let k = 0;
    if (t) { window.tooth = t; seen(s, v => t.show(v), .25); pick(b, i => { if (i === k) return; k = i; mark(b, i, 'aria-pressed'); t.set(i === 1) }); $$('.tip button', s).forEach((x, i) => x.onclick = () => t.turn(i ? 1.05 : -1.05)) } }
  // 3. виміри
  { const s = $('.v3'), p = $$('.ms path'), t = $$('.ms text'), br = $$('.ms .br'), o = $$('.rd strong'), nm = $('.rd em'); let cur = [0, 0], raf = 0;
    const show = i => { mark(p, i); t.forEach((x, k) => x.classList.toggle('on', k === i)); br.forEach((x, k) => x.classList.toggle('on', k === i)); nm.textContent = p[i].dataset.n; const to = [+p[i].dataset.a, +p[i].dataset.b], from = [...cur], t0 = performance.now(); cancelAnimationFrame(raf);
      const f = n => { const q = RM ? 1 : Math.min(1, (n - t0) / 600), e = 1 - (1 - q) ** 3; cur = from.map((v, k) => v + (to[k] - v) * e); o.forEach((x, k) => x.textContent = Math.round(cur[k]) + '%'); if (q < 1) raf = requestAnimationFrame(f) }; raf = requestAnimationFrame(f) };
    p.forEach((x, i) => { x.addEventListener('click', () => show(i)); x.addEventListener('keydown', e => { if (e.key === 'Enter') show(i) }); if (fine) x.addEventListener('pointerenter', () => show(i)) }); let one = false; seen(s, v => { if (v && !one) { one = true; s.classList.add('go'); show(0) } }, .4) }
  // 4. заготовка
  { const s = $('.v4'), b = $$('.op button', s), x = $$('.bx', s), f = i => { mark(b, i, 'aria-pressed'); mark(x, i) }; pick(b, f, true); pick(x, f, true) }
  // 5. етапи
  { const l = $$('.st li'); pick($$('.st button'), i => mark(l, i, 'aria-expanded')) }
  // 7. відповіді
  { const q = $$('.q'), m = $$('.v7 .im img'); pick($$('.q button'), i => { m[i].loading = 'eager'; mark(q, i, 'aria-expanded'); mark(m, i) }) }
  // 8. схема зубів і форма (демо: нічого не надсилає)
  { const t = $$('.tt'), o = $('.pk .big'), f = $('.r form'), ok = $('.ok');
    const upd = () => { const a = t.filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.dataset.n); o.textContent = a.length ? a.join(', ') : o.dataset.e };
    t.forEach(x => x.onclick = () => { x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') !== 'true'); upd() }); upd();
    f.onsubmit = e => { e.preventDefault(); ok.hidden = false } }
  // 6. ліхтар
  { const l = $('.lamp'); let used = false, on = false, x = .5, y = .66, tx = x, ty = y, r = 0;
    const run = t => { r = 0; if (!on) return; if (!used) { tx = .5 + .3 * Math.sin(t / 2400); ty = .66 + .05 * Math.cos(t / 1500) }
      x += (tx - x) * .13; y += (ty - y) * .13; l.style.setProperty('--lx2', x * 100 + '%'); l.style.setProperty('--ly2', y * 100 + '%');
      if (!used || Math.abs(tx - x) + Math.abs(ty - y) > .0005) r = requestAnimationFrame(run) };
    const kick = () => { if (!r) r = requestAnimationFrame(run) };
    l.onpointermove = l.onpointerdown = e => { const q = l.getBoundingClientRect(); used = true; tx = (e.clientX - q.left) / q.width; ty = (e.clientY - q.top) / q.height; kick() };
    seen(l, v => { on = v; if (v && !RM) kick() }, .4) }
  // поділки в шапці
  { const g = $$('.seg a'), ob = new IntersectionObserver(x => x.forEach(i => { if (i.isIntersecting) g.forEach(a => a.classList.toggle('on', a.hash === '#' + i.target.id)) }), { rootMargin: '-50% 0px -49% 0px' }); $$('.fr-m').forEach(s => ob.observe(s)) }
}
