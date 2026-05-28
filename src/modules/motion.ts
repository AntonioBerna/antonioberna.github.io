import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type BatchRevealOptions = {
  selector: string;
  start?: string;
  x?: number;
  y?: number;
  scale?: number;
  duration?: number;
  stagger?: number;
};

type RevealPreparationOptions = {
  x?: number;
  y?: number;
  scale?: number;
};

const DEFAULT_REVEAL_START = 'top 82%';
const DEFAULT_REVEAL_DURATION = 0.8;
const DEFAULT_REVEAL_STAGGER = 0.12;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const INITIAL_REVEAL_THRESHOLD = 0.85;

function queryAll<T extends Element>(selector: string, root: ParentNode = document): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

function prefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function isBelowInitialViewport(element: HTMLElement): boolean {
  return element.getBoundingClientRect().top > window.innerHeight * INITIAL_REVEAL_THRESHOLD;
}

function prepareRevealTargets(
  elements: HTMLElement[],
  { x = 0, y = 0, scale = 1 }: RevealPreparationOptions,
): void {
  const preparedElements = elements.filter(isBelowInitialViewport);

  if (!preparedElements.length) {
    return;
  }

  gsap.set(preparedElements, {
    autoAlpha: 0,
    x,
    y,
    scale,
    willChange: 'transform, opacity',
  });
}

function createBatchReveal({
  selector,
  start = DEFAULT_REVEAL_START,
  x = 0,
  y = 24,
  scale = 1,
  duration = DEFAULT_REVEAL_DURATION,
  stagger = DEFAULT_REVEAL_STAGGER,
}: BatchRevealOptions): void {
  const elements = queryAll<HTMLElement>(selector);

  if (!elements.length) {
    return;
  }

  prepareRevealTargets(elements, {
    x,
    y,
    scale,
  });

  ScrollTrigger.batch(elements, {
    start,
    once: true,
    onEnter: (batch) => {
      gsap.to(
        batch,
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration,
          ease: 'power3.out',
          stagger,
          overwrite: 'auto',
          clearProps: 'opacity,visibility,transform,will-change',
        },
      );
    },
  });
}

function initHeroMotion(): void {
  const socialIcons = queryAll<HTMLElement>('.home__social-icon');
  const heroImage = document.querySelector<HTMLElement>('.home__img');
  const heroContent = queryAll<HTMLElement>(
    '.home__title, .home__subtitle, .home__description, .home__data .button',
  );
  const scrollCue = document.querySelector<HTMLElement>('.home__scroll');

  const timeline = gsap.timeline({
    defaults: {
      duration: 0.72,
      ease: 'power3.out',
    },
  });

  timeline
    .from('.nav__logo', {
      y: -18,
      autoAlpha: 0,
    })
    .from(
      '.nav__btns',
      {
        y: -14,
        autoAlpha: 0,
        duration: 0.48,
      },
      '-=0.42',
    );

  if (socialIcons.length) {
    timeline.from(
      socialIcons,
      {
        x: -18,
        autoAlpha: 0,
        duration: 0.45,
        stagger: 0.08,
      },
      '-=0.12',
    );
  }

  if (heroImage) {
    timeline.from(
      heroImage,
      {
        y: 28,
        autoAlpha: 0,
        scale: 0.94,
        duration: 0.88,
      },
      '-=0.2',
    );
  }

  if (heroContent.length) {
    timeline.from(
      heroContent,
      {
        y: 24,
        autoAlpha: 0,
        duration: 0.56,
        stagger: 0.12,
      },
      '-=0.6',
    );
  }

  if (scrollCue) {
    timeline.from(
      scrollCue,
      {
        y: 18,
        autoAlpha: 0,
        duration: 0.45,
      },
      '-=0.24',
    );
  }

  gsap.to('.home__blob', {
    y: -10,
    duration: 3.6,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });
}

function initSectionMotion(): void {
  createBatchReveal({
    selector: '.section__title, .section__subtitle',
    y: 18,
    duration: 0.65,
    stagger: 0.08,
  });

  createBatchReveal({
    selector: '.about__img, .about__description, .about__buttons',
    y: 26,
    duration: 0.78,
    stagger: 0.1,
  });

  createBatchReveal({
    selector: '.skills__content',
    y: 28,
    duration: 0.82,
    stagger: 0.12,
  });

  createBatchReveal({
    selector: '.portfolio__content',
    y: 34,
    scale: 0.97,
    duration: 0.86,
    stagger: 0.14,
  });

  createBatchReveal({
    selector: '.contact__information, .contact__form .contact__content, #contact-submit',
    y: 22,
    duration: 0.72,
    stagger: 0.08,
  });

  createBatchReveal({
    selector: '.footer__title, .footer__subtitle, .footer__heading, .footer__links li, .footer__social',
    y: 20,
    duration: 0.65,
    stagger: 0.06,
    start: 'top 90%',
  });
}

function initServicesSectionMotion(): void {
  const cards = queryAll<HTMLElement>('.services__content');

  if (!cards.length) {
    return;
  }

  const preparedCards = cards.filter(isBelowInitialViewport);

  if (preparedCards.length) {
    gsap.set(preparedCards, {
      autoAlpha: 0,
      willChange: 'opacity',
    });

    preparedCards.forEach((card) => {
      const cardContent = queryAll<HTMLElement>(
        '.services__eyebrow, .services__icon, .services__title, .services__description, .services__button',
        card,
      );

      if (!cardContent.length) {
        return;
      }

      gsap.set(cardContent, {
        autoAlpha: 0,
        y: 18,
        willChange: 'transform, opacity',
      });
    });
  }

  ScrollTrigger.batch(cards, {
    start: DEFAULT_REVEAL_START,
    once: true,
    onEnter: (batch) => {
      batch.forEach((card, index) => {
        const cardContent = queryAll<HTMLElement>(
          '.services__eyebrow, .services__icon, .services__title, .services__description, .services__button',
          card,
        );

        const timeline = gsap.timeline({
          delay: index * 0.12,
          defaults: {
            ease: 'power3.out',
          },
        });

        timeline.to(
          card,
          {
            autoAlpha: 1,
            duration: 0.28,
            overwrite: 'auto',
            clearProps: 'opacity,visibility,will-change',
          },
        );

        if (cardContent.length) {
          timeline.to(
            cardContent,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.56,
              stagger: 0.08,
              overwrite: 'auto',
              clearProps: 'opacity,visibility,transform,will-change',
            },
            '-=0.08',
          );
        }
      });
    },
  });
}

function prepareQualificationContent(content: HTMLElement): void {
  const items = queryAll<HTMLElement>('.qualification__item', content);

  if (!items.length) {
    return;
  }

  prepareRevealTargets(items, {
    y: 22,
  });
}

function revealQualificationContent(content: HTMLElement): void {
  const items = queryAll<HTMLElement>('.qualification__item', content);

  if (!items.length) {
    return;
  }

  gsap.to(items, {
    autoAlpha: 1,
    y: 0,
    duration: 0.64,
    ease: 'power3.out',
    stagger: 0.1,
    overwrite: 'auto',
    clearProps: 'opacity,visibility,transform,will-change',
  });
}

function animateQualificationContent(content: HTMLElement): void {
  const items = queryAll<HTMLElement>('.qualification__item', content);

  if (!items.length) {
    return;
  }

  gsap.fromTo(
    items,
    {
      autoAlpha: 0,
      y: 22,
    },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.64,
      ease: 'power3.out',
      stagger: 0.1,
      overwrite: 'auto',
      clearProps: 'opacity,visibility,transform,will-change',
    },
  );
}

function initQualificationMotion(): void {
  const qualificationSection = document.querySelector<HTMLElement>('.qualification');
  const activeContent = document.querySelector<HTMLElement>(
    '.qualification__content.qualification__active',
  );

  if (!qualificationSection || !activeContent) {
    return;
  }

  prepareQualificationContent(activeContent);

  ScrollTrigger.create({
    trigger: qualificationSection,
    start: 'top 78%',
    once: true,
    onEnter: () => revealQualificationContent(activeContent),
  });

  queryAll<HTMLElement>('.qualification__button[data-target]').forEach((button) => {
    button.addEventListener('click', () => {
      const targetSelector = button.dataset.target;

      if (!targetSelector) {
        return;
      }

      const target = document.querySelector<HTMLElement>(targetSelector);

      if (!target) {
        return;
      }

      window.requestAnimationFrame(() => animateQualificationContent(target));
    });
  });
}

function initProjectMotion(): void {
  createBatchReveal({
    selector: '.project__title, .project__description, .project__data .button, .project__img',
    y: 26,
    duration: 0.8,
    stagger: 0.1,
  });
}

function initSkillsMotion(): void {
  const bars = queryAll<HTMLElement>('.skills__percentage');

  if (!bars.length) {
    return;
  }

  gsap.set(bars, {
    scaleX: 0,
    transformOrigin: 'left center',
  });

  queryAll<HTMLElement>('.skills__header').forEach((header) => {
    header.addEventListener('click', () => {
      const container = header.parentElement as HTMLElement | null;

      if (!container) {
        return;
      }

      window.requestAnimationFrame(() => {
        const contentBars = queryAll<HTMLElement>('.skills__percentage', container);
        const contentRows = queryAll<HTMLElement>('.skills__data', container);

        if (!container.classList.contains('skills__open') || !contentBars.length) {
          return;
        }

        gsap.fromTo(
          contentRows,
          {
            autoAlpha: 0,
            y: 10,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.04,
            ease: 'power2.out',
            overwrite: 'auto',
          },
        );

        gsap.to(contentBars, {
          scaleX: 1,
          duration: 0.72,
          stagger: 0.05,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      });
    });
  });
}

function initServicesModalMotion(): void {
  const modals = queryAll<HTMLElement>('.services__modal');

  queryAll<HTMLElement>('.services__button').forEach((button, index) => {
    button.addEventListener('click', () => {
      const modal = modals[index];
      const modalContent = modal?.querySelector<HTMLElement>('.services__modal-content');

      if (!modal || !modalContent) {
        return;
      }

      window.requestAnimationFrame(() => {
        gsap.fromTo(
          modalContent,
          {
            autoAlpha: 0,
            y: 20,
            scale: 0.96,
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.34,
            ease: 'power2.out',
            overwrite: 'auto',
          },
        );
      });
    });
  });
}

export function initMotion(): void {
  if (prefersReducedMotion()) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.config({
    nullTargetWarn: false,
  });

  initHeroMotion();
  initSectionMotion();
  initServicesSectionMotion();
  initQualificationMotion();
  initProjectMotion();
  initSkillsMotion();
  initServicesModalMotion();
}