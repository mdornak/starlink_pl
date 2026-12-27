import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.internetstarlink.ca',
  redirects: {
    '/use-cases/travel-internet': '/travel-internet',
    '/use-cases/home-internet': '/home-internet',
  },
});
