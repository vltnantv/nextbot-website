import type { Metadata } from 'next'
import { ProjectPage } from '@/components/v2/pages'
import { PROJECTS, projectBySlug } from '@/lib/v2/projects'
import { v2Meta } from '@/lib/v2/meta'

export const dynamicParams = false
export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.slug }))

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projectBySlug(params.slug)
  if (!p) return {}
  return v2Meta({ lang: 'bg', path: `/proekti/${p.slug}`, title: `${p.name.bg} | NextBot`, description: p.description.bg })
}

export default function Page({ params }: { params: { slug: string } }) {
  return <ProjectPage lang="bg" slug={params.slug} />
}
