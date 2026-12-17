// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL is used for canonical and Open Graph URLs. Set it at build time:
//   SITE_URL=https://www.example.sy npm run build
export default defineConfig({
  site: process.env.SITE_URL || 'https://kafranbel-portal.example',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
