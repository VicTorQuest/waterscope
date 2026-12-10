import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll<HTMLElement>('[data-count-to]').forEach((counter) => {
    const target = Number(counter.dataset.countTo ?? 0);
    const prefix = counter.dataset.countPrefix ?? '';
    const suffix = counter.dataset.countSuffix ?? '';
    const useComma = counter.dataset.countFormat === 'comma';
    const output = (value: number) => {
      const rounded = Math.round(value);
      const formatted = useComma ? rounded.toLocaleString('en-US') : String(rounded);
      counter.textContent = `${prefix}${formatted}${suffix}`;
    };
    if (!Number.isFinite(target) || target <= 0) return;
    if (reducedMotion) {
      output(target);
      return;
    }
    if (counter.getBoundingClientRect().bottom <= 0) { output(target); return; }
    const count = { value: 0 };
    gsap.to(count, {
      value: target,
      duration: 1.45,
      ease: 'power2.out',
      scrollTrigger: { trigger: counter, start: 'top 88%', once: true },
      onUpdate: () => output(count.value),
    });
  });

  if (reducedMotion) return;
  const isBelowViewport = (element: HTMLElement) => element.getBoundingClientRect().top > window.innerHeight + 24;
  document.querySelectorAll<HTMLElement>('.reveal').forEach((element) => {
    if (!isBelowViewport(element)) { element.classList.add('is-revealed'); return; }
    gsap.fromTo(element, { autoAlpha: 0, y: 24 }, {
      autoAlpha: 1, y: 0, duration: .42, ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 94%', once: true },
      onComplete: () => element.classList.add('is-revealed'),
    });
  });
  document.querySelectorAll<HTMLElement>('.image-reveal').forEach((element) => {
    if (!isBelowViewport(element)) { element.classList.add('is-revealed'); return; }
    gsap.fromTo(element, { clipPath: 'inset(0 0 100% 0)' }, {
      clipPath: 'inset(0 0 0% 0)', duration: .55, ease: 'power3.inOut',
      scrollTrigger: { trigger: element, start: 'top 96%', once: true },
      onComplete: () => element.classList.add('is-revealed'),
    });
  });
  const heroImage = document.querySelector<HTMLElement>('.hero-image');
  if (heroImage) gsap.to(heroImage, { scale: 1.02, yPercent: 1.5, ease: 'none',
    scrollTrigger: { trigger: '.page-hero', start: 'top top', end: 'bottom top', scrub: .4 } });
}
