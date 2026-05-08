export const initContactPage = () => {
  const contactForm = document.querySelector('#contactForm');
  const formSuccess = document.querySelector('#formSuccess');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      
      const name = document.querySelector('#contactName')?.value.trim();
      const email = document.querySelector('#contactEmail')?.value.trim();
      const message = document.querySelector('#contactMessage')?.value.trim();
      
     
      if (!name) {
        alert('Te rugăm să introduci numele tău.');
        return;
      }
      
      if (name.length < 2) {
        alert('Numele trebuie să aibă cel puțin 2 caractere.');
        return;
      }
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        alert('Te rugăm să introduci o adresă de email validă.');
        return;
      }
      
      if (!message) {
        alert('Te rugăm să introduci un mesaj.');
        return;
      }
      
      if (message.length < 10) {
        alert('Mesajul trebuie să aibă cel puțin 10 caractere.');
        return;
      }
      
   
      contactForm.style.display = 'none';
      if (formSuccess) formSuccess.style.display = 'block';
      
      setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = 'block';
        if (formSuccess) formSuccess.style.display = 'none';
      }, 3000);
    });
  }
};