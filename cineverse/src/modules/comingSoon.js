import { getComingSoonMovies } from '../data/movies.js';
import { getCurrentLanguage } from '../i18n/index.js';
import { getImageUrl } from '../utils/helpers.js';

const getMovieTitle = (movie) => {
  const lang = getCurrentLanguage();
  return lang === 'ro' ? movie.title : movie.titleRu;
};

const getMovieGenres = (movie) => {
  const lang = getCurrentLanguage();
  const genres = lang === 'ro' ? movie.genres : movie.genresRu;
  return genres.join(', ');
};

export const renderComingSoon = () => {
  const container = document.querySelector('#comingSoonSlider');
  if (!container) return;

  const movies = getComingSoonMovies();
  container.className = 'coming-soon-container';
  container.innerHTML = '';

  for (const movie of movies) {
    const card = document.createElement('div');
    card.className = 'coming-card';
    card.dataset.movieId = movie.id;
    const posterUrl = getImageUrl(movie.poster, getMovieTitle(movie));

    card.innerHTML = `
      <img class="movie-poster" src="${posterUrl}" alt="${getMovieTitle(movie)}" loading="lazy" onerror="this.src='https://via.placeholder.com/200x300?text=${encodeURIComponent(getMovieTitle(movie))}'">
      <div class="movie-info">
        <div class="movie-title">${getMovieTitle(movie)}</div>
        <div class="premiere-date">
          <span>${getMovieGenres(movie)}</span>
          <span>📅 ${movie.premiereDate}</span>
        </div>
      </div>
    `;
    container.append(card);
  }
};

export const refreshComingSoon = () => {
  renderComingSoon();
};
