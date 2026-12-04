import { defineConfig } from 'astro/config';

// Netlify publishes docs/, so the build writes there.
export default defineConfig({
  site: 'https://mianmuneebajaz.com',
  outDir: './docs',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  compressHTML: true,
});
