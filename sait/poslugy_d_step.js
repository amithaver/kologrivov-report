// Сторінка «Послуги»: один рух колеса або клавіша = один екран, рівно по кадру
{
  const fr = $$('.fr-m'), dlg = document.querySelector('.dr');
  const H = () => bar.offsetHeight;
  let lock = 0, last = 0, prev = 0, sum = 0;
  const at = () => {
    let k = 0, m = 1e9;
    fr.forEach((s, i) => { const d = Math.abs(s.getBoundingClientRect().top - H()); if (d < m) { m = d; k = i } });
    return k;
  };
  // якщо екран нижчий за вміст (дуже мале вікно), лишаємо звичайну прокрутку
  const free = () => (dlg && dlg.open) || innerWidth <= 860 || fr[at()].offsetHeight > innerHeight - H() + 3;
  const step = d => {
    const k = at(), n = Math.max(0, Math.min(fr.length - 1, k + d));
    lock = performance.now() + (RM ? 200 : 750);
    if (n !== k) scrollTo({ top: scrollY + fr[n].getBoundingClientRect().top - H(), behavior: RM ? 'instant' : 'smooth' });
  };
  addEventListener('wheel', e => {
    if (e.ctrlKey || free() || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    const t = performance.now(), a = Math.abs(e.deltaY), fresh = t - last > 140 || a > prev * 1.6 + 4;
    last = t; prev = a;
    if (t < lock) { sum = 0; return }
    if (!fresh && !sum) return; // інерція тачпада не гортає далі
    sum += e.deltaY;
    if (Math.abs(sum) > 24) { const d = Math.sign(sum); sum = 0; step(d) }
  }, { passive: false });
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.altKey || e.metaKey || free() || e.target.matches('input')) return;
    let d = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key] || 0;
    if (e.key === ' ' && !e.target.closest('button,a')) d = e.shiftKey ? -1 : 1;
    if (!d) return;
    e.preventDefault();
    if (performance.now() >= lock) step(d);
  });
}
