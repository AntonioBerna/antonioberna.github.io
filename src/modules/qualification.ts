export function initQualification(): void {
  const tabs = document.querySelectorAll<HTMLElement>('[data-target]');
  const tabContents = document.querySelectorAll<HTMLElement>('[data-content]');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.dataset['target'];
      if (!targetId) return;

      const target = document.querySelector<HTMLElement>(targetId);

      tabContents.forEach((content) => content.classList.remove('qualification__active'));
      target?.classList.add('qualification__active');

      tabs.forEach((t) => t.classList.remove('qualification__active'));
      tab.classList.add('qualification__active');
    });
  });
}
