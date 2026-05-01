import { movies } from '../data/movies.js';
import { getCurrentLanguage } from '../i18n/index.js';
import { getImageUrl } from '../utils/helpers.js';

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

const getStatusText = (status) => {
  const lang = getCurrentLanguage();
  if (status === 'now_showing') {
    return lang === 'ro' ? 'Acum în cinema' : 'Сейчас в кино';
  }
  return lang === 'ro' ? 'În curând' : 'Скоро';
};

export const populateMoviesFilters = () => {
  const genreSelect = document.querySelector('#moviesGenreFilter');
  const yearSelect = document.querySelector('#moviesYearFilter');
  if (!genreSelect || !yearSelect) return;

  const allGenres = new Set();
  const allYears = new Set();

  for (const movie of movies) {
    for (const genre of movie.genres) {
      allGenres.add(genre);
    }
    allYears.add(movie.year);
  }

  const sortedGenres = [...allGenres].sort();
  genreSelect.innerHTML = '<option value="all">Toate genurile</option>';
  for (const genre of sortedGenres) {
    genreSelect.innerHTML += `<option value="${genre}">${genre}</option>`;
  }

  const sortedYears = [...allYears].sort((a, b) => b - a);
  yearSelect.innerHTML = '<option value="all">Toți anii</option>';
  for (const year of sortedYears) {
    yearSelect.innerHTML += `<option value="${year}">${year}</option>`;
  }
};

const applyFilters = () => {
  const searchTerm = document.querySelector('#moviesSearchInput')?.value.toLowerCase() || '';
  const genre = document.querySelector('#moviesGenreFilter')?.value || 'all';
  const year = document.querySelector('#moviesYearFilter')?.value || 'all';
  const status = document.querySelector('#moviesStatusFilter')?.value || 'all';

  return movies.filter((movie) => {
    const title = getMovieTitle(movie).toLowerCase();

    if (searchTerm && !title.includes(searchTerm)) return false;
    if (genre !== 'all' && !movie.genres.includes(genre)) return false;
    if (year !== 'all' && movie.year !== Number.parseInt(year, 10)) return false;
    if (status !== 'all' && movie.status !== status) return false;

    return true;
  });
};

const renderMoviesGrid = () => {
  const container = document.querySelector('#allMoviesContainer');
  const noResults = document.querySelector('#moviesNoResults');
  if (!container) return;

  const filteredMovies = applyFilters();

  if (filteredMovies.length === 0) {
    container.innerHTML = '';
    if (noResults) noResults.style.display = 'block';
    return;
  }

  if (noResults) noResults.style.display = 'none';

  container.innerHTML = filteredMovies
    .map((movie) => {
      const posterUrl = getImageUrl(movie.poster, getMovieTitle(movie));
      const statusText = getStatusText(movie.status);
      const statusClass = movie.status === 'now_showing' ? 'now-showing' : 'coming-soon';

      return `
      <div class="movie-card" data-movie-id="${movie.id}">
        <img class="movie-poster" src="${posterUrl}" alt="${getMovieTitle(movie)}" loading="lazy" onerror="this.src='https://via.placeholder.com/200x300?text=${encodeURIComponent(getMovieTitle(movie))}'">
        <div class="movie-info">
          <div class="movie-title">${getMovieTitle(movie)}</div>
          <div class="movie-meta">
            <span>${getMovieGenres(movie).split(',')[0]}</span>
            <span class="movie-status ${statusClass}">${statusText}</span>
          </div>
          <div class="movie-meta" style="margin-top: 0.2rem;">
            <span>${movie.year}</span>
            <span>${movie.ageRating}</span>
          </div>
        </div>
      </div>
    `;
    })
    .join('');

  const cards = document.querySelectorAll('#allMoviesContainer .movie-card');
  for (const card of cards) {
    card.addEventListener('click', () => {
      const movieId = card.dataset.movieId;
      if (movieId) {
        window.dispatchEvent(
          new CustomEvent('navigateToMovie', { detail: { movieId: Number.parseInt(movieId, 10) } })
        );
      }
    });
  }
};

const refreshMovies = () => {
  renderMoviesGrid();
};

export const initMoviesFilters = () => {
  const searchInput = document.querySelector('#moviesSearchInput');
  const genreFilter = document.querySelector('#moviesGenreFilter');
  const yearFilter = document.querySelector('#moviesYearFilter');
  const statusFilter = document.querySelector('#moviesStatusFilter');
  const resetButton = document.querySelector('#resetMoviesFiltersBtn');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      if (searchTimeout) clearTimeout(searchTimeout);
      searchTimeout = setTimeout(refreshMovies, 300);
    });
  }
  if (genreFilter) genreFilter.addEventListener('change', refreshMovies);
  if (yearFilter) yearFilter.addEventListener('change', refreshMovies);
  if (statusFilter) statusFilter.addEventListener('change', refreshMovies);

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (genreFilter) genreFilter.value = 'all';
      if (yearFilter) yearFilter.value = 'all';
      if (statusFilter) statusFilter.value = 'all';
      refreshMovies();
    });
  }
};

export const initMoviesPage = () => {
  populateMoviesFilters();
  renderMoviesGrid();
  initMoviesFilters();
};

export const refreshMoviesPage = () => {
  populateMoviesFilters();
  renderMoviesGrid();
};
