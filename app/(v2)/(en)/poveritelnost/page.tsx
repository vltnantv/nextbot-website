import { LegalPage } from '@/components/v2/pages'
import { LEGAL, LEGAL_PATHS } from '@/lib/v2/legal'
import { v2Meta } from '@/lib/v2/meta'

const d = LEGAL.en.privacy
export const metadata = v2Meta({ lang: 'en', path: LEGAL_PATHS.privacy, title: d.metaTitle, description: d.description })

export default function Page() {
  return <LegalPage lang="en" doc="privacy" />
}
