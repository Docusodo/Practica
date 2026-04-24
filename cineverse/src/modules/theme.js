export const initTheme = () => {
  const savedTheme = localStorage.getItem('cineverse-theme');

  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
  } else if (savedTheme === 'light') {
    document.body.classList.remove('dark');
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.add('dark');
  }

  const toggleButton = document.querySelector('#themeToggleBtn');
  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      localStorage.setItem('cineverse-theme', isDark ? 'dark' : 'light');
    });
  }
};
