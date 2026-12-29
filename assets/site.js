(() => {
  'use strict';

  const header = document.querySelector('.masthead');
  const menuButton = header.querySelector('.menu-toggle');
  const navigation = header.querySelector('.navigation');
  const hero = document.querySelector('.hero');
  const narrow = window.matchMedia('(max-width: 820px)');
  const isOpen = () => menuButton.getAttribute('aria-expanded') === 'true';
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));

  function showMenu(open) {
    document.body.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }

  menuButton.addEventListener('click', () => {
    showMenu(!isOpen());
    if (isOpen()) navigation.querySelector('a').focus({ preventScroll: true });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return;
    showMenu(false);
    menuButton.focus({ preventScroll: true });
  });
  document.addEventListener('click', (event) => {
    if (isOpen() && (!header.contains(event.target) || event.target.closest('a'))) showMenu(false);
  });
  header.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) showMenu(false);
  });
  narrow.addEventListener('change', () => showMenu(false));

  for (const entry of document.querySelectorAll('.service-list details')) {
    entry.addEventListener('toggle', () => {
      if (!entry.open) return;
      document.querySelectorAll('.service-list details[open]').forEach((other) => {
        if (other !== entry) other.open = false;
      });
    });
  }

  if (!hero) return;

  const sections = Array.from(navigation.querySelectorAll('a'), link => ({
    link, section: document.querySelector(link.hash)
  }));

  function setHeader() {
    header.classList.toggle('over-image', window.scrollY < 32);
    const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const at = bottom ? sections.at(-1) : sections.filter(({section}) =>
      section.getBoundingClientRect().top <= window.innerHeight * .33
    ).pop();
    sections.forEach(({link}) => {
      if (link === at?.link) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  setHeader();
  window.addEventListener('scroll', setHeader, { passive: true });
  window.addEventListener('resize', setHeader);

  // Os destaques mudam apenas a pedido de quem navega.
  const controls = hero.querySelector('.slide-controls');
  const images = [...hero.querySelectorAll('.hero-image')];
  const credits = [...hero.querySelectorAll('.slide-link')];
  const current = hero.querySelector('#atual');
  const count = controls.querySelector('.count');
  let index = 0;
  function changeSlide(step) {
    index = (index + step + images.length) % images.length;
    images.forEach((image, item) => {
      image.classList.toggle('current', item === index);
      image.setAttribute('aria-hidden', String(item !== index));
      credits[item].hidden = item !== index;
    });
    current.textContent = String(index + 1).padStart(2, '0');
    count.style.setProperty('--slide-index', index);
  }
  controls.hidden = false;
  controls.querySelector('.previous').addEventListener('click', () => changeSlide(-1));
  controls.querySelector('.next').addEventListener('click', () => changeSlide(1));
  hero.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const focusCredit = event.target.classList.contains('slide-link');
    changeSlide(event.key === 'ArrowRight' ? 1 : -1);
    if (focusCredit) credits[index].focus({ preventScroll: true });
  });
  let start;
  hero.addEventListener('pointerdown', (event) => {
    if (event.isPrimary && event.pointerType === 'touch' && !event.target.closest('a, button')) {
      start = [event.clientX, event.clientY];
    } else start = null;
  });
  hero.addEventListener('pointercancel', () => { start = null; });
  hero.addEventListener('pointerup', (event) => {
    if (!start) return;
    const dx = event.clientX - start[0];
    const dy = event.clientY - start[1];
    if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.7)) changeSlide(dx < 0 ? 1 : -1);
    start = null;
  });
})();
