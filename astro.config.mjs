import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://internetstarlink.pl',
  redirects: {
    '/use-cases/travel-internet': '/travel-internet',
    '/use-cases/home-internet': '/home-internet',
  },
});
