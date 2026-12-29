(() => {
  'use strict';

  // Os desenhos ficam disponíveis em sequência quando não há JavaScript.
  for (const group of document.querySelectorAll('.sheet-view')) {
    const sheets = [...group.querySelectorAll('.sheet')];
    const menu = document.createElement('div');
    menu.className = 'sheet-menu';
    menu.setAttribute('role', 'group');
    menu.setAttribute('aria-label', group.dataset.group);
    const compact = document.createElement('select');
    compact.className = 'sheet-select';
    compact.setAttribute('aria-label', group.dataset.group);
    compact.addEventListener('change', () => select(compact.selectedIndex));
    const options = sheets.map((sheet, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = sheet.dataset.label;
      compact.add(new Option(sheet.dataset.label, String(i)));
      sheet.id = 'prancha-' + (i + 1);
      button.setAttribute('aria-controls', sheet.id);
      button.addEventListener('click', () => select(i));
      menu.append(button);
      return button;
    });
    function select(active) {
      sheets.forEach((sheet, i) => {
        sheet.hidden = i !== active;
        options[i].setAttribute('aria-pressed', String(i === active));
      });
      compact.selectedIndex = active;
    }
    group.prepend(menu, compact);
    group.classList.add('enhanced');
    select(0);
  }

  const dialog = document.querySelector('.lightbox');
  if (!dialog?.showModal) return;

  const pictures = [...document.querySelectorAll('.picture')];
  const count = dialog.querySelector('.viewer-count');
  const caption = dialog.querySelector('.viewer-footer p');
  const stage = dialog.querySelector('.stage');
  const image = stage.querySelector('img');
  const zoom = dialog.querySelector('.zoom');
  const number = n => String(n).padStart(2, '0');
  let active = 0;

  function setZoom(enlarged) {
    stage.classList.toggle('zoomed', enlarged);
    zoom.setAttribute('aria-pressed', String(enlarged));
    zoom.setAttribute('aria-label', enlarged ? 'Reduzir imagem' : 'Aumentar imagem');
    stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
    stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
  }
  function show(index) {
    active = (index + pictures.length) % pictures.length;
    const link = pictures[active];
    const original = link.querySelector('img');
    image.alt = original.alt;
    image.width = Number(original.getAttribute('width'));
    image.height = Number(original.getAttribute('height'));
    image.src = link.href;
    count.textContent = number(active + 1) + ' / ' + number(pictures.length);
    caption.textContent = link.parentElement.querySelector('figcaption').textContent;
    setZoom(false);
  }
  pictures.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(index);
      dialog.showModal();
      document.documentElement.classList.add('viewing');
    });
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('viewing');
  });
  function toggleZoom() { setZoom(!stage.classList.contains('zoomed')); }
  zoom.addEventListener('click', toggleZoom);
  image.addEventListener('click', toggleZoom);
  dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
  dialog.querySelector('.previous').addEventListener('click', () => show(active - 1));
  dialog.querySelector('.next').addEventListener('click', () => show(active + 1));
  dialog.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(active + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });

  let start;
  stage.addEventListener('touchstart', event => {
    start = event.touches.length === 1 && !stage.classList.contains('zoomed') ? event.touches[0] : null;
  }, { passive: true });
  stage.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - start.clientY) * 1.7)) {
      show(active + (dx < 0 ? 1 : -1));
    }
    start = null;
  }, { passive: true });
})();
