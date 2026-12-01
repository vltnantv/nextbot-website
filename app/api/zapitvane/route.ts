import { NextResponse } from 'next/server'
import { sendEnquiryNotification } from '@/lib/email'
import { FORM_DOWN } from '@/lib/company'
import { getAdminSupabase } from '@/lib/supabase/admin'

// v2 homepage form (REDESIGN-V2.md §11): name and company, phone, problem, consent.
// Every enquiry goes to two places: an email to NOTIFICATION_EMAIL (Resend) and, when the Supabase keys
// are set, a new lead in CORE (status „Нов“). The visitor sees success only if at least one of them worked.

const MAX_PER_HOUR = 5
const hits = new Map<string, number[]>()

function tooMany(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_HOUR
}

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Неуспешна заявка' }, { status: 400 })
  }

  // bots fill the hidden field: answer as if all went well, send nothing
  if (text(body.website, 200)) return NextResponse.json({ success: true })

  const name = text(body.name, 200)
  const phone = text(body.phone, 40)
  const problem = text(body.problem, 1500)
  const lang = body.lang === 'en' ? 'en' : 'bg'
  const page = text(body.page, 120) || '/'

  if (!name || !phone || !problem || body.consent !== true) {
    return NextResponse.json({ error: 'Име, телефон, проблем и съгласие са задължителни.' }, { status: 400 })
  }
  if (!/^[+\d][\d\s()./-]{5,}$/.test(phone)) {
    return NextResponse.json({ error: 'Проверете телефона.' }, { status: 400 })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (tooMany(ip)) {
    return NextResponse.json({ error: FORM_DOWN }, { status: 429 })
  }

  // 1. CORE: a new lead, if the database is configured
  let savedInCore = false
  const db = getAdminSupabase()
  if (db) {
    const { error } = await db.from('leads').insert({
      name,
      phone,
      status: 'new',
      source: 'web',
      notes: `Запитване от сайта (${page}, ${lang.toUpperCase()}):\n${problem}`,
    })
    if (error) console.error('Enquiry not saved in CORE:', error.message)
    else savedInCore = true
  }

  // 2. email
  let emailed = false
  try {
    await sendEnquiryNotification({ name: escape(name), phone: escape(phone), problem: escape(problem), lang, page: escape(page), savedInCore })
    emailed = true
  } catch (err) {
    console.error('Enquiry email failed:', err)
  }

  if (!emailed && !savedInCore) {
    return NextResponse.json({ error: FORM_DOWN }, { status: 503 })
  }
  return NextResponse.json({ success: true })
}
