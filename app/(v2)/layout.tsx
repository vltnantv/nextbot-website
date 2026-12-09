import type { Viewport } from 'next'
import localFont from 'next/font/local'
import './v2.css'

// Redesign v2 (REDESIGN-V2.md): black page, Inter Tight (has Cyrillic), heavy and tight headings.
// Local file (app/fonts), so the build never depends on Google Fonts being reachable.
const interTight = localFont({
  src: '../fonts/InterTight-500-900.woff2',
  weight: '500 900',
  variable: '--font-inter-tight',
  display: 'swap',
})

export const viewport: Viewport = { themeColor: '#000000' }

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <div className={`v2 ${interTight.variable}`}>{children}</div>
}
