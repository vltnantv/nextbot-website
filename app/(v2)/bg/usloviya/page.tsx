import { LegalPage } from '@/components/v2/pages'
import { LEGAL, LEGAL_PATHS } from '@/lib/v2/legal'
import { v2Meta } from '@/lib/v2/meta'

const d = LEGAL.bg.terms
export const metadata = v2Meta({ lang: 'bg', path: LEGAL_PATHS.terms, title: d.metaTitle, description: d.description })

export default function Page() {
  return <LegalPage lang="bg" doc="terms" />
}
