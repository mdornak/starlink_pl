const siteOrigin = 'https://internetstarlink.pl';

export function getCanonicalUrl(pathname: string): string {
  const normalisedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return new URL(normalisedPath, siteOrigin).href;
}
