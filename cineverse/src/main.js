import './style.css';
import { updateUILanguage } from './i18n/index.js';
import { initCarousel, refreshCarousel } from './modules/carousel.js';
import { renderComingSoon, refreshComingSoon } from './modules/comingSoon.js';
import { initContactPage } from './modules/contact.js';
import { initLanguageButtons } from './modules/language.js';
import { renderMovieDetails, initReadMore, refreshMovieDetails } from './modules/movieDetails.js';
import { initMoviesGrid, refreshMoviesGrid } from './modules/moviesGrid.js';
import { initRulesPage } from './modules/rules.js';
import { initSchedulePage, refreshSchedule } from './modules/schedule.js';
import { initTheme } from './modules/theme.js';

let currentPage = 'home';
let currentMovieId = null;

const showPage = (pageId, movieId = null) => {
  for (const page of document.querySelectorAll('.page')) {
    page.classList.remove('active');
  }

  const activePage = document.querySelector(`#${pageId}Page`);
  if (activePage) {
    activePage.classList.add('active');
  }

  currentPage = pageId;
  currentMovieId = movieId;

  if (pageId === 'schedule') {
    initSchedulePage();
  } else if (pageId === 'movieDetails' && movieId) {
    renderMovieDetails(movieId);
    initReadMore();
  } else
    switch (pageId) {
      case 'prices': {
        break;
      }
      case 'contact': {
        initContactPage();

        break;
      }
      case 'rules': {
        initRulesPage();

        break;
      }
    }
};

const initNavigation = () => {
  const navLinks = document.querySelectorAll('[data-page]');
  for (const link of navLinks) {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const page = link.dataset.page;
      switch (page) {
        case 'home': {
          showPage('home');

          break;
        }
        case 'schedule': {
          showPage('schedule');

          break;
        }
        case 'prices': {
          showPage('prices');

          break;
        }
        case 'contact': {
          showPage('contact');

          break;
        }
        case 'rules': {
          showPage('rules');

          break;
        }
      }
    });
  }

  const backButton = document.querySelector('#backToHomeBtn');
  if (backButton) {
    backButton.addEventListener('click', () => {
      showPage('home');
    });
  }
};

const initMovieCardListeners = () => {
  document.addEventListener('click', (event) => {
    const card = event.target.closest('.movie-card, .coming-card, .similar-movie-card');
    if (card && card.dataset.movieId) {
      const movieId = Number.parseInt(card.dataset.movieId);
      if (movieId) {
        showPage('movieDetails', movieId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  });
};

window.addEventListener('navigateToMovie', (event) => {
  if (event.detail && event.detail.movieId) {
    showPage('movieDetails', event.detail.movieId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

window.addEventListener('languageChanged', () => {
  if (currentPage === 'home') {
    refreshCarousel();
    refreshMoviesGrid();
    refreshComingSoon();
  } else if (currentPage === 'schedule') {
    refreshSchedule();
  } else if (currentPage === 'movieDetails' && currentMovieId) {
    refreshMovieDetails();
  }
  updateUILanguage();
});

const init = () => {
  initTheme();
  initLanguageButtons();
  initNavigation();
  initCarousel();
  initMoviesGrid();
  renderComingSoon();
  initMovieCardListeners();
  showPage('home');

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
        }
      }
    },
    { threshold: 0.1 }
  );

  for (const element of document.querySelectorAll(
    '.movies-grid, .coming-soon-container, .carousel-section'
  )) {
    observer.observe(element);
  }

  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
  });
};

document.addEventListener('DOMContentLoaded', init);
