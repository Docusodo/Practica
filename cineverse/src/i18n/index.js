import { translations } from './translations.js';

let currentLanguage = localStorage.getItem('cineverse-language') || 'ro';

export const getCurrentLanguage = () => currentLanguage;

export const setLanguage = (lang) => {
  if (lang !== 'ro' && lang !== 'ru') {
    console.warn(`Invalid language: ${lang}`);
    return;
  }
  currentLanguage = lang;
  localStorage.setItem('cineverse-language', currentLanguage);
  updateUILanguage();
};

export const t = (path) => {
  const keys = path.split('.');
  let result = translations[currentLanguage];
  for (const key of keys) {
    result = result?.[key];
    if (!result) break;
  }
  return result || path;
};

export const updateUILanguage = () => {
  for (const element of document.querySelectorAll('[data-i18n]')) {
    const path = element.dataset.i18n;
    const translation = t(path);
    if (translation && translation !== path) {
      const icon = element.querySelector('i');
      if (icon) {
        const iconClone = icon.cloneNode(true);
        element.innerHTML = '';
        element.append(iconClone);
        element.append(document.createTextNode(' ' + translation));
      } else {
        element.textContent = translation;
      }
    }
  }

  for (const button of document.querySelectorAll('.lang-btn')) {
    if (button.dataset.lang === currentLanguage) {
      button.classList.add('active');
    } else {
      button.classList.remove('active');
    }
  }

  window.dispatchEvent(
    new CustomEvent('languageChanged', { detail: { language: currentLanguage } })
  );
};

export const initLanguage = () => {
  updateUILanguage();
};
