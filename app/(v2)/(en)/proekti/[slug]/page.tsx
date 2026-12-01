import type { Metadata } from 'next'
import { ProjectPage } from '@/components/v2/pages'
import { PROJECTS, projectBySlug } from '@/lib/v2/projects'
import { v2Meta } from '@/lib/v2/meta'

export const dynamicParams = false
export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.slug }))

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projectBySlug(params.slug)
  if (!p) return {}
  return v2Meta({ lang: 'en', path: `/proekti/${p.slug}`, title: `${p.name.en} | NextBot`, description: p.description.en })
}

export default function Page({ params }: { params: { slug: string } }) {
  return <ProjectPage lang="en" slug={params.slug} />
}
