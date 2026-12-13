import './index.css';

window.dataLayer = window.dataLayer || [];

const projectTypesByService = {
  Demolition: ['Residential Demolition', 'Commercial Demolition', 'Site Clearing'],
  'Civil Works': ['Subdivisions', 'Land Clearing', 'Civil Plumbing'],
  'Building & Construction': ['Residential Construction', 'General Building Construction', 'Structural Works'],
  'New Builds': ['House Builds', 'House & Land Packages'],
  'Property Renovations': ['Interior & Exterior Renovations', 'Home Extensions', 'Property Improvements'],
};

const projectFilters = document.querySelectorAll('.project-filter');
const projectCards = document.querySelectorAll('.project-card-page');

projectFilters.forEach((filter) => {
  filter.addEventListener('click', () => {
    const category = filter.dataset.category;

    projectFilters.forEach((item) => {
      const isActive = item === filter;
      item.classList.toggle('is-active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });

    projectCards.forEach((card) => {
      const shouldShow = category === 'All Projects' || card.dataset.category === category;
      card.hidden = !shouldShow;
    });

    window.dataLayer.push({ event: 'project_filter_click', category });
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-navigation');
const servicesMenu = document.querySelector('.services-menu');
const servicesTrigger = document.querySelector('.services-trigger');
const mobileNavigation = window.matchMedia('(max-width: 900px)');
let navigationOpen = false;

const syncNavigationAccessibility = () => {
  const isHidden = mobileNavigation.matches && !navigationOpen;

  navigation?.toggleAttribute('hidden', isHidden);
  navigation?.setAttribute('aria-hidden', String(isHidden));
  navigation?.toggleAttribute('inert', isHidden);
};

const closeNavigation = () => {
  navigationOpen = false;
  menuToggle?.setAttribute('aria-expanded', 'false');
  navigation?.classList.remove('is-open');
  servicesTrigger?.setAttribute('aria-expanded', 'false');
  servicesMenu?.classList.remove('is-open');
  syncNavigationAccessibility();
};

syncNavigationAccessibility();
mobileNavigation.addEventListener('change', syncNavigationAccessibility);

menuToggle?.addEventListener('click', () => {
  navigationOpen = !navigationOpen;
  menuToggle.setAttribute('aria-expanded', String(navigationOpen));
  navigation?.classList.toggle('is-open', navigationOpen);
  syncNavigationAccessibility();

  if (navigationOpen) {
    navigation?.querySelector('a, button')?.focus();
  } else {
    menuToggle.focus();
  }
});

servicesTrigger?.addEventListener('click', () => {
  const isOpen = servicesTrigger.getAttribute('aria-expanded') === 'true';
  servicesTrigger.setAttribute('aria-expanded', String(!isOpen));
  servicesMenu?.classList.toggle('is-open', !isOpen);
  window.dataLayer.push({ event: 'services_menu_toggle', open: !isOpen });
});

servicesMenu?.querySelectorAll('.service-category-toggle').forEach((categoryToggle) => {
  categoryToggle.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();

    const submenu = document.getElementById(categoryToggle.getAttribute('aria-controls'));
    const isOpen = categoryToggle.getAttribute('aria-expanded') === 'true';
    const icon = categoryToggle.querySelector('.category-icon');

    categoryToggle.setAttribute('aria-expanded', String(!isOpen));
    categoryToggle.classList.toggle('is-open', !isOpen);
    if (submenu) submenu.hidden = isOpen;
    if (icon) icon.textContent = isOpen ? '+' : '\u2212';

    window.dataLayer.push({
      event: 'service_category_toggle',
      category: categoryToggle.firstChild.textContent.trim(),
      open: !isOpen,
    });
  });
});

const quoteForm = document.querySelector('#quote-form');
const serviceSelect = document.querySelector('#required-service');
const projectTypeSelect = document.querySelector('#project-type');
const formStatus = document.querySelector('#form-status');

serviceSelect?.addEventListener('change', () => {
  const options = projectTypesByService[serviceSelect.value] || [];
  projectTypeSelect.innerHTML = '';
  projectTypeSelect.disabled = options.length === 0;

  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = options.length ? 'Select a project type' : 'Select a service first';
  projectTypeSelect.append(placeholder);

  options.forEach((projectType) => {
    const option = document.createElement('option');
    option.value = projectType;
    option.textContent = projectType;
    projectTypeSelect.append(option);
  });
});

quoteForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!quoteForm.checkValidity()) {
    quoteForm.reportValidity();
    return;
  }

  const formData = new FormData(quoteForm);
  const fileNames = [...(document.querySelector('#project-files')?.files || [])].map((file) => file.name);
  const body = [
    `Full Name: ${formData.get('fullName')}`,
    `Phone Number: ${formData.get('phone')}`,
    `Email Address: ${formData.get('email')}`,
    `Project Location / Suburb: ${formData.get('location')}`,
    `Required Service: ${formData.get('requiredService')}`,
    `Project Type: ${formData.get('projectType')}`,
    `Expected Start Date: ${formData.get('startDate')}`,
    `Project Files: ${fileNames.length ? fileNames.join(', ') : 'None attached'}`,
    '',
    'Project Description:',
    formData.get('projectDescription'),
  ].join('\n');

  const mailto = `mailto:adam@ynbuildandcivil.com.au?subject=${encodeURIComponent('Request a Free Quote')}&body=${encodeURIComponent(body)}`;
  if (formStatus) {
    formStatus.hidden = false;
    formStatus.textContent = 'Your email app is opening with your enquiry details. Please attach the selected files before sending, as browser email links cannot add attachments automatically.';
  }
  window.dataLayer.push({ event: 'quote_form_submit', service: formData.get('requiredService') });
  window.location.href = mailto;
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

document.addEventListener('click', (event) => {
  if (navigationOpen && !event.target.closest('.nav-container')) closeNavigation();
});
