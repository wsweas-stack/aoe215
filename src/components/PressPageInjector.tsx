import { useEffect } from 'react';
import { featuredArticles } from '../data/content';

const photos: Record<string, string> = {
  orbit: 'https://images.unsplash.com/photo-1755520795091-adf1f3f307e0?auto=format&fit=crop&w=1100&q=82',
  idea: 'https://images.unsplash.com/photo-1765758014805-a7a6cc272982?auto=format&fit=crop&w=1100&q=82',
  future: 'https://images.unsplash.com/photo-1758876203026-99a024dc43b9?auto=format&fit=crop&w=1100&q=82',
  wave: 'https://images.unsplash.com/photo-1774514580599-c3dae376348e?auto=format&fit=crop&w=1100&q=82'
};

export default function PressPageInjector() {
  useEffect(() => {
    let pathname = window.location.pathname;
    try {
      pathname = decodeURIComponent(pathname);
    } catch {
      // Keep the browser-provided pathname if it is malformed.
    }
    if (!/\/صحافة-الاقتصاد-البرتقالي\/?$/.test(pathname)) return;
    const main = document.querySelector('main');
    if (!main) return;

    const existingPage = main.querySelector('.press-page');
    const newsletter = existingPage?.querySelector('.newsletter-section') || main.querySelector('.newsletter-section');
    existingPage?.remove();
    const wrapper = document.createElement('div');
    wrapper.className = 'press-page';
    wrapper.dir = 'rtl';

    const rings = document.createElement('div');
    rings.className = 'press-rings';
    rings.setAttribute('aria-hidden', 'true');
    rings.innerHTML = '<span></span><span></span>';
    wrapper.appendChild(rings);

    const header = document.createElement('header');
    header.className = 'press-header';
    header.innerHTML = '<nav class="breadcrumb"><a href="/">الرئيسية</a><span>/</span><strong>صحافة الاقتصاد البرتقالي</strong></nav><div class="press-title-row"><h1>صحافة الاقتصاد البرتقالي</h1><span class="press-title-line" aria-hidden="true"></span></div><p>الاقتصاد البرتقالي العربي</p>';
    wrapper.appendChild(header);

    const carousel = document.createElement('div');
    carousel.className = 'press-carousel';
    const track = document.createElement('div');
    track.className = 'press-carousel__track';
    const dots = document.createElement('div');
    dots.className = 'press-dots';
    const previousButton = document.createElement('button');
    previousButton.type = 'button';
    previousButton.className = 'press-carousel__arrow press-carousel__arrow--right';
    previousButton.setAttribute('aria-label', 'المقال السابق');
    previousButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
    const nextButton = document.createElement('button');
    nextButton.type = 'button';
    nextButton.className = 'press-carousel__arrow press-carousel__arrow--left';
    nextButton.setAttribute('aria-label', 'المقال التالي');
    nextButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
    carousel.append(previousButton, nextButton, track, dots);
    wrapper.appendChild(carousel);

    let active = 0;
    let paused = false;
    let timer = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let touchStart: number | null = null;

    const relativePosition = (index: number) => {
      let difference = (index - active + featuredArticles.length) % featuredArticles.length;
      if (difference > featuredArticles.length / 2) difference -= featuredArticles.length;
      return difference;
    };

    const schedule = () => {
      window.clearInterval(timer);
      if (paused || reduceMotion || featuredArticles.length < 2) return;
      timer = window.setInterval(() => {
        active = (active + 1) % featuredArticles.length;
        render();
      }, 3500);
    };

    const activate = (index: number) => {
      active = (index + featuredArticles.length) % featuredArticles.length;
      render();
      schedule();
    };

    const render = () => {
      track.replaceChildren();
      featuredArticles.forEach((article, index) => {
        const position = relativePosition(index);
        if (position !== 0 && position !== 1 && position !== -1) return;
        const card = document.createElement('article');
        card.className = `press-card ${position === 0 ? 'press-card--center' : position === 1 ? 'press-card--next' : 'press-card--previous'}`;
        card.tabIndex = 0;
        card.setAttribute('role', position === 0 ? 'link' : 'button');
        card.setAttribute('aria-label', position === 0 ? `فتح المقال: ${article.title}` : `عرض المقال: ${article.title}`);
        card.innerHTML = `<div class="press-card__media"><img src="${photos[article.visual || 'orbit'] || photos.orbit}" alt=""><span class="press-card__badge">${article.category || 'الأخبار'}</span></div><h2>${article.title}</h2>`;
        const open = () => { if (position === 0) window.location.href = article.href; else activate(index); };
        card.addEventListener('click', open);
        card.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') open(); });
        track.appendChild(card);
      });
      dots.replaceChildren();
      featuredArticles.forEach((article, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `press-dot ${index === active ? 'is-active' : ''}`;
        dot.setAttribute('aria-label', `المقال ${index + 1}: ${article.title}`);
        if (index === active) dot.setAttribute('aria-current', 'true');
        dot.innerHTML = '<span></span>';
        dot.addEventListener('click', () => activate(index));
        dots.appendChild(dot);
      });
    };

    carousel.addEventListener('mouseenter', () => { paused = true; window.clearInterval(timer); });
    carousel.addEventListener('mouseleave', () => { paused = false; schedule(); });
    previousButton.addEventListener('click', () => activate(active - 1));
    nextButton.addEventListener('click', () => activate(active + 1));
    carousel.addEventListener('touchstart', (event) => { touchStart = event.touches[0]?.clientX ?? null; }, { passive: true });
    carousel.addEventListener('touchend', (event) => {
      if (touchStart === null) return;
      const end = event.changedTouches[0]?.clientX ?? touchStart;
      const distance = touchStart - end;
      if (Math.abs(distance) > 45) activate(distance > 0 ? active + 1 : active - 1);
      touchStart = null;
    }, { passive: true });

    render();
    schedule();

    if (newsletter) wrapper.appendChild(newsletter);
    main.replaceChildren(wrapper);
    return () => window.clearInterval(timer);
  }, []);

  return null;
}
