const EXTERNAL_SCHEME_RE = /^(https?:|mailto:|tel:|data:)/i;

function getRuntimeBase(): string {
  // Literal import.meta.env.BASE_URL lets Vite statically inline Astro's base path,
  // while guarding import.meta.env keeps pure Node unit tests working.
  return (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';
}

export function normalizeBasePrefix(baseUrl: string = getRuntimeBase()): string {
  if (!baseUrl || baseUrl === '/') return '';
  const withLeading = baseUrl.startsWith('/') ? baseUrl : `/${baseUrl}`;
  return withLeading.replace(/\/+$/, '');
}

/**
 * Prepends Astro's configured BASE_URL to internal routes and public asset paths
 * without duplicating the base prefix or altering external/hash URLs.
 */
export function withBase(path: string, baseUrl: string = getRuntimeBase()): string {
  if (!path) return normalizeBasePrefix(baseUrl) || '/';
  if (EXTERNAL_SCHEME_RE.test(path) || path.startsWith('#')) return path;

  const base = normalizeBasePrefix(baseUrl);
  const cleanPath = path.startsWith('/') ? path : `/${path}`;

  if (
    base &&
    (cleanPath === base ||
      cleanPath.startsWith(`${base}/`) ||
      cleanPath.startsWith(`${base}#`) ||
      cleanPath.startsWith(`${base}?`))
  ) {
    return cleanPath;
  }

  return `${base}${cleanPath}`;
}

/**
 * Resolves a route, public asset, or Astro-emitted asset URL into an absolute URL
 * suitable for canonical links, Open Graph tags, and Twitter cards.
 */
export function toAbsoluteUrl(
  pathOrSrc: string,
  site: URL | string,
  baseUrl: string = getRuntimeBase()
): string {
  if (/^https?:\/\//i.test(pathOrSrc)) return pathOrSrc;
  return new URL(withBase(pathOrSrc, baseUrl), site).toString();
}
