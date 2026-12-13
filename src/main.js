import logoUrl from './assets/file_00000000119c82119f3c97c31121c543.png';
import './index.css';

window.dataLayer = window.dataLayer || [];

const logo = document.querySelector('.brand__logo');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-navigation');

if (logo) {
  logo.src = logoUrl;
}

const closeNavigation = () => {
  menuToggle?.setAttribute('aria-expanded', 'false');
  navigation?.classList.remove('is-open');
};

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    closeNavigation();

    if (link.classList.contains('quote-button')) {
      window.dataLayer.push({ event: 'quote_cta_click', location: 'header' });
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNavigation();
});
