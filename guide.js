(() => {
  const menu = document.querySelector('.hamburger');
  const links = document.querySelector('#links');
  const guide = document.querySelector('#manual-dialog');
  const reading = guide.querySelector('.reading');
  const preview = document.querySelector('#preview');
  const image = preview.querySelector('img');
  const expanded = () => menu.getAttribute('aria-expanded') === 'true';
  const closeMenu = () => menu.setAttribute('aria-expanded', 'false');

  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(!expanded())));
  links.addEventListener('click', closeMenu);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && expanded()) {
      closeMenu();
      menu.focus();
    }
  });
  document.documentElement.classList.add('ready');
  if (!guide.showModal) return;

  for (const dialog of [guide, preview]) {
    dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientY < box.top ||
          event.clientX > box.right || event.clientY > box.bottom) dialog.close();
    });
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-guide],a[data-photo]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    closeMenu();
    if (link.hasAttribute('data-guide')) {
      const article = document.getElementById(link.hash.slice(1)).cloneNode(true);
      article.removeAttribute('id');
      article.querySelector('h3').id = 'guide-title';
      reading.replaceChildren(article);
      guide.showModal();
      guide.scrollTop = 0;
    } else {
      const source = link.querySelector('img');
      image.src = source.currentSrc || source.src;
      image.alt = source.alt.replace(/を拡大$/, '');
      preview.showModal();
    }
  });
})();
