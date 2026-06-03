// @ts-check
import { defineConfig } from 'astro/config';

// Static, near-zero-JS personal site.
// `site` is used for canonical/OG URLs — update to the final domain on deploy.
export default defineConfig({
  site: 'https://shantanu.example',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
