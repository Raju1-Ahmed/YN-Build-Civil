import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const pageInputs = [
  'index.html',
  'about.html',
  'services.html',
  'projects.html',
  'contact.html',
  'quote.html',
  'privacy.html',
  'terms.html',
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
});
