import { HomePage } from '@/components/v2/pages'
import { DICT } from '@/lib/v2/dict'
import { v2Meta } from '@/lib/v2/meta'

const t = DICT.en.meta
export const metadata = v2Meta({ lang: 'en', path: '/', title: t.title, description: t.description })

export default function Page() {
  return <HomePage lang="en" />
}
