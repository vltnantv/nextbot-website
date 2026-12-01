import type { MetadataRoute } from 'next'
import { PUBLIC_PAGES, SITE_URL } from '@/lib/seo'
import { PROJECTS } from '@/lib/v2/projects'

// sitemap.xml: every public page on https://www.nextbot.me. Never /vatreshno (internal) or /api; the legal
// pages join when they have real text (now „В подготовка“ and noindex).
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const projects = PROJECTS.flatMap((p) => [`/proekti/${p.slug}`, `/bg/proekti/${p.slug}`])
  return [...PUBLIC_PAGES, ...projects].map((path) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: path === '/' || path === '/bg' ? 1 : path === '/razgovor' || path === '/ceni' ? 0.8 : 0.7,
  }))
}
