import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const pageInputs = [
  'index.html',
  'about.html',
  'services.html',
  'projects.html',
  'contact.html',
  'quote.html',
  'service-category.html',
  'demolition.html',
  'civil-works.html',
  'building-construction.html',
  'new-builds.html',
  'property-renovations.html',
  'admin/enquiries.html',
  'privacy.html',
  'terms.html',
  '404.html',
].reduce((inputs, page) => {
  inputs[page.replace('.html', '')] = resolve(process.cwd(), page);
  return inputs;
}, {});

export default defineConfig({
  build: {
    rollupOptions: {
      input: pageInputs,
    },
  },
  preview: {
    allowedHosts: true,
  },
  server: {
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
});
