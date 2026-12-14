export function initServices(): void {
  const modalViews = document.querySelectorAll<HTMLElement>('.services__modal');
  const modalBtns = document.querySelectorAll<HTMLButtonElement>('.services__button');
  const modalCloses = document.querySelectorAll<HTMLButtonElement>('.services__modal-close');

  const openModal = (index: number): void => {
    modalViews[index]?.classList.add('active-modal');
    modalCloses[index]?.focus({ preventScroll: true });
  };

  const closeAllModals = (): void => {
    modalViews.forEach((modal, index) => {
      if (!modal.classList.contains('active-modal')) return;
      modal.classList.remove('active-modal');
      modalBtns[index]?.focus({ preventScroll: true });
    });
  };

  modalBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => openModal(i));
  });

  modalCloses.forEach((closeBtn) => {
    closeBtn.addEventListener('click', closeAllModals);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeAllModals();
  });

  window.addEventListener('click', (event) => {
    modalViews.forEach((modal) => {
      if (event.target === modal) {
        closeAllModals();
      }
    });
  });
}
