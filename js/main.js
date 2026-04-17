// -----------------------------------------------
// MOCK DATA (minim 10 filme conform cerințelor)
// -----------------------------------------------
const movies = [
  { id: 1, title: "Gladiatorul 2", titleRu: "Гладиатор 2", originalTitle: "Gladiator II", year: 2026, duration: 148, genres: ["Acțiune", "Dramă"], genresRu: ["Боевик", "Драма"], ageRating: "AP-16", synopsis: "Legenda continuă...", synopsisRu: "Легенда продолжается...", poster: "https://image.tmdb.org/t/p/w500/8gTgw5iX6fZ3vP0F6HqM8z9LqXc.jpg", backdrop: "https://image.tmdb.org/t/p/original/8s6hV9sGqWfYjQ7KpR1eMxZvN2.jpg", trailerUrl: "", cast: [], director: "Ridley Scott", status: "now_showing", premiereDate: "2026-04-10" },
  { id: 2, title: "Dune: Profeția", titleRu: "Дюна: Пророчество", originalTitle: "Dune: Prophecy", year: 2026, duration: 166, genres: ["SF", "Aventură"], genresRu: ["Фантастика", "Приключения"], ageRating: "AP-12", poster: "https://image.tmdb.org/t/p/w500/9d8tYqZxQqR5pVcXfJhKbNlWm3.jpg", backdrop: "https://image.tmdb.org/t/p/original/8YrQ9LmNpJcXvB6HtGfRdEwS2.jpg", status: "now_showing", premiereDate: "2026-04-05" },
  { id: 3, title: "Regatul Furios", titleRu: "Яростное королевство", originalTitle: "Furious Kingdom", year: 2026, duration: 135, genres: ["Acțiune", "Thriller"], genresRu: ["Боевик", "Триллер"], ageRating: "AP-18", poster: "https://image.tmdb.org/t/p/w500/6mT4rQcZxP8yLk3JhGfD1sA2wQ.jpg", backdrop: "", status: "now_showing", premiereDate: "2026-03-28" },
  { id: 4, title: "Inside Out 2", titleRu: "Головоломка 2", originalTitle: "Inside Out 2", year: 2026, duration: 100, genres: ["Animație", "Comedie"], genresRu: ["Мультфильм", "Комедия"], ageRating: "AG", poster: "https://image.tmdb.org/t/p/w500/4qCqAdHqM6vx7Yp9LkRj3nBvXc.jpg", backdrop: "", status: "now_showing", premiereDate: "2026-04-12" },
  { id: 5, title: "Nosferatu", titleRu: "Носферату", originalTitle: "Nosferatu", year: 2026, duration: 132, genres: ["Horror", "Mister"], genresRu: ["Ужасы", "Мистика"], ageRating: "AP-16", poster: "https://image.tmdb.org/t/p/w500/7zV8cLpQrXyMk9NwBvCxZ3LkP0.jpg", backdrop: "", status: "now_showing", premiereDate: "2026-04-01" },
  { id: 6, title: "Mickey 17", titleRu: "Микки 17", originalTitle: "Mickey 17", year: 2026, duration: 139, genres: ["SF", "Dramă"], genresRu: ["Фантастика", "Драма"], ageRating: "AP-12", poster: "https://image.tmdb.org/t/p/w500/1xJpWpRqVcXzLkM9nBvCxZ2wQ.jpg", backdrop: "", status: "coming_soon", premiereDate: "2026-05-20" },
  { id: 7, title: "Joker: Folie à Deux", titleRu: "Джокер: Безумие на двоих", originalTitle: "Joker 2", year: 2026, duration: 141, genres: ["Dramă", "Musical"], genresRu: ["Драма", "Мюзикл"], ageRating: "AP-18", poster: "https://image.tmdb.org/t/p/w500/8gLm9nBvCxZ2wQrYtU1iKjH.jpg", backdrop: "", status: "coming_soon", premiereDate: "2026-06-10" },
  { id: 8, title: "Deadpool 3", titleRu: "Дэдпул 3", originalTitle: "Deadpool & Wolverine", year: 2026, duration: 127, genres: ["Acțiune", "Comedie"], genresRu: ["Боевик", "Комедия"], ageRating: "AP-18", poster: "https://image.tmdb.org/t/p/w500/7yVpQrLkM9nBvCxZ2wQ3rT.jpg", backdrop: "", status: "coming_soon", premiereDate: "2026-07-01" },
  { id: 9, title: "Venom 3", titleRu: "Веном 3", originalTitle: "Venom: Last Dance", year: 2026, duration: 110, genres: ["Acțiune", "SF"], genresRu: ["Боевик", "Фантастика"], ageRating: "AP-16", poster: "https://image.tmdb.org/t/p/w500/3xRcVbNmLkP9oIuYtR1eWqZ.jpg", backdrop: "", status: "now_showing", premiereDate: "2026-03-25" },
  { id: 10, title: "Kung Fu Panda 4", titleRu: "Кунг-фу Панда 4", originalTitle: "Kung Fu Panda 4", year: 2026, duration: 94, genres: ["Animație", "Comedie"], genresRu: ["Мультфильм", "Комедия"], ageRating: "AG", poster: "https://image.tmdb.org/t/p/w500/5cFcVbNmLkP9oIuYtR1eWqZ2.jpg", backdrop: "", status: "coming_soon", premiereDate: "2026-08-15" }
];

// Traduceri pentru interfață
const translations = {
  ro: {
    nav: {
      home: "Acasă",
      schedule: "Program",
      movies: "Filme",
      prices: "Prețuri",
      contact: "Contact",
      rules: "Regulament"
    },
    home: {
      nowShowing: "Acum în cinema",
      grid: "Grid",
      list: "Listă",
      comingSoon: "În curând"
    },
    footer: {
      address: "Str. Cinematografilor 12, Chișinău",
      scheduleTitle: "Program de lucru",
      weekdays: "Lun-Dum: 10:00 - 22:00",
      sunday: "Duminică: 11:00 - 20:00",
      social: "Social Media",
      copyright: "© 2026 CineVerse - Toate drepturile rezervate."
    }
  },
  ru: {
    nav: {
      home: "Главная",
      schedule: "Расписание",
      movies: "Фильмы",
      prices: "Цены",
      contact: "Контакты",
      rules: "Правила"
    },
    home: {
      nowShowing: "Сейчас в кино",
      grid: "Сетка",
      list: "Список",
      comingSoon: "Скоро"
    },
    footer: {
      address: "ул. Кинематографистов 12, Кишинев",
      scheduleTitle: "Режим работы",
      weekdays: "Пн-Вс: 10:00 - 22:00",
      sunday: "Воскресенье: 11:00 - 20:00",
      social: "Соцсети",
      copyright: "© 2026 CineVerse - Все права защищены."
    }
  }
};

let currentLanguage = 'ro';

// Filme pentru carusel (primele 5 now_showing)
const promoMovies = movies.filter(m => m.status === 'now_showing').slice(0, 5);

// Filme Now showing și Coming soon
let nowShowingMovies = movies.filter(m => m.status === 'now_showing');
let comingMovies = movies.filter(m => m.status === 'coming_soon');

// Helper pentru poster URL cu fallback
function getPosterUrl(posterPath, title) {
  if (posterPath && posterPath.startsWith('http')) return posterPath;
  return `https://via.placeholder.com/300x450?text=${encodeURIComponent(title)}`;
}

// Funcție pentru a obține titlul în limba curentă
function getMovieTitle(movie) {
  return currentLanguage === 'ro' ? movie.title : (movie.titleRu || movie.title);
}

// Funcție pentru a obține genurile în limba curentă
function getMovieGenres(movie) {
  if (currentLanguage === 'ro') return movie.genres.join(', ');
  return (movie.genresRu || movie.genres).join(', ');
}

// Funcție pentru a actualiza textul interfeței
function updateUILanguage() {
  // Actualizează toate elementele cu atribut data-i18n
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const path = element.getAttribute('data-i18n');
    const keys = path.split('.');
    let translation = translations[currentLanguage];
    for (let key of keys) {
      translation = translation?.[key];
      if (!translation) break;
    }
    if (translation && typeof translation === 'string') {
      // Păstrează iconițele dacă există
      const icon = element.querySelector('i');
      if (icon) {
        element.innerHTML = '';
        element.appendChild(icon.cloneNode(true));
        element.appendChild(document.createTextNode(' ' + translation));
      } else {
        element.textContent = translation;
      }
    }
  });

  // Actualizează butoanele de limbă active
  document.querySelectorAll('.lang-btn').forEach(btn => {
    if (btn.getAttribute('data-lang') === currentLanguage) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Re-renderează filmele cu noile traduceri
  renderNowShowing();
  renderComingSoon();
  renderCarousel(); // Re-render carusel pentru titluri
}

// Variabile carusel
let currentSlide = 0;
let slideInterval;

// Render Carusel
function renderCarousel() {
  const slidesContainer = document.getElementById('carouselSlides');
  const dotsContainer = document.getElementById('dotsContainer');
  if (!slidesContainer) return;
  
  slidesContainer.innerHTML = '';
  promoMovies.forEach(movie => {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide';
    slide.innerHTML = `
      <img src="${getPosterUrl(movie.backdrop || movie.poster, getMovieTitle(movie))}" alt="${getMovieTitle(movie)}" loading="lazy">
      <div class="carousel-caption">${getMovieTitle(movie)} • ${getMovieGenres(movie)}</div>
    `;
    slidesContainer.appendChild(slide);
  });
  
  dotsContainer.innerHTML = '';
  for (let i = 0; i < promoMovies.length; i++) {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === currentSlide) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
  updateCarousel();
}

function updateCarousel() {
  const slidesContainer = document.getElementById('carouselSlides');
  if (slidesContainer && promoMovies.length) {
    slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll('.dot').forEach((dot, idx) => {
      if (idx === currentSlide) dot.classList.add('active');
      else dot.classList.remove('active');
    });
  }
}

function goToSlide(index) {
  currentSlide = (index + promoMovies.length) % promoMovies.length;
  updateCarousel();
  resetInterval();
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function prevSlide() {
  goToSlide(currentSlide - 1);
}

function resetInterval() {
  if (slideInterval) clearInterval(slideInterval);
  slideInterval = setInterval(() => nextSlide(), 5000);
}

// Render Now Showing cu suport grid/list
let currentView = 'grid';

function renderNowShowing() {
  const container = document.getElementById('nowShowingContainer');
  if (!container) return;
  
  container.className = currentView === 'grid' ? 'movies-grid' : 'movies-list';
  container.innerHTML = '';
  
  nowShowingMovies.forEach(movie => {
    if (currentView === 'grid') {
      const card = document.createElement('div');
      card.className = 'movie-card';
      card.innerHTML = `
        <img class="movie-poster" src="${getPosterUrl(movie.poster, getMovieTitle(movie))}" alt="${getMovieTitle(movie)}" loading="lazy">
        <div class="movie-info">
          <div class="movie-title">${getMovieTitle(movie)}</div>
          <div class="movie-meta"><span>${getMovieGenres(movie)}</span><span>${movie.ageRating}</span></div>
        </div>
      `;
      container.appendChild(card);
    } else {
      const listItem = document.createElement('div');
      listItem.className = 'list-item';
      listItem.innerHTML = `
        <img class="movie-poster" src="${getPosterUrl(movie.poster, getMovieTitle(movie))}" alt="${getMovieTitle(movie)}">
        <div class="movie-info">
          <div class="movie-title">${getMovieTitle(movie)}</div>
          <div>${getMovieGenres(movie)} • ${movie.duration} min • ${movie.ageRating}</div>
        </div>
      `;
      container.appendChild(listItem);
    }
  });
}

// Render "În curând" slider
function renderComingSoon() {
  const slider = document.getElementById('comingSoonSlider');
  if (!slider) return;
  
  slider.innerHTML = '';
  comingMovies.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'coming-card';
    card.innerHTML = `
      <img src="${getPosterUrl(movie.poster, getMovieTitle(movie))}" alt="${getMovieTitle(movie)}" loading="lazy">
      <div class="movie-title" style="margin-top:0.5rem">${getMovieTitle(movie)}</div>
      <div class="premiere-date"><i class="fas fa-calendar"></i> ${movie.premiereDate}</div>
    `;
    slider.appendChild(card);
  });
}

// Dark Mode cu localStorage
function initTheme() {
  const savedTheme = localStorage.getItem('cineverse-theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
  } else if (savedTheme === 'light') {
    document.body.classList.remove('dark');
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.add('dark');
  }
  
  const toggleBtn = document.getElementById('themeToggleBtn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      localStorage.setItem('cineverse-theme', isDark ? 'dark' : 'light');
    });
  }
}

// View toggle buttons
function bindViewToggle() {
  const btns = document.querySelectorAll('.view-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentView = btn.getAttribute('data-view');
      renderNowShowing();
    });
  });
}

// Inițializare limbă și butoane
function initLanguage() {
  const savedLanguage = localStorage.getItem('cineverse-language');
  if (savedLanguage && (savedLanguage === 'ro' || savedLanguage === 'ru')) {
    currentLanguage = savedLanguage;
  }
  
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang === 'ro' || lang === 'ru') {
        currentLanguage = lang;
        localStorage.setItem('cineverse-language', currentLanguage);
        updateUILanguage();
      }
    });
  });
  
  updateUILanguage();
}

// Inițializare pagină principală
function initHomepage() {
  renderCarousel();
  renderNowShowing();
  renderComingSoon();
  bindViewToggle();
  initTheme();
  initLanguage();
  
  const prev = document.getElementById('prevBtn');
  const next = document.getElementById('nextBtn');
  if (prev) prev.addEventListener('click', () => { prevSlide(); resetInterval(); });
  if (next) next.addEventListener('click', () => { nextSlide(); resetInterval(); });
  resetInterval();
  
  // Animații fade-in la scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('fade-in');
    });
  }, { threshold: 0.1 });
  
  document.querySelectorAll('.movies-grid, .coming-soon-slider, .carousel-section').forEach(el => observer.observe(el));
}

// Pornire aplicație
document.addEventListener('DOMContentLoaded', initHomepage);