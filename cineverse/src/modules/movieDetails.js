import { getHallById } from '../data/halls.js';
import { getMovieById, getSimilarMovies } from '../data/movies.js';
import { getSessionsByMovieId } from '../data/sessions.js';
import { getCurrentLanguage } from '../i18n/index.js';
import { getImageUrl } from '../utils/helpers.js';

import { isAuthenticated } from './auth.js';

let currentMovieId = null;

const getMovieTitle = (movie) => {
  const lang = getCurrentLanguage();
  return lang === 'ro' ? movie.title : movie.titleRu;
};

const getMovieSynopsis = (movie) => {
  const lang = getCurrentLanguage();
  return lang === 'ro' ? movie.synopsis : movie.synopsisRu;
};

const getMovieGenres = (movie) => {
  const lang = getCurrentLanguage();
  const genres = lang === 'ro' ? movie.genres : movie.genresRu;
  return genres;
};

const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}min`;
};

const groupSessionsByDate = (sessions) => {
  const grouped = {};
  for (const session of sessions) {
    if (!grouped[session.date]) {
      grouped[session.date] = [];
    }
    grouped[session.date].push(session);
  }
  return grouped;
};

export const renderMovieDetails = (movieId) => {
  currentMovieId = movieId;
  const movie = getMovieById(movieId);
  if (!movie) return;

  const backdropElement = document.querySelector('#movieBackdrop');
  const backdropUrl = getImageUrl(movie.backdrop || movie.poster, getMovieTitle(movie));
  backdropElement.style.backgroundImage = `linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.9)), url(${backdropUrl})`;
  backdropElement.style.backgroundSize = 'cover';
  backdropElement.style.backgroundPosition = 'center';

  const posterElement = document.querySelector('#moviePoster');
  posterElement.src = getImageUrl(movie.poster, getMovieTitle(movie));
  posterElement.alt = getMovieTitle(movie);

  document.querySelector('#movieTitle').textContent = getMovieTitle(movie);
  document.querySelector('#movieOriginalTitle').textContent = movie.originalTitle;
  document.querySelector('#movieYear').textContent = movie.year;
  document.querySelector('#movieDuration').textContent = formatDuration(movie.duration);
  document.querySelector('#movieAgeRating').textContent = movie.ageRating;

  const genres = getMovieGenres(movie);
  const genresHtml = genres.map((genre) => `<span class="genre-tag">${genre}</span>`).join('');
  document.querySelector('#movieGenres').innerHTML = genresHtml;
  document.querySelector('#movieDirector').textContent = movie.director;

  const synopsis = getMovieSynopsis(movie);
  document.querySelector('#movieSynopsis').textContent = synopsis;

  const trailerIframe = document.querySelector('#trailerIframe');
  if (movie.trailerUrl && movie.trailerUrl.includes('youtube.com/embed')) {
    trailerIframe.src = movie.trailerUrl;
  } else if (movie.trailerUrl) {
    trailerIframe.src = movie.trailerUrl;
  } else {
    trailerIframe.src = '';
    const trailerContainer = document.querySelector('#trailerContainer');
    if (trailerContainer) {
      trailerContainer.innerHTML =
        '<div class="no-trailer"><i class="fab fa-youtube"></i><p>Trailer indisponibil</p></div>';
    }
  }

  renderCast(movie.cast);
  renderSessions(movieId);
  renderSimilarMovies(movie);
};

const renderCast = (cast) => {
  const castGrid = document.querySelector('#castGrid');
  if (!castGrid) return;

  if (!cast || cast.length === 0) {
    castGrid.innerHTML =
      '<div class="no-cast"><p>Informații despre distribuție indisponibile</p></div>';
    return;
  }

  castGrid.innerHTML = cast
    .map(
      (actor) => `
    <div class="cast-card">
      <div class="cast-photo-placeholder">
        <i class="fas fa-user-circle"></i>
      </div>
      <div class="cast-info">
        <div class="cast-name">${actor.name}</div>
        <div class="cast-role">${actor.role}</div>
      </div>
    </div>
  `
    )
    .join('');
};

const renderSessions = (movieId) => {
  const sessionsContainer = document.querySelector('#sessionsGrouped');
  if (!sessionsContainer) return;

  const sessions = getSessionsByMovieId(movieId);

  if (sessions.length === 0) {
    sessionsContainer.innerHTML =
      '<div class="no-sessions"><p>Nu există seansuri disponibile pentru acest film.</p></div>';
    return;
  }

  const grouped = groupSessionsByDate(sessions);
  const today = new Date().toISOString().split('T')[0];

  sessionsContainer.innerHTML = Object.keys(grouped)
    .sort()
    .map((date) => {
      const isToday = date === today;
      const dateObject = new Date(date);
      const formattedDate = dateObject.toLocaleDateString('ro-RO', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

      return `
      <div class="session-group">
        <div class="session-date">
          <i class="fas fa-calendar-alt"></i>
          <span>${isToday ? 'AZI, ' : ''}${formattedDate}</span>
        </div>
        <div class="session-times">
          ${grouped[date]
            .map((session) => {
              const hall = getHallById(session.hallId);
              return `
              <div class="session-card" data-session-id="${session.id}">
                <div class="session-time">
                  <i class="fas fa-clock"></i> ${session.time}
                </div>
                <div class="session-details">
                  <span class="session-format"><i class="fas fa-clapperboard"></i> ${session.format}</span>
                  <span class="session-language"><i class="fas fa-language"></i> ${session.language.toUpperCase()}</span>
                  <span class="session-hall"><i class="fas fa-door-open"></i> ${hall?.name || 'Sala'}</span>
                  <span class="session-price"><i class="fas fa-tag"></i> ${session.basePrice} MDL</span>
                </div>
                <button class="book-session-btn" data-session-id="${session.id}">
                  <i class="fas fa-ticket-alt"></i> Rezervă
                </button>
              </div>
            `;
            })
            .join('')}
        </div>
      </div>
    `;
    })
    .join('');

  const bookButtons = document.querySelectorAll('.book-session-btn');
  for (const button of bookButtons) {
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
};

const renderSimilarMovies = (movie) => {
  const similarContainer = document.querySelector('#similarMoviesGrid');
  if (!similarContainer) return;

  const similarMovies = getSimilarMovies(movie, 4);

  if (similarMovies.length === 0) {
    similarContainer.innerHTML = '<div class="no-similar"><p>Nu există filme similare.</p></div>';
    return;
  }

  similarContainer.innerHTML = similarMovies
    .map((similar) => {
      const posterUrl = getImageUrl(similar.poster, getMovieTitle(similar));
      return `
      <div class="similar-movie-card" data-movie-id="${similar.id}">
        <img src="${posterUrl}" alt="${getMovieTitle(similar)}" onerror="this.src='https://via.placeholder.com/200x300?text=${encodeURIComponent(getMovieTitle(similar))}'">
        <div class="similar-movie-info">
          <div class="similar-movie-title">${getMovieTitle(similar)}</div>
          <div class="similar-movie-year">${similar.year}</div>
        </div>
      </div>
    `;
    })
    .join('');

  const similarCards = document.querySelectorAll('.similar-movie-card');
  for (const card of similarCards) {
    card.addEventListener('click', () => {
      const newMovieId = Number.parseInt(card.dataset.movieId, 10);
      if (newMovieId) {
        renderMovieDetails(newMovieId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
};

export const initReadMore = () => {
  const readMoreButton = document.querySelector('#readMoreBtn');
  const synopsisText = document.querySelector('#movieSynopsis');

  if (readMoreButton && synopsisText) {
    readMoreButton.addEventListener('click', () => {
      synopsisText.classList.toggle('expanded');
      readMoreButton.innerHTML = synopsisText.classList.contains('expanded')
        ? `<span data-i18n="movie.readLess">Arată mai puțin</span> <i class="fas fa-chevron-up"></i>`
        : `<span data-i18n="movie.readMore">Citește mai mult</span> <i class="fas fa-chevron-down"></i>`;
    });
  }
};

export const refreshMovieDetails = () => {
  if (currentMovieId) {
    renderMovieDetails(currentMovieId);
  }
};
