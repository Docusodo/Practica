export const initRulesPage = () => {
  const accordionItems = document.querySelectorAll('.accordion-item');

  for (const item of accordionItems) {
    const header = item.querySelector('.accordion-header');
    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      for (const index of accordionItems) index.classList.remove('active');
      if (!isActive) {
        item.classList.add('active');
      }
    });
  }

  if (accordionItems.length > 0) {
    accordionItems[0].classList.add('active');
  }
};
