import { getHallById, halls } from '../data/halls.js';
import { getMovieById } from '../data/movies.js';
import { getSessionById } from '../data/sessions.js';
import { getCurrentLanguage } from '../i18n/index.js';

let currentSession = null;
let currentMovie = null;
let currentHall = null;
let selectedSeats = [];
let occupiedSeats = [];

const getMovieTitle = (movie) => {
  const lang = getCurrentLanguage();
  return lang === 'ro' ? movie.title : movie.titleRu;
};

const formatPrice = (price) => {
  return `${price} MDL`;
};

const calculateTotal = () => {
  if (!currentSession) return 0;
  let total = 0;
  for (const seat of selectedSeats) {
    const isVip = currentHall.vipRows.includes(seat.row);
    const price = isVip ? currentSession.basePrice + 50 : currentSession.basePrice;
    total += price;
  }
  return total;
};

const renderSeatGrid = (container) => {
  const { rows, seatsPerRow, vipRows } = currentHall;

  let html = `<div class="screen"><i class="fas fa-film"></i> ECRAN</div><div class="seat-grid">`;

  for (let row = 1; row <= rows; row++) {
    const rowLetter = String.fromCodePoint(64 + row);
    const isVipRow = vipRows.includes(row);

    html += `<div class="seat-row">`;
    html += `<div class="seat-label">${rowLetter}</div>`;

    for (let seatNumber = 1; seatNumber <= seatsPerRow; seatNumber++) {
      const seatId = `${rowLetter}${seatNumber}`;
      const isOccupied = occupiedSeats.includes(seatId);
      const isSelected = selectedSeats.some((s) => s.id === seatId);
      let seatClass = isVipRow ? 'vip' : 'standard';

      if (isOccupied) seatClass = 'occupied';
      if (isSelected) seatClass = 'selected';

      html += `<div class="seat ${seatClass}" data-row="${row}" data-seat="${seatNumber}" data-id="${seatId}">${seatNumber}</div>`;
    }

    html += `</div>`;
  }

  html += `</div>`;
  html += `
    <div class="seat-legend">
      <div class="legend-item"><div class="legend-color standard"></div><span data-i18n="seat.standard">Standard</span></div>
      <div class="legend-item"><div class="legend-color vip"></div><span data-i18n="seat.vip">VIP</span></div>
      <div class="legend-item"><div class="legend-color occupied"></div><span data-i18n="seat.occupied">Ocupat</span></div>
      <div class="legend-item"><div class="legend-color selected"></div><span data-i18n="seat.selected">Selectat</span></div>
    </div>
  `;

  container.innerHTML = html;
};

const updateSidebar = () => {
  const sidebar = document.querySelector('.seat-sidebar');
  if (!sidebar || !currentMovie || !currentSession) return;

  const total = calculateTotal();

  sidebar.innerHTML = `
    <h3><i class="fas fa-ticket-alt"></i> <span data-i18n="seat.summary">Rezumat rezervare</span></h3>
    <div class="seat-summary-item">
      <div class="seat-summary-label"><i class="fas fa-film"></i> <span data-i18n="seat.movie">Film</span></div>
      <div class="seat-summary-value">${getMovieTitle(currentMovie)}</div>
    </div>
    <div class="seat-summary-item">
      <div class="seat-summary-label"><i class="fas fa-calendar"></i> <span data-i18n="seat.date">Dată</span></div>
      <div class="seat-summary-value">${currentSession.date} • ${currentSession.time}</div>
    </div>
    <div class="seat-summary-item">
      <div class="seat-summary-label"><i class="fas fa-door-open"></i> <span data-i18n="seat.hall">Sală</span></div>
      <div class="seat-summary-value">${currentHall.name}</div>
    </div>
    <div class="seat-summary-item">
      <div class="seat-summary-label"><i class="fas fa-chair"></i> <span data-i18n="seat.seats">Locuri selectate</span></div>
      <div class="seat-summary-value" id="selectedSeatsList">
        ${selectedSeats.length === 0 ? '-' : selectedSeats.map((s) => s.id).join(', ')}
      </div>
    </div>
    <div class="seat-total">
      <span data-i18n="seat.total">Total de plată</span>
      <span>${formatPrice(total)}</span>
    </div>
    <button class="continue-btn" id="continueToCheckoutBtn" ${selectedSeats.length === 0 ? 'disabled' : ''}>
      <i class="fas fa-arrow-right"></i> <span data-i18n="seat.continue">Continuă la plată</span>
    </button>
  `;
};

const initSeatEvents = () => {
  const seatMap = document.querySelector('#seatMap');
  if (!seatMap) return;

  seatMap.addEventListener('click', (event) => {
    const seat = event.target.closest('.seat:not(.occupied)');
    if (!seat) return;

    const row = Number.parseInt(seat.getAttribute('data-row'), 10);
    const seatNumber = Number.parseInt(seat.getAttribute('data-seat'), 10);
    const seatId = seat.getAttribute('data-id');
    const isVip = currentHall.vipRows.includes(row);
    const price = isVip ? currentSession.basePrice + 50 : currentSession.basePrice;

    const existingIndex = selectedSeats.findIndex((s) => s.id === seatId);
    if (existingIndex !== -1) {
      selectedSeats.splice(existingIndex, 1);
      seat.classList.remove('selected');
      seat.classList.add(isVip ? 'vip' : 'standard');
    } else {
      selectedSeats.push({ id: seatId, row, seat: seatNumber, price });
      seat.classList.remove(isVip ? 'vip' : 'standard');
      seat.classList.add('selected');
    }

    updateSidebar();
  });
};

const initContinueEvent = () => {
  const seatContainer = document.querySelector('.seat-selection-container');
  if (!seatContainer) return;

  seatContainer.addEventListener('click', (event) => {
    const continueButton = event.target.closest('#continueToCheckoutBtn');
    if (!continueButton || continueButton.disabled) return;

    if (selectedSeats.length > 0) {
      const bookingData = {
        sessionId: currentSession.id,
        movieId: currentMovie.id,
        movieTitle: getMovieTitle(currentMovie),
        moviePoster: currentMovie.poster,
        date: currentSession.date,
        time: currentSession.time,
        hall: currentHall.name,
        format: currentSession.format,
        language: currentSession.language,
        seats: selectedSeats.map((s) => ({ id: s.id, row: s.row, number: s.seat, price: s.price })),
        totalPrice: calculateTotal(),
      };
      localStorage.setItem('cineverse_temp_booking', JSON.stringify(bookingData));
      window.dispatchEvent(new CustomEvent('navigateToCheckout'));
    }
  });
};

export const initSeatSelection = (sessionId) => {
  const session = getSessionById(sessionId);

  if (!session) {
    console.error(`Sesiunea cu id-ul ${sessionId} nu a fost găsită`);
    window.dispatchEvent(new CustomEvent('navigateToHome'));
    return;
  }

  currentSession = session;
  currentMovie = getMovieById(currentSession.movieId);
  currentHall = getHallById(currentSession.hallId) || halls[0];
  occupiedSeats = currentSession.occupiedSeats || [];
  selectedSeats = [];

  const container = document.querySelector('.seat-map-section');
  if (container) {
    if (!document.querySelector('#seatMap')) {
      const seatMapDiv = document.createElement('div');
      seatMapDiv.id = 'seatMap';
      container.appendChild(seatMapDiv);
    }
    renderSeatGrid(document.querySelector('#seatMap'));
    initSeatEvents();
    initContinueEvent();
  }

  updateSidebar();
};

export const refreshSeatSelection = () => {
  if (currentSession && currentMovie && currentHall) {
    const seatMap = document.querySelector('#seatMap');
    if (seatMap) {
      renderSeatGrid(seatMap);
    }
    updateSidebar();
  }
};
