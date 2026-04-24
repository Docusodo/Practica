import { getNowShowingMovies } from '../data/movies.js';
import { getCurrentLanguage } from '../i18n/index.js';
import { getImageUrl } from '../utils/helpers.js';

let currentView = 'grid';

const getMovieTitle = (movie) => {
  const lang = getCurrentLanguage();
  return lang === 'ro' ? movie.title : movie.titleRu;
};

const getMovieGenres = (movie) => {
  const lang = getCurrentLanguage();
  const genres = lang === 'ro' ? movie.genres : movie.genresRu;
  return genres.join(', ');
};

const renderGridView = (container, movies) => {
  container.className = 'movies-grid';
  container.innerHTML = '';

  for (const movie of movies) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.dataset.movieId = movie.id;
    const posterUrl = getImageUrl(movie.poster, getMovieTitle(movie));
    card.innerHTML = `
      <img class="movie-poster" src="${posterUrl}" alt="${getMovieTitle(movie)}" loading="lazy" onerror="this.src='https://via.placeholder.com/200x300?text=${encodeURIComponent(getMovieTitle(movie))}'">
      <div class="movie-info">
        <div class="movie-title">${getMovieTitle(movie)}</div>
        <div class="movie-meta">
          <span>${getMovieGenres(movie)}</span>
          <span>${movie.ageRating}</span>
        </div>
      </div>
    `;
    container.append(card);
  }
};

const renderListView = (container, movies) => {
  container.className = 'movies-list';
  container.innerHTML = '';

  for (const movie of movies) {
    const listItem = document.createElement('div');
    listItem.className = 'list-item';
    listItem.dataset.movieId = movie.id;
    const posterUrl = getImageUrl(movie.poster, getMovieTitle(movie));
    listItem.innerHTML = `
      <img class="movie-poster" src="${posterUrl}" alt="${getMovieTitle(movie)}" onerror="this.src='https://via.placeholder.com/80x120?text=${encodeURIComponent(getMovieTitle(movie))}'">
      <div class="movie-info">
        <div class="movie-title">${getMovieTitle(movie)}</div>
        <div>${getMovieGenres(movie)} • ${movie.duration} min • ${movie.ageRating}</div>
      </div>
    `;
    container.append(listItem);
  }
};

export const renderNowShowing = () => {
  const container = document.querySelector('#nowShowingContainer');
  if (!container) return;

  const movies = getNowShowingMovies();

  if (currentView === 'grid') {
    renderGridView(container, movies);
  } else {
    renderListView(container, movies);
  }
};

export const initMoviesGrid = () => {
  renderNowShowing();

  const viewBtns = document.querySelectorAll('.view-btn');
  for (const button of viewBtns) {
    button.addEventListener('click', () => {
      for (const b of viewBtns) b.classList.remove('active');
      button.classList.add('active');
      currentView = button.dataset.view;
      renderNowShowing();
    });
  }
};

export const refreshMoviesGrid = () => {
  renderNowShowing();
};
