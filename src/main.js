import logoUrl from './assets/file_00000000119c82119f3c97c31121c543.png';
import './index.css';

window.dataLayer = window.dataLayer || [];

const logo = document.querySelector('.brand__logo');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-navigation');
const servicesMenu = document.querySelector('.services-menu');
const servicesTrigger = document.querySelector('.services-trigger');

if (logo) {
  logo.src = logoUrl;
}

const closeNavigation = () => {
  menuToggle?.setAttribute('aria-expanded', 'false');
  navigation?.classList.remove('is-open');
  servicesTrigger?.setAttribute('aria-expanded', 'false');
  servicesMenu?.classList.remove('is-open');
};

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  navigation?.classList.toggle('is-open', !isOpen);
});

servicesTrigger?.addEventListener('click', () => {
  const isOpen = servicesTrigger.getAttribute('aria-expanded') === 'true';
  servicesTrigger.setAttribute('aria-expanded', String(!isOpen));
  servicesMenu?.classList.toggle('is-open', !isOpen);
  window.dataLayer.push({ event: 'services_menu_toggle', open: !isOpen });
});

servicesMenu?.querySelectorAll('.service-category-toggle').forEach((categoryToggle) => {
  categoryToggle.addEventListener('click', () => {
    const submenu = document.getElementById(categoryToggle.getAttribute('aria-controls'));
    const isOpen = categoryToggle.getAttribute('aria-expanded') === 'true';

    categoryToggle.setAttribute('aria-expanded', String(!isOpen));
    categoryToggle.classList.toggle('is-open', !isOpen);
    if (submenu) submenu.hidden = isOpen;

    window.dataLayer.push({
      event: 'service_category_toggle',
      category: categoryToggle.firstChild.textContent.trim(),
      open: !isOpen,
    });
  });
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    closeNavigation();

    if (link.closest('.service-submenu')) {
      window.dataLayer.push({
        event: 'service_subservice_click',
        service: link.textContent.trim(),
      });
    }

    if (link.classList.contains('quote-button')) {
      window.dataLayer.push({ event: 'quote_cta_click', location: 'header' });
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNavigation();
});
