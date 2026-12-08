/* The Set — Christmas season layer. Transparent cut-outs sit only in open page margins. */
(() => {
  'use strict';

  const ASSETS = {
    pine: 'https://cdn.pixabay.com/photo/2017/09/11/20/45/fir-2740412_1280.png',
    holiday: 'https://cdn.pixabay.com/photo/2018/03/02/17/54/winter-3193769_1280.png',
    bells: 'https://pngaz.com/media/png/a7/christmas-bells-227546.png',
    ornaments: 'https://pngaz.com/media/png/8d/christmasornaments-3966a7.png'
  };

  const image = (className, src, alt = '') => {
    const node = document.createElement('img');
    node.className = className;
    node.src = src;
    node.alt = alt;
    node.setAttribute('aria-hidden', 'true');
    node.decoding = 'async';
    node.loading = 'lazy';
    node.draggable = false;
    node.addEventListener('error', () => node.remove(), { once: true });
    return node;
  };

  const addSnow = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (document.querySelector('.set-xmas-snow')) return;
    const layer = document.createElement('div');
    layer.className = 'set-xmas-snow';
    layer.setAttribute('aria-hidden', 'true');
    const count = window.matchMedia?.('(max-width: 700px)').matches ? 10 : 18;
    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement('span');
      flake.className = 'set-xmas-snowflake';
      flake.style.setProperty('--snow-left', `${(i * 31.7 + 8.5) % 100}%`);
      flake.style.setProperty('--snow-size', `${1.3 + (i % 3) * .6}px`);
      flake.style.setProperty('--snow-duration', `${19 + (i % 7) * 2.2}s`);
      flake.style.setProperty('--snow-delay', `${-((i * 1.91) % 20)}s`);
      flake.style.setProperty('--snow-drift', `${(i % 2 ? 1 : -1) * (7 + (i % 5) * 3)}px`);
      flake.style.setProperty('--snow-opacity', `${0.10 + (i % 4) * 0.045}`);
      layer.appendChild(flake);
    }
    document.body.appendChild(layer);
  };

  const hanger = (className, src) => {
    const wrapper = document.createElement('span');
    wrapper.className = className;
    wrapper.setAttribute('aria-hidden', 'true');
    wrapper.appendChild(image('set-xmas-header-hanger-image', src));
    return wrapper;
  };

  const dressHeader = () => {
    const header = document.querySelector('.site-header');
    if (!header) return;
    header.classList.add('set-xmas-header');

    const announcement = header.querySelector('.announcement');
    const announcementText = announcement?.querySelector('p');
    if (announcementText) {
      announcementText.textContent = window.matchMedia?.('(max-width: 767px)').matches
        ? 'CHRISTMAS SAVINGS  ·  UP TO 50% OFF'
        : 'CHRISTMAS AT THE SET  ·  SAVINGS UP TO 50%  ·  FINDS FROM $20';
    }

    // All four cut-outs stay inside the narrow announcement strip, clear of header controls.
    if (announcement && !announcement.querySelector('.set-xmas-header-hanger')) {
      announcement.append(
        image('set-xmas-header-pine set-xmas-header-pine-left', ASSETS.pine),
        hanger('set-xmas-header-hanger set-xmas-header-bell-left', ASSETS.bells),
        hanger('set-xmas-header-hanger set-xmas-header-ornament-left', ASSETS.ornaments),
        hanger('set-xmas-header-hanger set-xmas-header-ornament-right', ASSETS.ornaments),
        hanger('set-xmas-header-hanger set-xmas-header-bell-right', ASSETS.bells),
        image('set-xmas-header-pine set-xmas-header-pine-right', ASSETS.pine)
      );
    }

    const nav = header.querySelector('.desktop-nav');
    if (nav && !nav.querySelector('[data-xmas-gifts-link]')) {
      const link = document.createElement('a');
      link.className = 'nav-link set-xmas-nav-link';
      link.href = 'shop.html?category=gifts';
      link.textContent = 'Gifts';
      link.dataset.xmasGiftsLink = 'true';
      nav.appendChild(link);
    }
  };

  const dressHome = () => {
    const hero = document.querySelector('.hero');
    if (hero && !hero.querySelector('.set-xmas-hero-holly')) {
      hero.append(
        image('set-xmas-hero-holly', ASSETS.pine),
        image('set-xmas-hero-ornaments', ASSETS.ornaments)
      );
    }
    const homeArt = document.querySelector('.set-xmas-home-art');
    if (homeArt) {
      const tree = homeArt.querySelector('.set-xmas-home-tree');
      const holly = homeArt.querySelector('.set-xmas-home-holly');
      const bells = homeArt.querySelector('.set-xmas-home-bells');
      if (tree) tree.src = ASSETS.holiday;
      if (holly) holly.src = ASSETS.pine;
      if (bells) bells.src = ASSETS.bells;
    }
  };

  const dressShop = () => {
    const banner = document.querySelector('.set-xmas-shop-banner');
    if (banner) {
      banner.classList.add('set-xmas-shop-banner--ready');
      const images = banner.querySelectorAll(':scope > img');
      if (images[0]) images[0].src = ASSETS.holiday;
      if (images[1]) images[1].src = ASSETS.pine;
    }
  };

  const dressProduct = () => {
    const panel = document.querySelector('.purchase-panel');
    const price = panel?.querySelector('.set-xmas-product-price');
    const gallery = document.querySelector('.product-gallery');
    const storyImage = document.querySelector('.product-story__image');

    if (panel && !panel.querySelector('.set-xmas-product-holly')) {
      panel.append(
        image('set-xmas-product-holly', ASSETS.pine),
        image('set-xmas-product-bells', ASSETS.bells)
      );
    }

    if (gallery) {
      gallery.querySelector('.product-gallery__item:first-child')?.classList.add('set-xmas-gallery-holly');
      gallery.querySelector('.product-gallery__item:last-of-type')?.classList.add('set-xmas-gallery-bells');
    }

    if (storyImage && !storyImage.querySelector('.set-xmas-story-holly')) {
      storyImage.append(image('set-xmas-story-holly', ASSETS.holiday));
    }

    if (!panel || !price || panel.querySelector('.set-xmas-gift-note')) return;
    const note = document.createElement('div');
    note.className = 'set-xmas-gift-note';
    note.innerHTML = '<span class="set-xmas-gift-note__seal">GIFT<br>READY</span><p><strong>A lovely one to unwrap.</strong><span>Christmas prices are already included. No code needed.</span></p>';
    price.insertAdjacentElement('afterend', note);
  };

  const dressFooter = () => {
    const footer = document.querySelector('.site-footer');
    if (!footer) return;
    footer.classList.add('set-xmas-footer');
    if (!footer.querySelector('.set-xmas-footer-garland')) {
      footer.append(
        image('set-xmas-footer-garland set-xmas-footer-garland-left', ASSETS.pine),
        image('set-xmas-footer-garland set-xmas-footer-garland-right', ASSETS.pine),
        image('set-xmas-footer-holly set-xmas-footer-holly-left', ASSETS.bells),
        image('set-xmas-footer-holly set-xmas-footer-holly-right', ASSETS.bells)
      );
    }
  };

  const boot = () => {
    const body = document.body;
    if (!body || body.classList.contains('admin-body') || body.classList.contains('set-xmas-ready')) return;
    body.classList.add('set-christmas', 'set-xmas-ready');
    dressHeader();
    dressHome();
    dressShop();
    dressProduct();
    dressFooter();
    addSnow();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
