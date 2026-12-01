import { ProjectsPage } from '@/components/v2/pages'
import { DICT } from '@/lib/v2/dict'
import { v2Meta } from '@/lib/v2/meta'

const t = DICT.en.meta
export const metadata = v2Meta({ lang: 'en', path: '/proekti', title: t.projectsTitle, description: t.projectsDescription })

export default function Page() {
  return <ProjectsPage lang="en" />
}
