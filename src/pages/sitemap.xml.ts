import type { APIRoute } from 'astro';
const site = 'https://www.internetstarlink.ca';
const articleSlugs = ['starlink-internet-ukraine-restrictions-congress', 'starlink-internet-capacity-tops-900-tbps', 'vandenberg-starlink-launch-delays-booster-reuse', 'falcon-9-starlink-launches-resume-december-2026', 'planning-starlink-gulfstream-maintenance', 'kazakhstan-villages-switch-starlink', 'british-airways-bbc-news-starlink-flights', 'musk-panetta-starlink-congress-inquiry', 'starlink-wartime-role-iran-ukraine', 'starlink-2033-reentry-forecast-update', 'starlink-launch-vandenberg-ukraine-dispute', 'ukraine-starlink-terminals-russia', 'satellite-internet-safety', 'dish-placement', 'travel-internet-tips'];

export const GET: APIRoute = () => {
  const paths = [
    '/',
    '/pricing',
    '/speed-test',
    '/home-internet',
    '/travel-internet',
    '/blog',
    ...articleSlugs.map((slug) => `/blog/${slug}`),
  ];

  const urls = [...new Set(paths)]
    .map((path) => `  <url><loc>${site}${path}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
