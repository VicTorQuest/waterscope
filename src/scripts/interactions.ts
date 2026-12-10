// Essential navigation and form controls do not wait for animation libraries.
function initPage() {
  const controller = new AbortController();
  const { signal } = controller;
  const header = document.querySelector<HTMLElement>('[data-header]');
  const nav = document.querySelector<HTMLElement>('[data-primary-nav]');
  const navToggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const backToTop = document.querySelector<HTMLButtonElement>('[data-back-to-top]');
  const dialog = document.querySelector<HTMLDialogElement>('[data-image-dialog]');
  const dialogImage = document.querySelector<HTMLImageElement>('[data-dialog-image]');
  const dialogCaption = document.querySelector<HTMLElement>('[data-dialog-caption]');

  const updateScrollState = () => {
    const scrolled = window.scrollY > 42;
    header?.classList.toggle('is-scrolled', scrolled);
    backToTop?.classList.toggle('is-visible', window.scrollY > 560);
  };
  window.addEventListener('scroll', updateScrollState, { passive: true, signal });
  updateScrollState();

  navToggle?.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') !== 'true';
    navToggle.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
  }, { signal });

  nav?.querySelectorAll<HTMLButtonElement>('[data-dropdown-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest<HTMLElement>('.nav-item-dropdown');
      const open = item?.classList.toggle('is-open') ?? false;
      button.setAttribute('aria-expanded', String(open));
    }, { signal });
  });

  nav?.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle?.setAttribute('aria-expanded', 'false');
      nav?.classList.remove('is-open');
      document.body.classList.remove('nav-open');
    }, { signal });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      navToggle?.setAttribute('aria-expanded', 'false');
      nav?.classList.remove('is-open');
      document.body.classList.remove('nav-open');
      nav?.querySelectorAll('.nav-item-dropdown.is-open').forEach((item) => {
        item.classList.remove('is-open');
        item.querySelector('[data-dropdown-toggle]')?.setAttribute('aria-expanded', 'false');
      });
    }
  }, { signal });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, { signal });

  document.querySelectorAll<HTMLButtonElement>('[data-lightbox]').forEach((button) => {
    button.addEventListener('click', () => {
      const image = button.dataset.image;
      if (!image || !dialog || !dialogImage) return;
      dialogImage.src = image;
      dialogImage.alt = button.dataset.caption ?? 'Waterscape project photograph';
      if (dialogCaption) dialogCaption.textContent = button.dataset.caption ?? '';
      dialog.showModal();
      document.body.classList.add('gallery-open');
    }, { signal });
  });
  document.querySelector<HTMLButtonElement>('[data-dialog-close]')?.addEventListener('click', () => dialog?.close(), { signal });
  dialog?.addEventListener('close', () => {
    document.body.classList.remove('gallery-open');
  }, { signal });
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  }, { signal });

  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const subject = encodeURIComponent(`Project enquiry from ${get('name')}`);
    const body = encodeURIComponent([
      `Name: ${get('name')}`,
      `Company: ${get('company')}`,
      `Email: ${get('email')}`,
      `Phone: ${get('phone')}`,
      `Project location: ${get('location')}`,
      `Project type: ${get('projectType')}`,
      '',
      'Project details:',
      get('message'),
    ].join('\n'));
    const status = document.querySelector<HTMLElement>('[data-form-status]');
    if (status) status.textContent = 'Opening your email application with the enquiry details.';
    window.location.href = `mailto:hbeckwith@waterscapeconsultants.com?subject=${subject}&body=${body}`;
  }, { signal });


  const startMotion = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.image-reveal').forEach(element => element.classList.add('is-revealed'));
      return;
    }
    void import('./motion').then(({ initMotion }) => initMotion()).catch(() => {
      document.querySelectorAll('.image-reveal').forEach(element => element.classList.add('is-revealed'));
    });
  };
  // Allow the first frame to paint before requesting GSAP.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if ('requestIdleCallback' in window) window.requestIdleCallback(startMotion, { timeout: 500 });
    else setTimeout(startMotion, 0);
  }));

  document.querySelectorAll<HTMLElement>('[data-project-swiper]').forEach((element) => {
    let loading = false;
    const root = element.closest('.project-carousel-section');
    const load = () => {
      if (loading) return;
      loading = true;
      observer?.disconnect();
      void import('./carousel').then(({ initCarousel }) => initCarousel(element)).catch(() => { loading = false; });
    };
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting)) load();
    }, { rootMargin: '600px 0px' }) : undefined;
    observer?.observe(element);
    if (!observer) load();
    // The native scroll fallback also responds if a visitor clicks before the module arrives.
    root?.querySelectorAll<HTMLButtonElement>('.project-prev, .project-next').forEach(button => {
      button.addEventListener('click', () => {
        if (element.classList.contains('swiper-initialized')) return;
        const slide = element.querySelector<HTMLElement>('.swiper-slide');
        const distance = (slide?.offsetWidth ?? element.clientWidth) + 20;
        element.scrollBy({ left: button.classList.contains('project-next') ? distance : -distance, behavior: 'auto' });
        load();
      }, { signal });
    });
    root?.addEventListener('pointerenter', load, { once: true, signal });
    root?.addEventListener('focusin', load, { once: true, signal });
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPage, { once: true });
else initPage();
