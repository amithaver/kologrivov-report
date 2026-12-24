// фото готуємо заздалегідь, по одному, щоб прокрутка не спотикалась
addEventListener('load', async () => {
  for (const i of document.querySelectorAll('main img')) { i.loading = 'eager'; await i.decode().catch(() => {}); await new Promise(r => setTimeout(r, 30)) }
});
