import type { APIRoute } from 'astro';
const site = 'https://internetstarlink.pl';
const articleSlugs = ['kongres-usa-pyta-o-ograniczenia-starlink-w-ukrainie', 'przepustowosc-sieci-starlink-przekracza-900-tb-na-sekunde', 'opozniony-start-starlink-z-vandenberg', 'falcon-9-wznawia-loty-starlink-po-57-dniach', 'montaz-starlink-podczas-przegladu-gulfstream', '176-wsi-w-kazachstanie-przechodzi-na-starlink', 'british-airways-testuje-bbc-news-na-zywo-ze-starlink', 'spor-muska-z-panetta-o-starlink', 'starlink-w-czasie-wojny-iran-i-ukraina', 'starlink-2033-nowa-prognoza-wejscia-w-atmosfere', 'start-27-satelitow-starlink-z-vandenberg-w-cieniu-sporu-o-ukraine', 'ukraina-zatrzymanie-za-rejestracje-terminali-starlink-dla-rosji', 'bezpieczenstwo-i-wymiana-danych-na-orbicie', 'gdzie-ustawic-antene-starlink', 'internet-w-podrozy-jak-sie-przygotowac'];

export const GET: APIRoute = () => {
  const paths = [
    '/',
    '/cennik',
    '/test-predkosci',
    '/internet-domowy',
    '/internet-w-podrozy',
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
