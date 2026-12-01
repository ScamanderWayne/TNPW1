document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.querySelector('.header__theme-toggle');
  const html = document.documentElement;

  // Načtení uloženého režimu z localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    html.classList.add(savedTheme);
  }

  // Přepínání režimu
  themeToggle.addEventListener('click', () => {
    if (html.classList.contains('dark-mode')) {
      html.classList.remove('dark-mode');
      localStorage.setItem('theme', '');
    } else {
      html.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark-mode');
    }
  });
});
