// головна: на комп'ютері клік по пункту відкриває сторінку, на телефоні пункт вибирає, а відкриває «Докладніше»
if (matchMedia('(hover:hover)').matches) document.querySelectorAll('.pick [data-h]').forEach(b => b.addEventListener('click', () => { location.href = b.dataset.h }));
// фото готуємо заздалегідь, по одному, щоб прокрутка не спотикалась
addEventListener('load', async () => {
  for (const i of document.querySelectorAll('main img')) { i.loading = 'eager'; await i.decode().catch(() => {}); await new Promise(r => setTimeout(r, 30)) }
});
