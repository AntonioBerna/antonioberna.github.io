export function initContact(): void {
  const form = document.getElementById('form') as HTMLFormElement;
  const submitBtn = document.getElementById('contact-submit') as HTMLButtonElement;
  const nextInput = document.getElementById('form-next') as HTMLInputElement;

  if (nextInput) {
    nextInput.value = `${window.location.origin}/#contact`;
  }

  submitBtn.addEventListener('click', (event) => {
    event.preventDefault();

    const name = form.querySelector<HTMLInputElement>('input[name="name"]')!;
    const email = form.querySelector<HTMLInputElement>('input[name="email"]')!;
    const project = form.querySelector<HTMLInputElement>('input[name="project"]')!;
    const message = form.querySelector<HTMLTextAreaElement>('textarea[name="message"]')!;

    const nameError = document.getElementById('nameError') as HTMLSpanElement;
    const emailError = document.getElementById('emailError') as HTMLSpanElement;
    const projectError = document.getElementById('projectError') as HTMLSpanElement;
    const messageError = document.getElementById('messageError') as HTMLSpanElement;

    nameError.textContent = '';
    emailError.textContent = '';
    projectError.textContent = '';
    messageError.textContent = '';

    let isValid = true;

    if (!name.value.trim()) {
      isValid = false;
      nameError.textContent = 'Name is required.';
    }
    if (!email.value.trim()) {
      isValid = false;
      emailError.textContent = 'Email is required.';
    }
    if (!project.value.trim()) {
      isValid = false;
      projectError.textContent = 'Project is required.';
    }
    if (!message.value.trim()) {
      isValid = false;
      messageError.textContent = 'Message is required.';
    }

    if (isValid) {
      form.requestSubmit();
    }
  });
}
