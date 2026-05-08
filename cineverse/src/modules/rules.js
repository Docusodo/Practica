export const initRulesPage = () => {
  const accordion = document.querySelector('#rulesAccordion');
  if (!accordion) return;
  
  accordion.addEventListener('click', (event) => {
    const header = event.target.closest('.accordion-header');
    if (!header) return;
    
    const item = header.closest('.accordion-item');
    if (!item) return;
    
    const isActive = item.classList.contains('active');
    
    
    const allItems = document.querySelectorAll('.accordion-item');
    for (const otherItem of allItems) {
      otherItem.classList.remove('active');
    }
    
    
    if (!isActive) {
      item.classList.add('active');
    }
  });
  

  const firstItem = document.querySelector('.accordion-item');
  if (firstItem && !firstItem.classList.contains('active')) {
    firstItem.classList.add('active');
  }
};