import { addBooking } from './auth.js';

let isProcessing = false;

export const initCheckout = () => {
  const bookingData = JSON.parse(localStorage.getItem('cineverse_temp_booking'));
  if (!bookingData) {
    window.dispatchEvent(new CustomEvent('navigateToHome'));
    return;
  }

  const container = document.querySelector('#checkoutSummary');
  if (!container) return;

  container.innerHTML = `
    <div class="checkout-item">
      <span><strong><span data-i18n="checkout.movie">Film</span></strong></span>
      <span>${bookingData.movieTitle}</span>
    </div>
    <div class="checkout-item">
      <span><strong><span data-i18n="checkout.dateTime">Dată și oră</span></strong></span>
      <span>${bookingData.date} • ${bookingData.time}</span>
    </div>
    <div class="checkout-item">
      <span><strong><span data-i18n="checkout.hall">Sală</span></strong></span>
      <span>${bookingData.hall}</span>
    </div>
    <div class="checkout-item">
      <span><strong><span data-i18n="checkout.format">Format</span></strong></span>
      <span>${bookingData.format} • ${bookingData.language.toUpperCase()}</span>
    </div>
    <div class="checkout-item">
      <span><strong><span data-i18n="checkout.seats">Locuri</span></strong></span>
      <span>${bookingData.seats.map((s) => s.id).join(', ')}</span>
    </div>
    <div class="checkout-item">
      <span><strong><span data-i18n="checkout.total">Total</span></strong></span>
      <span style="font-size: 1.3rem; color: var(--accent); font-weight: 700;">${bookingData.totalPrice} MDL</span>
    </div>
  `;

  const confirmButton = document.querySelector('#confirmPaymentBtn');
  if (confirmButton) {
    const newConfirmButton = confirmButton.cloneNode(true);
    confirmButton.parentNode.replaceChild(newConfirmButton, confirmButton);

    newConfirmButton.addEventListener('click', (event) => {
      event.preventDefault();

      if (isProcessing) return;
      isProcessing = true;

      const result = addBooking(bookingData);
      if (result.success) {
        localStorage.removeItem('cineverse_temp_booking');
        window.dispatchEvent(new CustomEvent('navigateToSuccess'));
      } else {
        alert(result.message);
      }

      isProcessing = false;
    });
  }
};
