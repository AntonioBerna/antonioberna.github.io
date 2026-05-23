export function initNav(): void {
  const navMenu = document.getElementById('nav-menu') as HTMLElement;
  const navToggle = document.getElementById('nav-toggle') as HTMLElement;
  const navClose = document.getElementById('nav-close') as HTMLElement;

  navToggle?.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });

  navClose?.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });

  document.querySelectorAll<HTMLAnchorElement>('.nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('show-menu');
    });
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
