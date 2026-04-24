import { getPromoMovies } from '../data/movies.js';
import { getCurrentLanguage } from '../i18n/index.js';
import { getImageUrl } from '../utils/helpers.js';

let currentSlide = 0;
let slideInterval;
let slides = [];

const getMovieTitle = (movie) => {
  const lang = getCurrentLanguage();
  return lang === 'ro' ? movie.title : movie.titleRu;
};

const getMovieGenres = (movie) => {
  const lang = getCurrentLanguage();
  const genres = lang === 'ro' ? movie.genres : movie.genresRu;
  return genres.join(', ');
};

const renderCarouselSlides = () => {
  const slidesContainer = document.querySelector('#carouselSlides');
  if (!slidesContainer) return;

  const promoMovies = getPromoMovies();
  slidesContainer.innerHTML = '';
  slides = [];

  for (const movie of promoMovies) {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide';
    const imageUrl = getImageUrl(movie.backdrop || movie.poster, getMovieTitle(movie));
    slide.innerHTML = `
      <img src="${imageUrl}" alt="${getMovieTitle(movie)}" loading="lazy" onerror="this.src='https://via.placeholder.com/1280x400?text=${encodeURIComponent(getMovieTitle(movie))}'">
      <div class="carousel-caption">${getMovieTitle(movie)} • ${getMovieGenres(movie)}</div>
    `;
    slidesContainer.append(slide);
    slides.push(slide);
  }
};

const renderDots = () => {
  const dotsContainer = document.querySelector('#dotsContainer');
  if (!dotsContainer) return;

  const promoMovies = getPromoMovies();
  dotsContainer.innerHTML = '';

  for (let index = 0; index < promoMovies.length; index++) {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (index === currentSlide) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.append(dot);
  }
};

const updateCarousel = () => {
  const slidesContainer = document.querySelector('#carouselSlides');
  if (slidesContainer && slides.length > 0) {
    slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
    for (const [index, dot] of document.querySelectorAll('.dot').entries()) {
      if (index === currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    }
  }
};

const goToSlide = (index) => {
  const promoMovies = getPromoMovies();
  currentSlide = (index + promoMovies.length) % promoMovies.length;
  updateCarousel();
  resetInterval();
};

const nextSlide = () => {
  goToSlide(currentSlide + 1);
};

const previousSlide = () => {
  goToSlide(currentSlide - 1);
};

const resetInterval = () => {
  if (slideInterval) clearInterval(slideInterval);
  slideInterval = setInterval(() => nextSlide(), 5000);
};

export const initCarousel = () => {
  renderCarouselSlides();
  renderDots();
  updateCarousel();
  resetInterval();

  const previousButton = document.querySelector('#prevBtn');
  const nextButton = document.querySelector('#nextBtn');

  if (previousButton) {
    previousButton.addEventListener('click', () => {
      previousSlide();
      resetInterval();
    });
  }

  if (nextButton) {
    nextButton.addEventListener('click', () => {
      nextSlide();
      resetInterval();
    });
  }
};

export const refreshCarousel = () => {
  currentSlide = 0;
  renderCarouselSlides();
  renderDots();
  updateCarousel();
  resetInterval();
};
