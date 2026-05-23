export function initSkills(): void {
  const skillsHeaders = document.querySelectorAll<HTMLElement>('.skills__header');

  skillsHeaders.forEach((header) => {
    header.addEventListener('click', function () {
      const parentContent = this.parentElement as HTMLElement;
      const isOpen = parentContent.classList.contains('skills__open');

      // Close all
      document.querySelectorAll<HTMLElement>('.skills__content').forEach((content) => {
        content.classList.remove('skills__open');
        content.classList.add('skills__close');
      });

      // Toggle clicked one
      if (!isOpen) {
        parentContent.classList.remove('skills__close');
        parentContent.classList.add('skills__open');
      }
    });
  });
}
