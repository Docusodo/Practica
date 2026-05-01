import { getHallById } from '../data/halls.js';
import { getMovieById } from '../data/movies.js';
import { getSessionsByDate } from '../data/sessions.js';
import { getCurrentLanguage } from '../i18n/index.js';
import { getImageUrl } from '../utils/helpers.js';

import { isAuthenticated } from './auth.js';

let currentDate = new Date().toISOString().split('T')[0];
let searchTimeout;

const getMovieTitle = (movie) => {
  const lang = getCurrentLanguage();
  return lang === 'ro' ? movie.title : movie.titleRu;
};

const getMovieGenres = (movie) => {
  const lang = getCurrentLanguage();
  const genres = lang === 'ro' ? movie.genres : movie.genresRu;
  return genres.join(', ');
};

const formatTime = (time) => time;

const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}min`;
};

const applyFilters = (sessions) => {
  const searchTerm = document.querySelector('#searchInput')?.value.toLowerCase() || '';
  const genre = document.querySelector('#genreFilter')?.value || 'all';
  const language = document.querySelector('#languageFilter')?.value || 'all';
  const format = document.querySelector('#formatFilter')?.value || 'all';
  const startTime = document.querySelector('#startTime')?.value || '00:00';
  const endTime = document.querySelector('#endTime')?.value || '23:59';

  return sessions.filter((session) => {
    const movie = getMovieById(session.movieId);
    if (!movie) return false;

    if (searchTerm) {
      const title = getMovieTitle(movie).toLowerCase();
      if (!title.includes(searchTerm)) return false;
    }
    if (genre !== 'all' && !movie.genres.includes(genre)) return false;
    if (language !== 'all' && session.language !== language) return false;
    if (format !== 'all' && session.format !== format) return false;
    if (session.time < startTime || session.time > endTime) return false;
    return true;
  });
};

const renderSchedule = () => {
  const container = document.querySelector('#scheduleList');
  const noResults = document.querySelector('#noResults');
  if (!container) return;

  const sessions = getSessionsByDate(currentDate);
  const filteredSessions = applyFilters(sessions);

  if (filteredSessions.length === 0) {
    container.innerHTML = '';
    if (noResults) noResults.style.display = 'block';
    return;
  }

  if (noResults) noResults.style.display = 'none';

  container.innerHTML = filteredSessions
    .map((session) => {
      const movie = getMovieById(session.movieId);
      const hall = getHallById(session.hallId);
      const posterUrl = getImageUrl(movie.poster, getMovieTitle(movie));

      return `
      <div class="schedule-item" data-movie-id="${movie.id}">
        <div class="schedule-poster">
          <img src="${posterUrl}" alt="${getMovieTitle(movie)}" onerror="this.src='https://via.placeholder.com/80x120?text=${encodeURIComponent(getMovieTitle(movie))}'">
        </div>
        <div class="schedule-info">
          <h3 class="schedule-title">${getMovieTitle(movie)}</h3>
          <div class="schedule-meta">
            <span class="schedule-genre">${getMovieGenres(movie)}</span>
            <span class="schedule-age">${movie.ageRating}</span>
            <span class="schedule-duration">${formatDuration(movie.duration)}</span>
          </div>
          <div class="schedule-details">
            <span><i class="fas fa-video"></i> ${session.format}</span>
            <span><i class="fas fa-language"></i> ${session.language.toUpperCase()}</span>
            <span><i class="fas fa-door-open"></i> ${hall?.name || 'Sala'}</span>
          </div>
        </div>
        <div class="schedule-time">
          <div class="time-badge">${formatTime(session.time)}</div>
          <button class="buy-ticket-btn" data-session-id="${session.id}">
            <i class="fas fa-ticket-alt"></i> <span data-i18n="schedule.buy">Cumpără</span>
          </button>
        </div>
      </div>
    `;
    })
    .join('');

  const buyButtons = document.querySelectorAll('.buy-ticket-btn');
  for (const button of buyButtons) {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const sessionId = button.dataset.sessionId;

      if (!isAuthenticated()) {
        alert('Trebuie să fii autentificat pentru a rezerva bilete!');
        window.dispatchEvent(new CustomEvent('navigateToLogin'));
        return;
      }

      window.dispatchEvent(
        new CustomEvent('navigateToSeatSelection', {
          detail: { sessionId: Number.parseInt(sessionId, 10) },
        })
      );
    });
  }

  const scheduleItems = document.querySelectorAll('.schedule-item');
  for (const item of scheduleItems) {
    item.addEventListener('click', (event) => {
      // Evită dacă s-a făcut click pe buton
      if (event.target.closest('.buy-ticket-btn')) return;
      const movieId = item.dataset.movieId;
      if (movieId) {
        window.dispatchEvent(
          new CustomEvent('navigateToMovie', { detail: { movieId: Number.parseInt(movieId, 10) } })
        );
      }
    });
  }
};

const refreshSchedule = () => {
  renderSchedule();
};

export const renderDateSelector = () => {
  const container = document.querySelector('#datesContainer');
  if (!container) return;

  const dates = [];
  const today = new Date();

  for (let index = 0; index < 14; index++) {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    const dateString = date.toISOString().split('T')[0];
    const dayName = date.toLocaleDateString('ro-RO', { weekday: 'short' });
    const dayNumber = date.getDate();
    const month = date.toLocaleDateString('ro-RO', { month: 'short' });

    dates.push({
      date: dateString,
      display: `${dayName.toUpperCase()} ${dayNumber} ${month}`,
      isToday: index === 0,
    });
  }

  container.innerHTML = dates
    .map(
      (d) => `
    <button class="date-btn ${d.date === currentDate ? 'active' : ''}" data-date="${d.date}">
      <span class="date-day">${d.display.split(' ')[0]}</span>
      <span class="date-num">${d.display.split(' ')[1]}</span>
      <span class="date-month">${d.display.split(' ')[2]}</span>
      ${d.isToday ? '<span class="date-today">AZI</span>' : ''}
    </button>
  `
    )
    .join('');

  const dateButtons = document.querySelectorAll('.date-btn');
  for (const button of dateButtons) {
    button.addEventListener('click', () => {
      currentDate = button.dataset.date;
      renderDateSelector();
      renderSchedule();
    });
  }

  const previousButton = document.querySelector('#prevDateBtn');
  const nextButton = document.querySelector('#nextDateBtn');
  if (previousButton) {
    previousButton.addEventListener('click', () => {
      const previousDate = new Date(currentDate);
      previousDate.setDate(previousDate.getDate() - 1);
      currentDate = previousDate.toISOString().split('T')[0];
      renderDateSelector();
      renderSchedule();
    });
  }
  if (nextButton) {
    nextButton.addEventListener('click', () => {
      const nextDate = new Date(currentDate);
      nextDate.setDate(nextDate.getDate() + 1);
      currentDate = nextDate.toISOString().split('T')[0];
      renderDateSelector();
      renderSchedule();
    });
  }
};

export const populateGenreFilter = () => {
  const genreSelect = document.querySelector('#genreFilter');
  if (!genreSelect) return;

  const allGenres = new Set();
  for (let index = 1; index <= 10; index++) {
    const movie = getMovieById(index);
    if (movie) {
      for (const genre of movie.genres) {
        allGenres.add(genre);
      }
    }
  }

  genreSelect.innerHTML = '<option value="all">Toate genurile</option>';
  const sortedGenres = [...allGenres].sort();
  for (const genre of sortedGenres) {
    genreSelect.innerHTML += `<option value="${genre}">${genre}</option>`;
  }
};

export const initScheduleFilters = () => {
  const searchInput = document.querySelector('#searchInput');
  const genreFilter = document.querySelector('#genreFilter');
  const languageFilter = document.querySelector('#languageFilter');
  const formatFilter = document.querySelector('#formatFilter');
  const startTime = document.querySelector('#startTime');
  const endTime = document.querySelector('#endTime');
  const resetButton = document.querySelector('#resetFiltersBtn');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      if (searchTimeout) clearTimeout(searchTimeout);
      searchTimeout = setTimeout(refreshSchedule, 300);
    });
  }
  if (genreFilter) genreFilter.addEventListener('change', refreshSchedule);
  if (languageFilter) languageFilter.addEventListener('change', refreshSchedule);
  if (formatFilter) formatFilter.addEventListener('change', refreshSchedule);
  if (startTime) startTime.addEventListener('change', refreshSchedule);
  if (endTime) endTime.addEventListener('change', refreshSchedule);

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (genreFilter) genreFilter.value = 'all';
      if (languageFilter) languageFilter.value = 'all';
      if (formatFilter) formatFilter.value = 'all';
      if (startTime) startTime.value = '00:00';
      if (endTime) endTime.value = '23:59';
      refreshSchedule();
    });
  }
};

export const initSchedulePage = () => {
  renderDateSelector();
  populateGenreFilter();
  renderSchedule();
  initScheduleFilters();
};

export { refreshSchedule };
