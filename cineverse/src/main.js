import './style.css';
import { updateUILanguage } from './i18n/index.js';
import {
  isAuthenticated,
  getCurrentUser,
  logout,
  login,
  register,
  updateProfile,
  getUserBookings,
  cancelBooking,
} from './modules/auth.js';
import { initCarousel, refreshCarousel } from './modules/carousel.js';
import { initCheckout } from './modules/checkout.js';
import { renderComingSoon, refreshComingSoon } from './modules/comingSoon.js';
import { initContactPage } from './modules/contact.js';
import { initLanguageButtons } from './modules/language.js';
import { renderMovieDetails, initReadMore, refreshMovieDetails } from './modules/movieDetails.js';
import { initMoviesPage, refreshMoviesPage } from './modules/movies.js';
import { initMoviesGrid, refreshMoviesGrid } from './modules/moviesGrid.js';
import { initRulesPage } from './modules/rules.js';
import { initSchedulePage, refreshSchedule } from './modules/schedule.js';
import { initSeatSelection, refreshSeatSelection } from './modules/seatSelection.js';
import { initTheme } from './modules/theme.js';

let currentPage = 'home';
let currentMovieId = null;
let currentSessionId = null;

const requiresAuth = (pageId) => {
  const protectedPages = ['profile', 'history', 'seatSelection', 'checkout'];
  return protectedPages.includes(pageId);
};

const checkAuth = (pageId) => {
  if (requiresAuth(pageId) && !isAuthenticated()) {
    showPage('login');
    return false;
  }
  return true;
};

const showPage = (pageId, movieId = null, sessionId = null) => {
  if (!checkAuth(pageId)) return;

  const pages = document.querySelectorAll('.page');
  for (const page of pages) {
    page.classList.remove('active');
  }

  const activePage = document.querySelector(`#${pageId}Page`);
  if (activePage) {
    activePage.classList.add('active');
  }

  currentPage = pageId;
  currentMovieId = movieId;
  currentSessionId = sessionId;

  if (pageId === 'schedule') {
    initSchedulePage();
  } else if (pageId === 'movies') {
    initMoviesPage();
  } else if (pageId === 'movieDetails' && movieId) {
    renderMovieDetails(movieId);
    initReadMore();
  } else
    switch (pageId) {
      case 'contact': {
        initContactPage();

        break;
      }
      case 'rules': {
        initRulesPage();

        break;
      }
      case 'profile': {
        const user = getCurrentUser();
        if (user) {
          const profileName = document.querySelector('#profileName');
          const profileEmail = document.querySelector('#profileEmail');
          const profilePhone = document.querySelector('#profilePhone');
          if (profileName) profileName.value = user.name;
          if (profileEmail) profileEmail.value = user.email;
          if (profilePhone) profilePhone.value = user.phone || '';
        }

        break;
      }
      case 'history': {
        renderHistory();

        break;
      }
      default: {
        if (pageId === 'seatSelection' && sessionId) {
          initSeatSelection(sessionId);
        } else if (pageId === 'checkout') {
          initCheckout();
        }
      }
    }
};

const renderHistory = () => {
  const bookings = getUserBookings();
  const container = document.querySelector('#historyList');
  const emptyDiv = document.querySelector('#historyEmpty');

  if (!container || !emptyDiv) return;

  if (bookings.length === 0) {
    container.style.display = 'none';
    emptyDiv.style.display = 'block';
    return;
  }

  container.style.display = 'flex';
  emptyDiv.style.display = 'none';

  container.innerHTML = bookings
    .map(
      (booking) => `
    <div class="history-item" data-booking-id="${booking.id}">
      <img class="history-poster" src="${booking.moviePoster || '/images/posters/placeholder.jpg'}" alt="${booking.movieTitle}">
      <div class="history-info">
        <div class="history-title">${booking.movieTitle}</div>
        <div class="history-details">
          <span><i class="fas fa-calendar"></i> ${booking.date}</span>
          <span><i class="fas fa-clock"></i> ${booking.time}</span>
          <span><i class="fas fa-door-open"></i> ${booking.hall}</span>
          <span><i class="fas fa-clapperboard"></i> ${booking.format}</span>
        </div>
        <div class="history-seats"><i class="fas fa-chair"></i> Locuri: ${booking.seats.map((s) => s.id).join(', ')}</div>
        <div class="history-details">
          <span><i class="fas fa-tag"></i> Total: ${booking.totalPrice} MDL</span>
          <span><i class="fas fa-check-circle" style="color: #22c55e;"></i> Confirmat</span>
        </div>
      </div>
      <button class="cancel-btn" data-booking-id="${booking.id}"><i class="fas fa-trash"></i> Anulează</button>
    </div>
  `
    )
    .join('');

  const cancelButtons = document.querySelectorAll('.cancel-btn');
  for (const button of cancelButtons) {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const bookingId = button.dataset.bookingId;
      if (confirm('Sigur dorești să anulezi această rezervare?')) {
        const result = cancelBooking(bookingId);
        alert(result.message);
        if (result.success) {
          renderHistory();
        }
      }
    });
  }
};

const initAuthForms = () => {
  const loginForm = document.querySelector('#loginForm');
  if (loginForm) {
    const newLoginForm = loginForm.cloneNode(true);
    loginForm.parentNode.replaceChild(newLoginForm, loginForm);

    newLoginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = document.querySelector('#loginEmail')?.value || '';
      const password = document.querySelector('#loginPassword')?.value || '';
      const result = login(email, password);
      if (result.success) {
        showPage('home');
        updateNavbarAuth();
      } else {
        alert(result.message);
      }
    });
  }

  const registerForm = document.querySelector('#registerForm');
  if (registerForm) {
    const newRegisterForm = registerForm.cloneNode(true);
    registerForm.parentNode.replaceChild(newRegisterForm, registerForm);

    newRegisterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.querySelector('#registerName')?.value || '';
      const email = document.querySelector('#registerEmail')?.value || '';
      const password = document.querySelector('#registerPassword')?.value || '';
      const confirmPassword = document.querySelector('#registerConfirmPassword')?.value || '';
      const result = register(name, email, password, confirmPassword);
      if (result.success) {
        showPage('home');
        updateNavbarAuth();
      } else {
        alert(result.message);
      }
    });
  }

  const profileForm = document.querySelector('#profileForm');
  if (profileForm) {
    const newProfileForm = profileForm.cloneNode(true);
    profileForm.parentNode.replaceChild(newProfileForm, profileForm);

    newProfileForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.querySelector('#profileName')?.value || '';
      const email = document.querySelector('#profileEmail')?.value || '';
      const phone = document.querySelector('#profilePhone')?.value || '';
      const newPassword = document.querySelector('#profileNewPassword')?.value || '';
      const result = updateProfile(name, email, phone, newPassword);
      alert(result.message);
      if (result.success) {
        const profileNewPassword = document.querySelector('#profileNewPassword');
        if (profileNewPassword) profileNewPassword.value = '';
        updateNavbarAuth();
      }
    });
  }

  const logoutButton = document.querySelector('#logoutBtn');
  if (logoutButton) {
    const newLogoutButton = logoutButton.cloneNode(true);
    logoutButton.parentNode.replaceChild(newLogoutButton, logoutButton);

    newLogoutButton.addEventListener('click', () => {
      logout();
      updateNavbarAuth();
      showPage('home');
    });
  }

  const showRegisterButton = document.querySelector('#showRegisterBtn');
  if (showRegisterButton) {
    const newShowRegisterButton = showRegisterButton.cloneNode(true);
    showRegisterButton.parentNode.replaceChild(newShowRegisterButton, showRegisterButton);

    newShowRegisterButton.addEventListener('click', (event) => {
      event.preventDefault();
      showPage('register');
    });
  }

  const showLoginButton = document.querySelector('#showLoginBtn');
  if (showLoginButton) {
    const newShowLoginButton = showLoginButton.cloneNode(true);
    showLoginButton.parentNode.replaceChild(newShowLoginButton, showLoginButton);

    newShowLoginButton.addEventListener('click', (event) => {
      event.preventDefault();
      showPage('login');
    });
  }
};

const initNavigation = () => {
  const navLinks = document.querySelectorAll('[data-page]');
  for (const link of navLinks) {
    const newLink = link.cloneNode(true);
    link.parentNode.replaceChild(newLink, link);

    newLink.addEventListener('click', (event) => {
      event.preventDefault();
      const page = newLink.dataset.page;
      switch (page) {
        case 'home': {
          showPage('home');

          break;
        }
        case 'schedule': {
          showPage('schedule');

          break;
        }
        case 'movies': {
          showPage('movies');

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
        case 'profile': {
          showPage('profile');

          break;
        }
        case 'history': {
          showPage('history');

          break;
        }
        case 'login': {
          showPage('login');

          break;
        }
        // No default
      }
    });
  }

  const backButton = document.querySelector('#backToHomeBtn');
  if (backButton) {
    const newBackButton = backButton.cloneNode(true);
    backButton.parentNode.replaceChild(newBackButton, backButton);

    newBackButton.addEventListener('click', () => {
      showPage('home');
    });
  }

  const successHomeButton = document.querySelector('#successPage .primary-btn');
  if (successHomeButton) {
    const newSuccessHomeButton = successHomeButton.cloneNode(true);
    successHomeButton.parentNode.replaceChild(newSuccessHomeButton, successHomeButton);

    newSuccessHomeButton.addEventListener('click', (event) => {
      event.preventDefault();
      showPage('home');
    });
  }

  const successHistoryButton = document.querySelector('#successPage .secondary-btn');
  if (successHistoryButton) {
    const newSuccessHistoryButton = successHistoryButton.cloneNode(true);
    successHistoryButton.parentNode.replaceChild(newSuccessHistoryButton, successHistoryButton);

    newSuccessHistoryButton.addEventListener('click', (event) => {
      event.preventDefault();
      showPage('history');
    });
  }

  const historyEmptyButton = document.querySelector('#historyEmpty .primary-btn');
  if (historyEmptyButton) {
    const newHistoryEmptyButton = historyEmptyButton.cloneNode(true);
    historyEmptyButton.parentNode.replaceChild(newHistoryEmptyButton, historyEmptyButton);

    newHistoryEmptyButton.addEventListener('click', (event) => {
      event.preventDefault();
      showPage('movies');
    });
  }
};

const updateNavbarAuth = () => {
  const navLinks = document.querySelector('.nav-links');
  if (!navLinks) return;

  const existingAuthLinks = navLinks.querySelectorAll('.auth-link');
  for (const link of existingAuthLinks) {
    link.remove();
  }

  const languageSwitcher = navLinks.querySelector('.language-switcher');
  const themeToggle = navLinks.querySelector('#themeToggleBtn');

  if (isAuthenticated()) {
    const user = getCurrentUser();

    const profileLink = document.createElement('a');
    profileLink.href = '#';
    profileLink.dataset.page = 'profile';
    profileLink.dataset.i18n = 'nav.profile';
    profileLink.textContent = user.name.split(' ')[0] || 'Profil';
    profileLink.classList.add('auth-link');

    const historyLink = document.createElement('a');
    historyLink.href = '#';
    historyLink.dataset.page = 'history';
    historyLink.dataset.i18n = 'nav.history';
    historyLink.textContent = '📋';
    historyLink.classList.add('auth-link');

    if (languageSwitcher) {
      languageSwitcher.before(historyLink);
      languageSwitcher.before(profileLink);
    } else if (themeToggle) {
      themeToggle.before(historyLink);
      themeToggle.before(profileLink);
    } else {
      navLinks.append(profileLink);
      navLinks.append(historyLink);
    }
  } else {
    const loginLink = document.createElement('a');
    loginLink.href = '#';
    loginLink.dataset.page = 'login';
    loginLink.dataset.i18n = 'nav.login';
    loginLink.textContent = '🔑';
    loginLink.classList.add('auth-link');

    if (languageSwitcher) {
      languageSwitcher.before(loginLink);
    } else if (themeToggle) {
      themeToggle.before(loginLink);
    } else {
      navLinks.append(loginLink);
    }
  }

  initNavigation();
  initAuthForms();
};

const initMovieCardListeners = () => {
  document.addEventListener('click', (event) => {
    const card = event.target.closest('.movie-card, .coming-card, .similar-movie-card');
    if (card && Object.hasOwn(card.dataset, 'movieId')) {
      const movieId = Number.parseInt(card.dataset.movieId, 10);
      if (movieId) {
        showPage('movieDetails', movieId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  });
};

if (window._navigateToSeatSelectionHandler) {
  window.removeEventListener('navigateToSeatSelection', window._navigateToSeatSelectionHandler);
  window.removeEventListener('navigateToCheckout', window._navigateToCheckoutHandler);
  window.removeEventListener('navigateToSuccess', window._navigateToSuccessHandler);
  window.removeEventListener('navigateToLogin', window._navigateToLoginHandler);
  window.removeEventListener('navigateToMovie', window._navigateToMovieHandler);
  window.removeEventListener('navigateToHome', window._navigateToHomeHandler);
}

window._navigateToSeatSelectionHandler = (event) => {
  if (event.detail && event.detail.sessionId) {
    showPage('seatSelection', null, event.detail.sessionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

window._navigateToCheckoutHandler = () => {
  showPage('checkout');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window._navigateToSuccessHandler = () => {
  showPage('success');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window._navigateToLoginHandler = () => {
  showPage('login');
};

window._navigateToMovieHandler = (event) => {
  if (event.detail && event.detail.movieId) {
    showPage('movieDetails', event.detail.movieId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

window._navigateToHomeHandler = () => {
  showPage('home');
};

window.addEventListener('navigateToSeatSelection', window._navigateToSeatSelectionHandler);
window.addEventListener('navigateToCheckout', window._navigateToCheckoutHandler);
window.addEventListener('navigateToSuccess', window._navigateToSuccessHandler);
window.addEventListener('navigateToLogin', window._navigateToLoginHandler);
window.addEventListener('navigateToMovie', window._navigateToMovieHandler);
window.addEventListener('navigateToHome', window._navigateToHomeHandler);

window.addEventListener('languageChanged', () => {
  switch (currentPage) {
    case 'home': {
      refreshCarousel();
      refreshMoviesGrid();
      refreshComingSoon();

      break;
    }
    case 'schedule': {
      refreshSchedule();

      break;
    }
    case 'movies': {
      refreshMoviesPage();

      break;
    }
    default: {
      if (currentPage === 'movieDetails' && currentMovieId) {
        refreshMovieDetails();
      } else if (currentPage === 'seatSelection' && currentSessionId) {
        refreshSeatSelection();
      } else if (currentPage === 'history') {
        renderHistory();
      }
    }
  }
  updateUILanguage();
  initAuthForms();
});

const init = () => {
  initTheme();
  initLanguageButtons();
  initCarousel();
  initMoviesGrid();
  renderComingSoon();
  initMovieCardListeners();
  updateNavbarAuth();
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

  const elementsToObserve = document.querySelectorAll(
    '.movies-grid, .coming-soon-container, .carousel-section'
  );
  for (const element of elementsToObserve) {
    observer.observe(element);
  }

  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
  });
};

document.addEventListener('DOMContentLoaded', init);
