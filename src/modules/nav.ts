export function initNav(): void {
  const navMenu = document.getElementById('nav-menu') as HTMLElement;
  const navToggle = document.getElementById('nav-toggle') as HTMLElement;
  const navClose = document.getElementById('nav-close') as HTMLElement;

  if (!navMenu || !navToggle || !navClose) {
    return;
  }

  const setMenuState = (isOpen: boolean): void => {
    navMenu.classList.toggle('show-menu', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('nav-menu-open', isOpen);
  };

  navToggle.setAttribute('aria-controls', 'nav-menu');
  navToggle.setAttribute('aria-expanded', 'false');
  navMenu.setAttribute('aria-hidden', 'true');

  navToggle.addEventListener('click', () => {
    setMenuState(true);
  });

  navClose.addEventListener('click', () => {
    setMenuState(false);
  });

  document.querySelectorAll<HTMLAnchorElement>('.nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      setMenuState(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setMenuState(false);
    }
  });

  document.addEventListener('click', (event) => {
    if (!navMenu.classList.contains('show-menu')) {
      return;
    }

    const target = event.target;
    if (!(target instanceof Node)) {
      return;
    }

    if (navMenu.contains(target) || navToggle.contains(target)) {
      return;
    }

    setMenuState(false);
  });

  window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
    if (event.matches) {
      setMenuState(false);
    }
  });
}

export function initScrollEffects(): void {
  const sections = document.querySelectorAll<HTMLElement>('section[id]');
  const header = document.getElementById('header');
  const scrollUpEl = document.getElementById('scroll-up');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Active nav link
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 50;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector<HTMLAnchorElement>(
        `.nav__menu a[href*="${sectionId}"]`,
      );
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink?.classList.add('active-link');
      } else {
        navLink?.classList.remove('active-link');
      }
    });

    // Sticky header shadow
    header?.classList.toggle('scroll-header', scrollY >= 80);

    // Show scroll-up button
    scrollUpEl?.classList.toggle('show-scroll', scrollY >= 560);
  });
}
