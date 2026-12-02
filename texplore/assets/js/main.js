/* Hlavní JavaScript – TeXplore */
document.addEventListener('DOMContentLoaded', () => {
  // ===== Dark mode =====
  const themeToggles = document.querySelectorAll('.header__theme-toggle');
  const html = document.documentElement;
  const STORAGE_KEY = 'texplore-theme';

  // Inicializace – načtení uložené preference nebo systémového nastavení
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
  }

  // Přepínání režimu
  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem(STORAGE_KEY, next);
    });
  });

  // ===== Hamburger menu – zavření po kliknutí na odkaz =====
  const hamburgerDetails = document.querySelector('.header__hamburger');
  if (hamburgerDetails) {
    const navLinks = hamburgerDetails.querySelectorAll('.header__nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerDetails.removeAttribute('open');
      });
    });
  }

  // ===== Formulář – základní validace a focus na chyby =====
  const forms = document.querySelectorAll('.form[data-validate]');
  forms.forEach(form => {
    form.addEventListener('submit', (event) => {
      const invalidFields = form.querySelectorAll(':user-invalid');
      if (invalidFields.length > 0) {
        event.preventDefault();
        invalidFields[0].focus();
      }
    });
  });
});