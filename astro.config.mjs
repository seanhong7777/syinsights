import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://syinsights.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
