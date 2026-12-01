/**
 * Resolves a public asset path safely against Vite's BASE_URL so images load
 * on root domains (Vercel, Netlify, Cloudflare) and subpath hosts (GitHub Pages).
 */
export function publicAsset(relativePath: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${relativePath.replace(/^\/+/, '')}`;
}
