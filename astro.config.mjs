import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://internetstarlink.pl',
  redirects: {
    '/blog/starlink-internet-ukraine-restrictions-congress': '/blog/kongres-usa-pyta-o-ograniczenia-starlink-w-ukrainie',
    '/blog/starlink-internet-capacity-tops-900-tbps': '/blog/przepustowosc-sieci-starlink-przekracza-900-tb-na-sekunde',
    '/blog/vandenberg-starlink-launch-delays-booster-reuse': '/blog/opozniony-start-starlink-z-vandenberg',
    '/blog/falcon-9-starlink-launches-resume-december-2026': '/blog/falcon-9-wznawia-loty-starlink-po-57-dniach',
    '/blog/planning-starlink-gulfstream-maintenance': '/blog/montaz-starlink-podczas-przegladu-gulfstream',
    '/blog/kazakhstan-villages-switch-starlink': '/blog/176-wsi-w-kazachstanie-przechodzi-na-starlink',
    '/blog/british-airways-bbc-news-starlink-flights': '/blog/british-airways-testuje-bbc-news-na-zywo-ze-starlink',
    '/blog/musk-panetta-starlink-congress-inquiry': '/blog/spor-muska-z-panetta-o-starlink',
    '/blog/starlink-wartime-role-iran-ukraine': '/blog/starlink-w-czasie-wojny-iran-i-ukraina',
    '/blog/starlink-2033-reentry-forecast-update': '/blog/starlink-2033-nowa-prognoza-wejscia-w-atmosfere',
    '/blog/starlink-launch-vandenberg-ukraine-dispute': '/blog/start-27-satelitow-starlink-z-vandenberg-w-cieniu-sporu-o-ukraine',
    '/blog/ukraine-starlink-terminals-russia': '/blog/ukraina-zatrzymanie-za-rejestracje-terminali-starlink-dla-rosji',
    '/blog/satellite-internet-safety': '/blog/bezpieczenstwo-i-wymiana-danych-na-orbicie',
    '/blog/dish-placement': '/blog/gdzie-ustawic-antene-starlink',
    '/blog/travel-internet-tips': '/blog/internet-w-podrozy-jak-sie-przygotowac',
    '/home-internet': '/internet-domowy',
    '/travel-internet': '/internet-w-podrozy',
    '/speed-test': '/test-predkosci',
    '/pricing': '/cennik',
    '/use-cases/travel-internet': '/internet-w-podrozy',
    '/use-cases/home-internet': '/internet-domowy',
  },
});
