import type { APIRoute } from 'astro';
import { allAccessories } from '../data/accessories';

const site = 'https://internetstarlink.ca';
const useCaseSlugs = ['home-internet', 'travel-internet'];
const articleSlugs = ['satellite-internet-safety', 'dish-placement', 'travel-internet-tips'];

export const GET: APIRoute = () => {
  const paths = [
    '/',
    '/pricing',
    '/accessories',
    '/speed-test',
    ...useCaseSlugs.map((slug) => `/use-cases/${slug}`),
    '/blog',
    ...articleSlugs.map((slug) => `/blog/${slug}`),
    ...allAccessories.map((product) => `/accessories/${product.slug}`),
  ];

  const urls = [...new Set(paths)]
    .map((path) => `  <url><loc>${site}${path}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
