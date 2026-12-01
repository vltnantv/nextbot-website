import type { Viewport } from 'next'
import { Inter_Tight } from 'next/font/google'
import './v2.css'

// Redesign v2 (REDESIGN-V2.md): black page, Inter Tight (has Cyrillic), heavy and tight headings.
const interTight = Inter_Tight({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-inter-tight',
  display: 'swap',
})

export const viewport: Viewport = { themeColor: '#000000' }

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <div className={`v2 ${interTight.variable}`}>{children}</div>
}
