/* The Set — Christmas season layer. Photo cut-outs are placed in reserved edges and corners. */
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
    node.loading = /header|canopy|hero/.test(className) ? 'eager' : 'lazy';
    node.draggable = false;
    node.addEventListener('error', () => node.remove(), { once: true });
    return node;
  };

  const hanger = (className, src) => {
    const wrapper = document.createElement('span');
    wrapper.className = className;
    wrapper.setAttribute('aria-hidden', 'true');
    wrapper.appendChild(image('set-xmas-hanging-art', src));
    return wrapper;
  };

  const appendOnce = (host, marker, nodes) => {
    if (!host || host.querySelector(`[data-xmas-decor="${marker}"]`)) return;
    const group = document.createElement('span');
    group.className = `set-xmas-decor-group set-xmas-decor-group--${marker}`;
    group.dataset.xmasDecor = marker;
    group.setAttribute('aria-hidden', 'true');
    nodes.forEach((node) => group.appendChild(node));
    host.appendChild(group);
  };

  const addSnow = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (document.querySelector('.set-xmas-snow')) return;
    const layer = document.createElement('div');
    layer.className = 'set-xmas-snow';
    layer.setAttribute('aria-hidden', 'true');
    const count = window.matchMedia?.('(max-width: 700px)').matches ? 12 : 22;
    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement('span');
      flake.className = 'set-xmas-snowflake';
      flake.style.setProperty('--snow-left', `${(i * 31.7 + 8.5) % 100}%`);
      flake.style.setProperty('--snow-size', `${1.4 + (i % 3) * .65}px`);
      flake.style.setProperty('--snow-duration', `${18 + (i % 8) * 2.2}s`);
      flake.style.setProperty('--snow-delay', `${-((i * 1.91) % 20)}s`);
      flake.style.setProperty('--snow-drift', `${(i % 2 ? 1 : -1) * (8 + (i % 5) * 3)}px`);
      flake.style.setProperty('--snow-opacity', `${0.11 + (i % 4) * 0.05}`);
      layer.appendChild(flake);
    }
    document.body.appendChild(layer);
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

    // Clear the tiny previous bar ornaments; the full garland now lives in its own reserved row.
    announcement?.querySelectorAll('.set-xmas-header-photo, .set-xmas-header-pine, .set-xmas-header-hanger').forEach((node) => node.remove());

    if (!header.querySelector('.set-xmas-header-canopy')) {
      const canopy = document.createElement('div');
      canopy.className = 'set-xmas-header-canopy';
      canopy.setAttribute('aria-hidden', 'true');
      canopy.append(
        image('set-xmas-canopy-pine set-xmas-canopy-pine-left', ASSETS.pine),
        image('set-xmas-canopy-pine set-xmas-canopy-pine-right', ASSETS.pine),
        hanger('set-xmas-canopy-hanger set-xmas-canopy-bell-left', ASSETS.bells),
        hanger('set-xmas-canopy-hanger set-xmas-canopy-bell-right', ASSETS.bells),
        hanger('set-xmas-canopy-hanger set-xmas-canopy-ornament-left', ASSETS.ornaments),
        hanger('set-xmas-canopy-hanger set-xmas-canopy-ornament-right', ASSETS.ornaments)
      );
      header.insertBefore(canopy, announcement || header.firstElementChild);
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

  const decorateHeadings = () => {
    document.querySelectorAll('.section-heading').forEach((heading) => {
      if (heading.classList.contains('set-xmas-heading-dressed')) return;
      heading.classList.add('set-xmas-heading-dressed');
      heading.append(
        image('set-xmas-heading-sprig set-xmas-heading-sprig-left', ASSETS.pine),
        image('set-xmas-heading-sprig set-xmas-heading-sprig-right', ASSETS.pine)
      );
    });
  };

  const dressHome = () => {
    const hero = document.querySelector('.hero');
    if (hero) {
      appendOnce(hero, 'hero-pine', [
        image('set-xmas-hero-pine set-xmas-hero-pine-left', ASSETS.pine),
        image('set-xmas-hero-pine set-xmas-hero-pine-right', ASSETS.pine),
        hanger('set-xmas-hero-hanger set-xmas-hero-hanger-left', ASSETS.bells),
        hanger('set-xmas-hero-hanger set-xmas-hero-hanger-right', ASSETS.ornaments)
      ]);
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

    const homeBanner = document.querySelector('.set-xmas-home-banner');
    if (homeBanner) {
      appendOnce(homeBanner, 'home-garland', [
        image('set-xmas-home-garland set-xmas-home-garland-left', ASSETS.pine),
        image('set-xmas-home-garland set-xmas-home-garland-right', ASSETS.pine),
        hanger('set-xmas-home-hanger', ASSETS.bells)
      ]);
    }

    document.querySelectorAll('.set-xmas-gift-card').forEach((card, index) => {
      appendOnce(card, `gift-card-${index}`, [
        image('set-xmas-gift-card-sprig', ASSETS.pine),
        ...(index === 1 ? [image('set-xmas-gift-card-ornament', ASSETS.ornaments)] : [image('set-xmas-gift-card-bells', ASSETS.bells)])
      ]);
    });

    document.querySelectorAll('.feature-banner').forEach((banner, index) => {
      appendOnce(banner, `feature-banner-${index}`, [
        image('set-xmas-feature-sprig set-xmas-feature-sprig-left', ASSETS.pine),
        image('set-xmas-feature-sprig set-xmas-feature-sprig-right', ASSETS.pine)
      ]);
    });

    decorateHeadings();
  };

  const dressShop = () => {
    const intro = document.querySelector('.plp-intro');
    if (intro) {
      appendOnce(intro, 'shop-intro', [
        image('set-xmas-plp-sprig set-xmas-plp-sprig-left', ASSETS.pine),
        image('set-xmas-plp-sprig set-xmas-plp-sprig-right', ASSETS.pine),
        hanger('set-xmas-plp-bell', ASSETS.bells)
      ]);
    }

    const banner = document.querySelector('.set-xmas-shop-banner');
    if (banner) {
      banner.classList.add('set-xmas-shop-banner--ready');
      const images = banner.querySelectorAll(':scope > img');
      if (images[0]) images[0].src = ASSETS.holiday;
      if (images[1]) images[1].src = ASSETS.pine;
      appendOnce(banner, 'shop-banner', [
        hanger('set-xmas-shop-banner-bells', ASSETS.bells),
        image('set-xmas-shop-banner-baubles', ASSETS.ornaments)
      ]);
    }

    const categories = document.querySelector('.category-navigation');
    if (categories) categories.classList.add('set-xmas-category-navigation');
    decorateHeadings();
  };

  const dressProduct = () => {
    const panel = document.querySelector('.purchase-panel');
    const price = panel?.querySelector('.set-xmas-product-price');
    const gallery = document.querySelector('.product-gallery');
    const storyImage = document.querySelector('.product-story__image');

    if (panel && !panel.querySelector('.set-xmas-product-holly')) {
      panel.append(
        image('set-xmas-product-holly', ASSETS.pine),
        image('set-xmas-product-bells', ASSETS.bells),
        image('set-xmas-product-baubles', ASSETS.ornaments)
      );
    }

    if (gallery) {
      const items = [...gallery.querySelectorAll('.product-gallery__item')];
      items[0]?.classList.add('set-xmas-gallery-holly');
      items[1]?.classList.add('set-xmas-gallery-baubles');
      items[items.length - 1]?.classList.add('set-xmas-gallery-bells');
    }

    if (storyImage && !storyImage.querySelector('.set-xmas-story-holly')) {
      storyImage.append(
        image('set-xmas-story-holly', ASSETS.pine),
        image('set-xmas-story-bells', ASSETS.bells)
      );
    }

    if (panel && price && !panel.querySelector('.set-xmas-gift-note')) {
      const note = document.createElement('div');
      note.className = 'set-xmas-gift-note';
      note.innerHTML = '<span class="set-xmas-gift-note__seal">GIFT<br>READY</span><p><strong>A lovely one to unwrap.</strong><span>Christmas prices are already included. No code needed.</span></p>';
      price.insertAdjacentElement('afterend', note);
    }
    decorateHeadings();
  };

  const dressFooter = () => {
    const footer = document.querySelector('.site-footer');
    if (!footer || footer.querySelector('.set-xmas-footer-art')) return;
    footer.classList.add('set-xmas-footer');
    const art = document.createElement('div');
    art.className = 'set-xmas-footer-art';
    art.setAttribute('aria-hidden', 'true');
    art.append(
      image('set-xmas-footer-garland set-xmas-footer-garland-left', ASSETS.pine),
      image('set-xmas-footer-garland set-xmas-footer-garland-right', ASSETS.pine),
      hanger('set-xmas-footer-bells set-xmas-footer-bells-left', ASSETS.bells),
      hanger('set-xmas-footer-bells set-xmas-footer-bells-right', ASSETS.bells),
      image('set-xmas-footer-holly set-xmas-footer-holly-left', ASSETS.pine),
      image('set-xmas-footer-holly set-xmas-footer-holly-right', ASSETS.pine)
    );
    footer.appendChild(art);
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
