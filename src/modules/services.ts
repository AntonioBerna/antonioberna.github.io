export function initServices(): void {
  const modalViews = document.querySelectorAll<HTMLElement>('.services__modal');
  const modalBtns = document.querySelectorAll<HTMLElement>('.services__button');
  const modalCloses = document.querySelectorAll<HTMLElement>('.services__modal-close');

  const openModal = (index: number): void => {
    modalViews[index]?.classList.add('active-modal');
  };

  const closeAllModals = (): void => {
    modalViews.forEach((modal) => modal.classList.remove('active-modal'));
  };

  modalBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => openModal(i));
  });

  modalCloses.forEach((closeBtn) => {
    closeBtn.addEventListener('click', closeAllModals);
  });

  window.addEventListener('click', (event) => {
    modalViews.forEach((modal) => {
      if (event.target === modal) {
        closeAllModals();
      }
    });
  });
}
