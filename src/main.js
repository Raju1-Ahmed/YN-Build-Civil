import './index.css';
import siteClearingImage from './assets/3_Land_Clearing/05_bulldozer_clearing_debris_and_stumps.webp';
import subdivisionHeroImage from './assets/2_Subdivisions/08_brisbane_subdivision_completed_road_and_lots.webp';
import subdivisionWorkImage from './assets/2_Subdivisions/01_brisbane_subdivision_earthworks_overview.webp';
import landClearingImage from './assets/3_Land_Clearing/03_brisbane_forestry_mulcher_brush_clearing.webp';
import civilPlumbingImage from './assets/4_Civil_Plumbing/01_brisbane_hdpe_stormwater_pipe_trench_box.webp';
import constructionHeroImage from './assets/5_New_Builds_and_House_Land_Packages/04_brisbane_brickwork_scaffolding_colorbond_roof.webp';
import residentialConstructionImage from './assets/5_New_Builds_and_House_Land_Packages/01_new_build_timber_framing_site.webp';
import generalConstructionImage from './assets/5_New_Builds_and_House_Land_Packages/04_new_build_brickwork_and_framing.webp';
import structuralWorksImage from './assets/Civil_Works/02_brisbane_bridge_abutment_concrete_pour.webp';
import newBuildHeroImage from './assets/5_New_Builds_and_House_Land_Packages/03_brisbane_new_builds_estate_street_view.webp';
import newBuildHouseImage from './assets/5_New_Builds_and_House_Land_Packages/01_new_build_timber_framing_site.webp';
import newBuildPackageImage from './assets/5_New_Builds_and_House_Land_Packages/05_brisbane_house_and_land_packages_display_homes.webp';
import newBuildFoundationImage from './assets/5_New_Builds_and_House_Land_Packages/02_brisbane_concrete_slab_foundation_pour.webp';
import newBuildProgressImage from './assets/5_New_Builds_and_House_Land_Packages/04_brisbane_brickwork_scaffolding_colorbond_roof.webp';
import newBuildFinishedImage from './assets/5_New_Builds_and_House_Land_Packages/06_house_and_land_packages_finished_homes_2.webp';
import renovationExtensionImage from './assets/5_New_Builds_and_House_Land_Packages/04_new_build_brickwork_and_framing.webp';
import renovationImprovementImage from './assets/5_New_Builds_and_House_Land_Packages/05_house_and_land_packages_finished_homes_1.webp';

const dismissPageLoader = () => {
  document.documentElement.classList.add('page-ready');
  window.setTimeout(() => document.querySelector('[data-page-loader]')?.remove(), 280);
};

if (document.readyState === 'complete') dismissPageLoader();
else window.addEventListener('load', dismissPageLoader, { once: true });

window.dataLayer = window.dataLayer || [];

const trackingConfig = {
  gtmId: import.meta.env.VITE_GTM_ID || '',
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
  endpoint: import.meta.env.VITE_QUOTE_ENDPOINT || `${import.meta.env.VITE_API_BASE_URL || ''}/api/submit-enquiry`,
};

const hasTrackingConsent = () => window.localStorage.getItem('yn_tracking_consent') === 'granted';

const loadExternalScript = (src, attributes = {}) => {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const script = document.createElement('script');
  script.src = src;
  Object.entries(attributes).forEach(([key, value]) => script.setAttribute(key, value));
  document.head.append(script);
};

const initTracking = () => {
  if (!hasTrackingConsent()) return;

  if (trackingConfig.gtmId) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    loadExternalScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(trackingConfig.gtmId)}`);
  }

  if (trackingConfig.ga4Id) {
    window.dataLayer.push({ event: 'analytics_consent_granted' });
    window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', trackingConfig.ga4Id, { anonymize_ip: true });
    loadExternalScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(trackingConfig.ga4Id)}`, { async: 'true' });
  }

  if (trackingConfig.metaPixelId) {
    window.fbq = window.fbq || function fbq() { (window.fbq.callMethod ? window.fbq.callMethod : window.fbq.queue).apply(window.fbq, arguments); };
    window.fbq.queue = window.fbq.queue || [];
    window.fbq('init', trackingConfig.metaPixelId);
    window.fbq('track', 'PageView');
    loadExternalScript('https://connect.facebook.net/en_US/fbevents.js');
  }
};

const trackEvent = (event) => {
  if (!hasTrackingConsent()) return;
  window.dataLayer.push(event);
  if (window.fbq && event.event) window.fbq('trackCustom', event.event, event);
};

window.YNTracking = {
  grant() {
    window.localStorage.setItem('yn_tracking_consent', 'granted');
    initTracking();
  },
  revoke() {
    window.localStorage.removeItem('yn_tracking_consent');
  },
};

initTracking();

const ensureSharedNavigation = () => {
  const navContainer = document.querySelector('.nav-container');
  if (!navContainer || navContainer.querySelector('.primary-navigation')) return;

  navContainer.insertAdjacentHTML('beforeend', `
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="shared-primary-navigation">
      <span class="sr-only">Toggle navigation</span>
      <svg class="menu-toggle__icon menu-toggle__icon--open" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      <svg class="menu-toggle__icon menu-toggle__icon--close" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
    </button>
    <nav class="primary-navigation" id="shared-primary-navigation" aria-label="Primary navigation">
      <a class="nav-link" href="/">Home</a>
      <a class="nav-link" href="/about.html">About Us</a>
      <div class="services-menu">
        <button class="nav-link services-trigger" type="button" aria-expanded="false" aria-controls="shared-services-dropdown"><span>Services</span><svg class="services-trigger__chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" /></svg></button>
        <div class="services-dropdown" id="shared-services-dropdown" aria-label="Services menu">
          <div class="service-menu-group"><div class="service-category-heading"><a class="service-category-link" href="/demolition.html">Demolition</a><button class="service-category-toggle" type="button" aria-expanded="false" aria-controls="shared-demolition-services" aria-label="Show Demolition services"><span class="category-icon" aria-hidden="true">+</span></button></div><div class="service-submenu" id="shared-demolition-services" hidden><a href="/demolition.html#residential-demolition">Residential Demolition</a><a href="/demolition.html#commercial-demolition">Commercial Demolition</a><a href="/demolition.html#site-clearing">Site Clearing</a></div></div>
          <div class="service-menu-group"><div class="service-category-heading"><a class="service-category-link" href="/civil-works.html">Civil Works</a><button class="service-category-toggle" type="button" aria-expanded="false" aria-controls="shared-civil-services" aria-label="Show Civil Works services"><span class="category-icon" aria-hidden="true">+</span></button></div><div class="service-submenu" id="shared-civil-services" hidden><a href="/civil-works.html#subdivisions">Subdivisions</a><a href="/civil-works.html#land-clearing">Land Clearing</a><a href="/civil-works.html#civil-plumbing">Civil Plumbing</a></div></div>
          <div class="service-menu-group"><div class="service-category-heading"><a class="service-category-link" href="/building-construction.html">Building &amp; Construction</a><button class="service-category-toggle" type="button" aria-expanded="false" aria-controls="shared-building-services" aria-label="Show Building &amp; Construction services"><span class="category-icon" aria-hidden="true">+</span></button></div><div class="service-submenu" id="shared-building-services" hidden><a href="/building-construction.html#residential-construction">Residential Construction</a><a href="/building-construction.html#general-building">General Building Construction</a><a href="/building-construction.html#structural-works">Structural Works</a></div></div>
          <div class="service-menu-group"><div class="service-category-heading"><a class="service-category-link" href="/new-builds.html">New Builds</a><button class="service-category-toggle" type="button" aria-expanded="false" aria-controls="shared-new-build-services" aria-label="Show New Builds services"><span class="category-icon" aria-hidden="true">+</span></button></div><div class="service-submenu" id="shared-new-build-services" hidden><a href="/new-builds.html#house-builds">House Builds</a><a href="/new-builds.html#house-land-packages">House &amp; Land Packages</a></div></div>
          <div class="service-menu-group"><div class="service-category-heading"><a class="service-category-link" href="/property-renovations.html">Property Renovations</a><button class="service-category-toggle" type="button" aria-expanded="false" aria-controls="shared-renovation-services" aria-label="Show Property Renovations services"><span class="category-icon" aria-hidden="true">+</span></button></div><div class="service-submenu" id="shared-renovation-services" hidden><a href="/property-renovations.html#interior-exterior-renovations">Interior &amp; Exterior Renovations</a><a href="/property-renovations.html#home-extensions">Home Extensions</a><a href="/property-renovations.html#property-improvements">Property Improvements</a></div></div>
        </div>
      </div>
      <a class="nav-link" href="/projects.html">Projects</a>
      <a class="nav-link" href="/contact.html">Contact Us</a>
      <a class="quote-button" href="/quote.html">Request a Free Quote <svg class="menu-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" /></svg></a>
    </nav>`);
};

ensureSharedNavigation();

const ensureBackToTop = () => {
  const header = document.querySelector('.site-header');
  if (!header || document.querySelector('.back-to-top')) return;

  header.id = header.id || 'top';
  document.body.insertAdjacentHTML('beforeend', `
    <a class="back-to-top" href="#top" aria-label="Back to top">
      <span class="back-to-top__label">Top</span>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 10 5-5 5 5" /></svg>
    </a>`);

  const backToTop = document.querySelector('.back-to-top');
  const syncBackToTop = () => {
    backToTop.classList.toggle('is-visible', window.scrollY > 420);
  };

  backToTop.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  });

  window.addEventListener('scroll', syncBackToTop, { passive: true });
  syncBackToTop();
};

ensureBackToTop();

const siteClearingImageElement = document.querySelector('[data-site-clearing-image]');
if (siteClearingImageElement) siteClearingImageElement.src = siteClearingImage;

const civilImages = {
  hero: subdivisionHeroImage,
  subdivisions: subdivisionWorkImage,
  'land-clearing': landClearingImage,
  'civil-plumbing': civilPlumbingImage,
};
document.querySelectorAll('[data-civil-image]').forEach((image) => {
  const asset = civilImages[image.dataset.civilImage];
  if (asset) image.src = asset;
});

const constructionImages = {
  hero: constructionHeroImage,
  residential: residentialConstructionImage,
  general: generalConstructionImage,
  structural: structuralWorksImage,
};
document.querySelectorAll('[data-construction-image]').forEach((image) => {
  const asset = constructionImages[image.dataset.constructionImage];
  if (asset) image.src = asset;
});

const newBuildImages = {
  hero: newBuildHeroImage,
  house: newBuildHouseImage,
  package: newBuildPackageImage,
  foundation: newBuildFoundationImage,
  build: newBuildProgressImage,
  finished: newBuildFinishedImage,
};
document.querySelectorAll('[data-new-build-image]').forEach((image) => {
  const asset = newBuildImages[image.dataset.newBuildImage];
  if (asset) image.src = asset;
});

const renovationImages = {
  extension: renovationExtensionImage,
  improvement: renovationImprovementImage,
};
document.querySelectorAll('[data-renovation-image]').forEach((image) => {
  const asset = renovationImages[image.dataset.renovationImage];
  if (asset) image.src = asset;
});

document.querySelectorAll('a[href="/services.html#service-new-builds"], a[href="/#service-new-builds"], a[href="/service-category.html?service=new-builds"]').forEach((link) => {
  const label = link.textContent.trim();
  link.href = label.includes('House & Land') ? '/new-builds.html#house-land-packages' : '/new-builds.html#house-builds';
});

document.querySelectorAll('a[href="/services.html#service-property-renovations"], a[href="/#service-property-renovations"], a[href="/service-category.html?service=property-renovations"]').forEach((link) => {
  const label = link.textContent.trim();
  if (label.includes('Home Extensions')) link.href = '/property-renovations.html#home-extensions';
  else if (label.includes('Property Improvements')) link.href = '/property-renovations.html#property-improvements';
  else link.href = '/property-renovations.html#interior-exterior-renovations';
});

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

    trackEvent({ event: 'project_filter_click', category });
  });
});

const serviceCategoryPage = document.querySelector('.service-category-page');
const serviceCategoryData = {
  demolition: {
    title: 'Demolition',
    intro: 'Prepare your site for what comes next with focused demolition and clearing services.',
    description: 'Whether you are clearing an existing structure or preparing a site, start with a clear understanding of the work required.',
    services: ['Residential Demolition', 'Commercial Demolition', 'Site Clearing'],
    hero: '/assets/service-page/demolition.webp',
    gallery: ['/assets/service-page/demolition.webp', '/assets/services/demolition.webp'],
  },
  'civil-works': {
    title: 'Civil Works',
    intro: 'Move a subdivision, land preparation or site infrastructure project forward with practical civil works.',
    description: 'Civil work connects the site, the groundwork and the infrastructure needed for the next stage of your project.',
    services: ['Subdivisions', 'Land Clearing', 'Civil Plumbing'],
    hero: '/assets/service-page/civil-works.webp',
    gallery: ['/assets/service-page/civil-works.webp', '/assets/service-page/civil-plumbing.webp'],
  },
  'building-construction': {
    title: 'Building & Construction',
    intro: 'Bring the structure of your project together with building, construction and structural work.',
    description: 'From residential construction to structural works, define the building support your project needs.',
    services: ['Residential Construction', 'General Building Construction', 'Structural Works'],
    hero: '/assets/services/building-construction.webp',
    gallery: ['/assets/services/building-construction.webp', '/assets/service-page/new-builds.webp'],
  },
  'new-builds': {
    title: 'New Builds',
    intro: 'Start with a clear foundation for a new home or a house and land package.',
    description: 'Plan the next stage of a new home project with a clear starting point for the build and package you have in mind.',
    services: ['House Builds', 'House & Land Packages'],
    hero: '/assets/service-page/new-builds.webp',
    gallery: ['/assets/service-page/new-builds.webp', '/assets/services/new-builds.webp'],
  },
  'property-renovations': {
    title: 'Property Renovations',
    intro: 'Improve the way your existing property works, looks and feels with focused renovation support.',
    description: 'Whether the work is inside, outside or an extension to the existing property, start by defining the improvement you need.',
    services: ['Interior & Exterior Renovations', 'Home Extensions', 'Property Improvements'],
    hero: '/assets/services/property-renovations.webp',
    gallery: ['/assets/services/property-renovations.webp', '/assets/about-site-progress.webp'],
  },
};

if (serviceCategoryPage) {
  const key = new URLSearchParams(window.location.search).get('service') || 'demolition';
  const category = serviceCategoryData[key] || serviceCategoryData.demolition;
  const categoryList = document.querySelector('#category-services');
  document.title = `${category.title} Services | YN Build & Civil`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', `${category.title} services from YN Build & Civil in Brisbane.`);
  document.querySelector('#category-title').textContent = category.title;
  document.querySelector('#category-meta-title').textContent = category.title;
  document.querySelector('#category-meta-services').textContent = category.services.join(' Â· ');
  document.querySelector('#category-heading').textContent = `${category.title}, clearly scoped.`;
  document.querySelector('#category-intro').textContent = category.intro;
  document.querySelector('#category-description').textContent = category.description;
  document.querySelector('#category-gallery-copy').textContent = `Selected visuals related to ${category.title.toLowerCase()}.`;
  document.querySelector('#category-hero-image').src = category.hero;
  document.querySelector('#category-hero-image').alt = `${category.title} work by YN Build & Civil`;
  document.querySelector('#category-image-one').src = category.gallery[0];
  document.querySelector('#category-image-one').alt = `${category.title} service visual`;
  document.querySelector('#category-image-two').src = category.gallery[1];
  document.querySelector('#category-image-two').alt = `${category.title} related work visual`;
  category.services.forEach((service) => {
    const item = document.createElement('li');
    item.textContent = service;
    categoryList.append(item);
  });
}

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
  trackEvent({ event: 'services_menu_toggle', open: !isOpen });
});

servicesMenu?.querySelectorAll('.service-category-toggle').forEach((categoryToggle) => {
  categoryToggle.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();

    const submenu = document.getElementById(categoryToggle.getAttribute('aria-controls'));
    const isOpen = categoryToggle.getAttribute('aria-expanded') === 'true';
    const icon = categoryToggle.querySelector('.category-icon');
    const categoryLabel = categoryToggle.closest('.service-category-heading')?.querySelector('.service-category-link')?.textContent.trim()
      || categoryToggle.firstChild.textContent.trim();

    categoryToggle.setAttribute('aria-expanded', String(!isOpen));
    if (categoryToggle.hasAttribute('aria-label')) {
      categoryToggle.setAttribute('aria-label', `${isOpen ? 'Show' : 'Hide'} ${categoryLabel} services`);
    }
    categoryToggle.classList.toggle('is-open', !isOpen);
    if (submenu) submenu.hidden = isOpen;
    if (icon) icon.textContent = isOpen ? '+' : '\u2212';

    trackEvent({
      event: 'service_category_toggle',
      category: categoryLabel,
      open: !isOpen,
    });
  });
});

const quoteForm = document.querySelector('#quote-form');
const serviceSelect = document.querySelector('#required-service');
const projectTypeSelect = document.querySelector('#project-type');
const formStatus = document.querySelector('#form-status');
const quoteSuccessModal = document.querySelector('#quote-success-modal');
const closeQuoteModal = () => quoteSuccessModal?.close();

quoteSuccessModal?.querySelector('[data-close-quote-modal]')?.addEventListener('click', closeQuoteModal);
quoteSuccessModal?.addEventListener('click', (event) => {
  if (event.target === quoteSuccessModal) closeQuoteModal();
});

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

quoteForm?.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!quoteForm.checkValidity()) {
    quoteForm.reportValidity();
    return;
  }

  const submitButton = quoteForm.querySelector('button[type="submit"]');
  const formData = new FormData(quoteForm);
  submitButton.disabled = true;
  submitButton.setAttribute('aria-busy', 'true');
  if (formStatus) {
    formStatus.hidden = false;
    formStatus.className = 'form-status form-status--loading';
    formStatus.textContent = 'Sending your project enquiry…';
  }

  try {
    const response = await fetch(trackingConfig.endpoint, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) throw new Error(`Enquiry submission failed with status ${response.status}`);

    quoteForm.reset();
    projectTypeSelect.innerHTML = '<option value="">Select a service first</option>';
    projectTypeSelect.disabled = true;
    if (formStatus) {
      formStatus.className = 'form-status form-status--success';
      formStatus.textContent = 'Thanks — your enquiry has been sent. Our team will review the details and contact you soon.';
    }
    quoteSuccessModal?.showModal();
    trackEvent({ event: 'quote_form_submit', service: formData.get('requiredService') });
  } catch (error) {
    console.error(error);
    if (formStatus) {
      formStatus.className = 'form-status form-status--error';
      formStatus.textContent = 'We could not send your enquiry right now. Please try again or call 0431 270 377.';
    }
  } finally {
    submitButton.disabled = false;
    submitButton.removeAttribute('aria-busy');
  }
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    closeNavigation();

    if (link.closest('.service-submenu')) {
      trackEvent({
        event: 'service_subservice_click',
        service: link.textContent.trim(),
      });
    }

    if (link.classList.contains('quote-button')) {
      trackEvent({ event: 'quote_cta_click', location: 'header' });
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNavigation();
});

document.addEventListener('click', (event) => {
  if (navigationOpen && !event.target.closest('.nav-container')) closeNavigation();
});
