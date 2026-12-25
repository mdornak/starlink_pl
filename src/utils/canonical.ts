const siteOrigin = 'https://www.internetstarlink.ca';

export function getCanonicalUrl(pathname: string): string {
  const normalisedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return new URL(normalisedPath, siteOrigin).href;
}
