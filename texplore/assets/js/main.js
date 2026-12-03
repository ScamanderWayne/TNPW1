document.addEventListener('DOMContentLoaded', () => {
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