import type { MetadataRoute } from 'next';
import { PAGES, SITE_URL } from '@/utils/data/pages';

// Every room, project and service URL. No lastModified: a date that changes
// on every deploy teaches Google to ignore it.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path }) => ({ url: path === '/' ? SITE_URL : `${SITE_URL}${path}` }));
}
