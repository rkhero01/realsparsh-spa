/**
 * Resolves static public asset paths (e.g. `/images/hero-spa.webp`, `/brand/logo-primary.png`)
 * safely against Vite's configured `BASE_URL`, so images and logos load identically on:
 * - Local dev (`/`)
 * - Custom domain (`https://realsparshspa.in/`)
 * - GitHub Pages project subpath (`https://<username>.github.io/<repo-name>/`)
 *
 * External URLs (`https://`, `http://`, `data:`, `blob:`) are returned untouched.
 */
export function resolveAssetUrl(path: string): string {
  if (!path) return path;
  if (/^(https?:|data:|blob:)/i.test(path)) return path;

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;

  if (normalizedBase !== '/' && path.startsWith(normalizedBase)) {
    return path;
  }

  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
