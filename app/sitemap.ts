import type { MetadataRoute } from 'next'
import { config } from '@/data/config'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL('/', config.siteUrl).href }]
}
