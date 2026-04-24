export const initContactPage = () => {
  const contactForm = document.querySelector('#contactForm');
  const formSuccess = document.querySelector('#formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.querySelector('#contactName')?.value;
      const email = document.querySelector('#contactEmail')?.value;
      const message = document.querySelector('#contactMessage')?.value;

      if (name && email && message) {
        contactForm.style.display = 'none';
        formSuccess.style.display = 'block';

        setTimeout(() => {
          contactForm.reset();
          contactForm.style.display = 'block';
          formSuccess.style.display = 'none';
        }, 3000);
      } else {
        alert('Vă rugăm să completați toate câmpurile.');
      }
    });
  }
};
