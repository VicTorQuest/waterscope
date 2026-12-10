import Swiper from 'swiper';
import { A11y, Navigation } from 'swiper/modules';

export function initCarousel(element: HTMLElement) {
    if (element.classList.contains('swiper-initialized')) return;
    const root = element.closest('.project-carousel-section');
    const swiper = new Swiper(element, {
      modules: [Navigation, A11y],
      slidesPerView: 1.15,
      spaceBetween: 16,
      speed: 750,
      watchOverflow: true,
      navigation: {
        prevEl: root?.querySelector('.project-prev') as HTMLElement,
        nextEl: root?.querySelector('.project-next') as HTMLElement,
      },
      breakpoints: {
        560: { slidesPerView: 2.05, spaceBetween: 18 },
        900: { slidesPerView: 3.1, spaceBetween: 22 },
        1280: { slidesPerView: 3.55, spaceBetween: 25 },
      },
      a11y: { enabled: true },
    });
    return swiper;
}

