import { NextRequest, NextResponse } from 'next/server'

// Internal CORE app: everything under /vatreshno and /api/vatreshno is 404 unless CORE_LOCAL=1 is in the
// environment. CORE_LOCAL lives only in .env.local (Valentin's computer), never in Vercel.
// Checked here, before anything is sent, so the public site does not even reveal a page title.
// /core is the public product page and is not matched.
//
// Redesign v2: EN at /, BG at /bg. A visitor who has not chosen a language yet (no nb-lang cookie) and whose
// browser prefers Bulgarian, or who comes from Bulgaria, is sent from /, /proekti… and the legal pages to the /bg version.
// The EN/БГ switch sets the cookie, so the choice sticks. Search bots get no redirect (hreflang does that job).
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (pathname.startsWith('/vatreshno') || pathname.startsWith('/api/vatreshno')) {
    if (process.env.CORE_LOCAL === '1') return NextResponse.next()
    return NextResponse.rewrite(new URL('/_not-found', req.url), { status: 404 })
  }

  if (req.cookies.has('nb-lang')) return NextResponse.next()
  const ua = req.headers.get('user-agent') ?? ''
  if (/bot|crawl|spider|lighthouse|slurp|facebookexternalhit/i.test(ua)) return NextResponse.next()
  const first = (req.headers.get('accept-language') ?? '').split(',')[0]?.trim().toLowerCase() ?? ''
  const country = req.headers.get('x-vercel-ip-country') ?? ''
  if (first.startsWith('bg') || country === 'BG') {
    const url = req.nextUrl.clone()
    url.pathname = pathname === '/' ? '/bg' : `/bg${pathname}`
    return NextResponse.redirect(url, 307)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/proekti', '/proekti/:path*', '/poveritelnost', '/usloviya', '/biskvitki', '/vatreshno', '/vatreshno/:path*', '/api/vatreshno', '/api/vatreshno/:path*'],
}
