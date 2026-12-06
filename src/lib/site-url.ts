/**
 * The address this copy of the site is served from, for search engines (sitemap, robots, canonical
 * links). Nothing is fixed to one domain, so dev, preview and production each describe themselves:
 *
 * 1. NEXT_PUBLIC_SITE_URL, when set (e.g. https://krakye.app in production).
 * 2. On Vercel, the production domain for production deployments, otherwise the deployment's own URL.
 * 3. Locally, http://localhost:<PORT>.
 *
 * Server-only: these variables are not sent to the browser.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, '');
  const vercelHost =
    process.env.VERCEL_ENV === 'production'
      ? (process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL)
      : process.env.VERCEL_URL;
  if (vercelHost) return `https://${vercelHost}`;
  return `http://localhost:${process.env.PORT ?? 3000}`;
}

export const siteUrl = resolveSiteUrl();

/**
 * Whether search engines may index this copy. Preview and development deployments on Vercel are
 * kept out of search results; set SITE_INDEXABLE=true or false to decide it yourself elsewhere.
 */
export const siteIndexable =
  process.env.SITE_INDEXABLE !== undefined
    ? process.env.SITE_INDEXABLE === 'true'
    : !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production';
