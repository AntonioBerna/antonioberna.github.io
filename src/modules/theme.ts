const DARK_THEME = 'dark-theme';
const ICON_THEME = 'uil-sun';
const LS_THEME = 'selected-theme';
const LS_ICON = 'selected-icon';

export function initTheme(): void {
  const themeButton = document.getElementById('theme-button') as HTMLElement;

  const savedTheme = localStorage.getItem(LS_THEME);
  const savedIcon = localStorage.getItem(LS_ICON);

  if (savedTheme === 'dark') {
    document.body.classList.add(DARK_THEME);
  }
  if (savedIcon === 'uil-sun') {
    themeButton.classList.add(ICON_THEME);
  }

  themeButton.addEventListener('click', () => {
    document.body.classList.toggle(DARK_THEME);
    themeButton.classList.toggle(ICON_THEME);
    localStorage.setItem(
      LS_THEME,
      document.body.classList.contains(DARK_THEME) ? 'dark' : 'light',
    );
    localStorage.setItem(
      LS_ICON,
      themeButton.classList.contains(ICON_THEME) ? 'uil-sun' : 'uil-moon',
    );
  });
}
