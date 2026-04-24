import { setLanguage, initLanguage } from '../i18n/index.js';

import { refreshCarousel } from './carousel.js';
import { refreshComingSoon } from './comingSoon.js';
import { refreshMoviesGrid } from './moviesGrid.js';

export const initLanguageButtons = () => {
  initLanguage();

  const langBtns = document.querySelectorAll('.lang-btn');
  for (const button of langBtns) {
    button.addEventListener('click', () => {
      const lang = button.dataset.lang;
      if (lang === 'ro' || lang === 'ru') {
        setLanguage(lang);
        refreshCarousel();
        refreshMoviesGrid();
        refreshComingSoon();
      }
    });
  }
};
