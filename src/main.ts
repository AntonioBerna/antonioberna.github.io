import { initNav, initScrollEffects } from './modules/nav';
import { initTheme } from './modules/theme';
import { initSkills } from './modules/skills';
import { initQualification } from './modules/qualification';
import { initServices } from './modules/services';
import { initContact } from './modules/contact';
import { initMotion } from './modules/motion';

window.addEventListener('pagehide', (event) => {
  if (event.persisted) {
    console.log('Page is being cached for bfcache.');
  }
});

initNav();
initScrollEffects();
initTheme();
initSkills();
initQualification();
initServices();
initContact();
initMotion();

