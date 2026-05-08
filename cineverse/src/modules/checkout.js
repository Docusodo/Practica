import { addBooking } from './auth.js';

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
    // Elimină event listener-ul vechi dacă există
    const newConfirmButton = confirmButton.cloneNode(true);
    confirmButton.parentNode.replaceChild(newConfirmButton, confirmButton);

    newConfirmButton.addEventListener('click', async (event) => {
      event.preventDefault();

      // Dezactivează butonul și schimbă textul pentru a preveni dublarea
      const button = event.currentTarget;
      const originalText = button.innerHTML;
      button.disabled = true;
      button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Se procesează...';

      try {
        const result = addBooking(bookingData);

        // Simulează o mică întârziere pentru a arăta animația
        await new Promise((resolve) => setTimeout(resolve, 500));

        if (result.success) {
          localStorage.removeItem('cineverse_temp_booking');
          window.dispatchEvent(new CustomEvent('navigateToSuccess'));
        } else {
          alert(result.message);
          // Reactivatează butonul în caz de eroare
          button.disabled = false;
          button.innerHTML = originalText;
        }
      } catch (error) {
        console.error('Eroare la procesarea plății:', error);
        alert('A apărut o eroare. Te rugăm să încerci din nou.');
        button.disabled = false;
        button.innerHTML = originalText;
      }
    });
  }
};
