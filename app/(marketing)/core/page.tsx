import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Link from 'next/link'
import { DrawLine } from '@/components/motion/DrawLine'
import { Reveal } from '@/components/motion/Reveal'
import { Stagger } from '@/components/motion/Stagger'
import { TodayScreen } from '@/components/signature/TodayScreen'
import { Arrow } from '@/components/home/Arrow'
import { CARD, H } from '@/components/home/ui'
import { EndBlock, FaqList, ProductHero, Section, TextLink } from '@/components/page/blocks'
import { CTA } from '@/lib/site-nav'
import { CORE_EXTRA_SEAT, PLANS } from '@/lib/prices'

const coreSeats = PLANS.find((p) => p.id === 'core')!.seats
const bundleSeats = PLANS.find((p) => p.id === 'bundle')!.seats

// Text: copy/core.md - word for word. Status: built on the existing dashboard, so the page talks about
// the pilot programme, not „buy now“.

export const metadata: Metadata = pageMeta({ title: 'Тефтер — всички ваши клиенти на едно място | NextBot', description: 'Тефтер пази клиентите, етапите и напомнянията за обаждане в една проста система на български. Без таблици и тетрадки.', path: '/core' })

const PRICES = '/ceni'

// „Сайт и Рецепция → Тефтер → Звезди (повторни клиенти и отзиви)“
const FLOW = ['Сайт и Рецепция', 'Тефтер', 'Звезди (повторни клиенти и отзиви)']

const AUDIENCE = [
  { label: 'автокъщи и сервизи', href: '/za/avtokashti' },
  { label: 'клиники и салони', href: '/za/kliniki' },
  { label: 'агенции за имоти', href: '/za/imoti' },
]

export default function CorePage() {
  return (
    <>
      <ProductHero
        eyebrow="Тефтер · Клиенти и продажби"
        // h1 and subtitle: copy/UNIQUE.md („Вашето утро“); the text: copy/core.md
        // (copy/core.md h1 was: Всички клиенти на едно място. И кога да се обадите на всеки.)
        title="Отваряте и знаете на кого да се обадите."
        lead="Без тетрадки. Без „къде го записах?“"
        text="Тефтер замества тетрадките, таблиците и бележките. Записва всяко запитване, пази историята и ви напомня кого да потърсите днес."
        primary={CTA}
        secondary={{ label: 'Вижте как изглежда', href: '#vasheto-utro' }}
        note="В момента го въвеждаме при първите бизнеси от пилотната програма."
      />

      <Section title="Проблемът" deep>
        <Stagger as="ul" className="m-0 flex list-none flex-col gap-4 p-0">
            {[
              'Клиент каза „ще помисля“ и никой не му се обади.',
              'Данните са в три тетрадки, две таблици и един телефон.',
              'Когато колега е в отпуск, никой не знае докъде е стигнал разговорът.',
            ].map((line) => (
              <li key={line} className="border-l-2 border-ink/80 pl-5 text-[20px] leading-snug">
                {line}
              </li>
            ))}
        </Stagger>
      </Section>

      {/* Signature (copy/UNIQUE.md „Екранът Днес“) in place of the shared „Какво прави“ block */}
      <Section id="vasheto-utro" title="Вашето утро">
        <Reveal>
          <TodayScreen />
        </Reveal>
      </Section>

      <Section title="Свързан е с останалото" deep>
        <Reveal className="flex flex-col gap-8">
          <p className="m-0 max-w-[640px] text-[19px]">Запитванията от Рецепция и сайта влизат в Тефтер автоматично. Не ги преписвате.</p>
          {/* Сайт и Рецепция → Тефтер → Звезди: the arrows draw themselves one after another */}
          <ol className="m-0 flex list-none flex-wrap items-center gap-3 p-0" aria-label="Схема">
            {FLOW.map((step, i) => (
              <li key={step} className="flex items-center gap-3">
                <span className={`${CARD} rounded-full px-5 py-2.5 ${step === 'Тефтер' ? `${H} border-ink text-[17px]` : 'text-[16px]'}`}>{step}</span>
                {i < FLOW.length - 1 && (
                  <DrawLine arrow className="h-3 w-12" delay={0.3 + i * 1.2} />
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section title="За кого е">
        <Stagger as="ul" className="m-0 flex list-none flex-col gap-3 p-0">
            {AUDIENCE.map((a) => (
              <li key={a.href}>
                <Link href={a.href} className={`group ${H} inline-flex items-center gap-2 text-[22px] text-ink no-underline`}>
                  {a.label} <Arrow />
                </Link>
              </li>
            ))}
        </Stagger>
      </Section>

      <Section title="Въпроси" deep narrow>
        <FaqList
          items={[
            { q: 'Трябва ли да замествам програмите, които ползвам?', a: 'Не. Започваме с това, което вече имате, и прехвърляме клиентите ви.' },
            { q: 'Колко души могат да работят в системата?', a: `В Тефтер — до ${coreSeats} души (+${CORE_EXTRA_SEAT} € на месец за всеки следващ), в Тефтер + Рецепция — до ${bundleSeats}. За повече: Про, по договаряне.` },
            { q: 'Може ли да прехвърлите клиентите ми от таблица?', a: 'Да. Прехвърляме ги при настройката.' },
            { q: 'Сложно ли е за обучение?', a: 'Показваме го на екипа ви на един разговор. Всичко е на български.' },
            // [ПРОВЕРИ] - not shown until checked (copy/core.md):
            // { q: 'Къде са данните?', a: '[ПРОВЕРИ: регионът на Supabase, преди да напишеш „в ЕС“]' },
            {
              q: 'Колко струва?',
              a: (
                <>
                  Тефтер е самостоятелен план или част от Тефтер + Рецепция. <TextLink href={PRICES}>Вижте цените</TextLink>.
                </>
              ),
            },
          ]}
        />
      </Section>

      <EndBlock
        title="Колко клиенти губите, защото никой не им се обажда?"
        text="На 15-минутен разговор ще го пресметнем заедно, на вашите числа."
        primary={CTA}
      />
    </>
  )
}
