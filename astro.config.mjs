import { defineConfig } from 'astro/config';

// Served as a GitHub Pages project site: https://intiligent.github.io/versalo-landing/
export default defineConfig({
  site: 'https://intiligent.github.io',
  base: '/versalo-landing',
  trailingSlash: 'always',
  build: {
    // One request for the whole page: the stylesheet is small enough to ship inline.
    inlineStylesheets: 'always',
  },
});
