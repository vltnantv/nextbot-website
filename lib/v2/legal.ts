// Texts of the legal pages (privacy, terms, cookies) in BG and EN. BG is the source, EN is the translation.
// Written 2026-12-09 from what the site really does; not reviewed by a lawyer yet.
// Controller: Valentin Antov, Sofia, until NextBot is a registered company (then update CONTROLLER and the texts).
import { COMPANY } from '@/lib/company'
import type { Lang } from './site'

export type LegalKey = 'privacy' | 'terms' | 'cookies'

/** A paragraph, or a list of points. */
export type Block = string | { list: string[] }

export type LegalDoc = {
  title: string
  metaTitle: string
  description: string
  sections: { h: string; body: Block[] }[]
}

export const LEGAL_PATHS: Record<LegalKey, string> = {
  privacy: '/poveritelnost',
  terms: '/usloviya',
  cookies: '/biskvitki',
}

export const LEGAL_UI = {
  bg: { updated: 'Последна промяна: 9 декември 2026 г.', translation: null as string | null },
  en: {
    updated: 'Last updated: 9 December 2026',
    translation: 'This is a translation. If it differs from the Bulgarian text, the Bulgarian text prevails.' as string | null,
  },
}

const email = COMPANY.email
const phone = COMPANY.phone

const bg: Record<LegalKey, LegalDoc> = {
  privacy: {
    title: 'ПОВЕРИТЕЛНОСТ',
    metaTitle: 'Политика за поверителност | NextBot',
    description: 'Какви лични данни събира nextbot.me, за какво, колко време ги пазим и какви права имате.',
    sections: [
      {
        h: '(АДМИНИСТРАТОР)',
        body: [
          `Администратор на личните данни е Валентин Антов, София, България, който развива NextBot. NextBot все още няма регистрирана фирма. Когато има, тази страница ще бъде обновена.`,
          `Връзка по всички въпроси за данните: ${email}, тел. ${phone}.`,
        ],
      },
      {
        h: '(КАКВИ ДАННИ)',
        body: [
          'Събираме само това, което ни изпратите през формата „Свържете се“:',
          {
            list: [
              'име и фирма (едно поле);',
              'телефон;',
              'описание на проблема, който искате да решим;',
              'отметката, че сте съгласни да ви се обадим.',
            ],
          },
          'Заедно с тях получаваме страницата, от която е изпратена формата, и езика ѝ (БГ или EN).',
          'IP адресът ви се държи в паметта на сървъра до един час, само за да спрем масово изпращане на формата. Не го записваме.',
          'Сайтът не ползва аналитика и рекламни бисквитки. Кои бисквитки ползва, вижте в „Бисквитки“.',
        ],
      },
      {
        h: '(ЗА КАКВО)',
        body: [
          'Ползваме данните само за да отговорим на запитването: да ви се обадим, да разберем проблема и да ви направим предложение.',
          {
            list: [
              'основание: вашето съгласие (отметката във формата) и стъпки преди евентуален договор по ваше искане (чл. 6, ал. 1, букви „а“ и „б“ от GDPR);',
              'защитата от спам по IP адрес е наш законен интерес (чл. 6, ал. 1, буква „е“ от GDPR).',
            ],
          },
          'Не продаваме данните, не ги ползваме за реклама и не ви записваме за бюлетини. Не взимаме автоматизирани решения и не правим профили.',
        ],
      },
      {
        h: '(КОЛКО ВРЕМЕ)',
        body: [
          'Ако не станете клиент, пазим запитването до 12 месеца след последния ни разговор и после го изтриваме.',
          'Ако сключим договор, пазим данните за срока на договора. Данните във фактурите пазим толкова, колкото изисква счетоводното законодателство.',
          'Можете да поискате изтриване по всяко време на ' + email + '.',
        ],
      },
      {
        h: '(КОЙ ДРУГ ГИ ВИЖДА)',
        body: [
          'Данните не се дават на никого освен на тези доставчици, които ги обработват от наше име:',
          {
            list: [
              'Resend (Resend, Inc., САЩ): изпраща запитването от формата като имейл до нас;',
              'Vercel (Vercel Inc., САЩ): хостинг на сайта. Пази технически записи на заявките (IP адрес, браузър, час) по своите правила;',
              'Google (Google Workspace, Google Ireland Ltd.): пощенската кутия info@nextbot.me, в която пристига запитването.',
            ],
          },
          'Resend, Vercel и Google може да обработват данни извън ЕС. Това става по стандартните договорни клаузи на Европейската комисия или по Рамката за защита на данните ЕС–САЩ.',
        ],
      },
      {
        h: '(ВАШИТЕ ПРАВА)',
        body: [
          'По GDPR имате право:',
          {
            list: [
              'да научите какви данни пазим за вас и да получите копие;',
              'да ги поправите, ако са грешни;',
              'да поискате изтриване;',
              'да ограничите обработването или да възразите срещу него;',
              'да получите данните си във формат, който можете да пренесете;',
              'да оттеглите съгласието си по всяко време. Това не засяга обработването преди оттеглянето.',
            ],
          },
          `Пишете на ${email}. Отговаряме до един месец.`,
          'Имате право и на жалба до Комисията за защита на личните данни: бул. „Проф. Цветан Лазаров“ 2, София 1592, www.cpdp.bg.',
        ],
      },
      {
        h: '(ПРОМЕНИ)',
        body: ['Ако променим тази политика, новият текст ще бъде на тази страница с новата дата отгоре.'],
      },
    ],
  },
  terms: {
    title: 'ОБЩИ УСЛОВИЯ',
    metaTitle: 'Общи условия за ползване на сайта | NextBot',
    description: 'Условия за ползване на сайта nextbot.me.',
    sections: [
      {
        h: '(ЗА САЙТА)',
        body: [
          `Сайтът www.nextbot.me се поддържа от Валентин Антов, София, България (NextBot). Връзка: ${email}, тел. ${phone}.`,
          'Тези условия важат за ползването на сайта. Като ползвате сайта, приемате тях и Политиката за поверителност.',
        ],
      },
      {
        h: '(ИНФОРМАЦИЯ И ЦЕНИ)',
        body: [
          'Информацията за продуктите, услугите и цените е само за ориентация и не е оферта.',
          'Конкретната работа, цената и сроковете се договарят отделно, в писмена оферта или договор. При разлика важи договорът.',
          'Цените на сайта са в евро. Безплатният анализ и демото не ви задължават с нищо.',
        ],
      },
      {
        h: '(ЗАПИТВАНИЯ)',
        body: [
          'Когато изпращате запитване, давайте верни данни. Не изпращайте данни на други хора без тяхно съгласие.',
          'Обикновено се обаждаме до един работен ден, но не гарантираме срок за отговор.',
        ],
      },
      {
        h: '(ЗАБРАНЕНО Е)',
        body: [
          {
            list: [
              'да се опитвате да получите достъп до части от сайта или системите ни, които не са публични;',
              'да пращате спам или автоматични заявки през формата;',
              'да извличате масово съдържание от сайта с програми;',
              'да пречите на работата на сайта по друг начин.',
            ],
          },
        ],
      },
      {
        h: '(АВТОРСКИ ПРАВА)',
        body: [
          'Текстовете, дизайнът, логото, снимките, видеата и имената Тефтер, Рецепция и Звезди принадлежат на NextBot или на техните автори.',
          'Не ги копирайте и не ги ползвайте за свои цели без писмено разрешение. Можете да цитирате кратки части с връзка към сайта.',
        ],
      },
      {
        h: '(ВЪНШНИ ВРЪЗКИ)',
        body: [
          'Сайтът има връзки към Instagram, Threads, Google Maps и сайтове на проекти. Не отговаряме за съдържанието и правилата на тези сайтове.',
        ],
      },
      {
        h: '(ОТГОВОРНОСТ)',
        body: [
          'Стараем се информацията да е вярна и сайтът да работи без прекъсване, но не можем да го гарантираме.',
          'Доколкото законът позволява, не отговаряме за вреди от ползването на сайта или от информацията в него, освен при умисъл или груба небрежност.',
        ],
      },
      {
        h: '(ПРАВО И СПОРОВЕ)',
        body: [
          'За тези условия важи българското право. Спорове решаваме първо с разговор, а ако не успеем, пред компетентния български съд.',
          'Ако сте потребител, запазвате всички права, които ви дава законът.',
        ],
      },
      {
        h: '(ПРОМЕНИ)',
        body: ['Можем да променяме тези условия. Новият текст важи от датата, посочена отгоре.'],
      },
    ],
  },
  cookies: {
    title: 'БИСКВИТКИ',
    metaTitle: 'Бисквитки | NextBot',
    description: 'Кои бисквитки ползва nextbot.me: само една, за избрания език.',
    sections: [
      {
        h: '(НАКРАТКО)',
        body: [
          'Сайтът ползва една бисквитка, и то само ако сами изберете език. Не ползваме аналитични, рекламни или чужди бисквитки. Затова няма банер за съгласие.',
        ],
      },
      {
        h: '(БИСКВИТКИ)',
        body: [
          {
            list: [
              'nb-lang: запомня езика, който сте избрали (EN или БГ), за да не ви пренасочваме към другия. Собствена бисквитка. Записва се само когато натиснете EN или БГ в менюто. Срок: 12 месеца.',
            ],
          },
        ],
      },
      {
        h: '(ДРУГО В БРАУЗЪРА)',
        body: [
          {
            list: [
              'nb-intro (sessionStorage, не е бисквитка): помни, че сте видели началната анимация, за да не я показваме отново. Изтрива се, когато затворите раздела.',
            ],
          },
        ],
      },
      {
        h: '(ЧУЖДИ САЙТОВЕ)',
        body: [
          'Връзките към Instagram, Threads и Google Maps водят към чужди сайтове. Те може да слагат свои бисквитки, след като ги отворите, по своите правила.',
        ],
      },
      {
        h: '(КАК ДА ГИ ИЗТРИЕТЕ)',
        body: [
          'Можете да изтриете или забраните бисквитките от настройките на браузъра. Без nb-lang сайтът работи, само може да ви предложи другия език.',
          `Въпроси: ${email}.`,
        ],
      },
    ],
  },
}

const en: Record<LegalKey, LegalDoc> = {
  privacy: {
    title: 'PRIVACY',
    metaTitle: 'Privacy Policy | NextBot',
    description: 'What personal data nextbot.me collects, why, how long we keep it and what your rights are.',
    sections: [
      {
        h: '(CONTROLLER)',
        body: [
          'The data controller is Valentin Antov, Sofia, Bulgaria, who runs NextBot. NextBot is not a registered company yet. When it is, this page will be updated.',
          `Contact for anything about your data: ${email}, phone ${phone}.`,
        ],
      },
      {
        h: '(WHAT DATA)',
        body: [
          'We collect only what you send us through the “Get in touch” form:',
          {
            list: [
              'name and company (one field);',
              'phone number;',
              'a description of the problem you want solved;',
              'the tick box saying you agree that we call you.',
            ],
          },
          'With them we receive the page the form was sent from and its language (BG or EN).',
          'Your IP address is held in the server’s memory for up to one hour, only to stop mass sending of the form. We do not store it.',
          'The site uses no analytics and no advertising cookies. For the cookies it does use, see “Cookies”.',
        ],
      },
      {
        h: '(WHY)',
        body: [
          'We use the data only to answer your enquiry: to call you, understand the problem and make you an offer.',
          {
            list: [
              'legal basis: your consent (the tick box) and steps at your request before a possible contract (GDPR Art. 6(1)(a) and (b));',
              'spam protection by IP address is our legitimate interest (GDPR Art. 6(1)(f)).',
            ],
          },
          'We do not sell the data, use it for advertising or sign you up for newsletters. We make no automated decisions and build no profiles.',
        ],
      },
      {
        h: '(HOW LONG)',
        body: [
          'If you do not become a client, we keep the enquiry for up to 12 months after our last conversation, then delete it.',
          'If we sign a contract, we keep the data for the term of the contract. Data on invoices is kept as long as accounting law requires.',
          `You can ask us to delete your data at any time at ${email}.`,
        ],
      },
      {
        h: '(WHO ELSE SEES IT)',
        body: [
          'We give the data to no one except these providers, who process it on our behalf:',
          {
            list: [
              'Resend (Resend, Inc., USA): sends the enquiry from the form to us by email;',
              'Vercel (Vercel Inc., USA): hosts the site. It keeps technical request logs (IP address, browser, time) under its own policy;',
              'Google (Google Workspace, Google Ireland Ltd.): the info@nextbot.me mailbox, where the enquiry arrives.',
            ],
          },
          'Resend, Vercel and Google may process data outside the EU. This is done under the European Commission’s standard contractual clauses or the EU–US Data Privacy Framework.',
        ],
      },
      {
        h: '(YOUR RIGHTS)',
        body: [
          'Under the GDPR you have the right:',
          {
            list: [
              'to know what data we hold about you and get a copy;',
              'to have it corrected if it is wrong;',
              'to have it deleted;',
              'to restrict or object to its processing;',
              'to receive your data in a portable format;',
              'to withdraw your consent at any time. This does not affect processing before the withdrawal.',
            ],
          },
          `Email ${email}. We answer within one month.`,
          'You can also complain to the Bulgarian Commission for Personal Data Protection: 2 Prof. Tsvetan Lazarov Blvd., Sofia 1592, www.cpdp.bg.',
        ],
      },
      {
        h: '(CHANGES)',
        body: ['If we change this policy, the new text will be on this page with the new date at the top.'],
      },
    ],
  },
  terms: {
    title: 'TERMS',
    metaTitle: 'Website Terms of Use | NextBot',
    description: 'Terms of use of the nextbot.me website.',
    sections: [
      {
        h: '(ABOUT THE SITE)',
        body: [
          `www.nextbot.me is run by Valentin Antov, Sofia, Bulgaria (NextBot). Contact: ${email}, phone ${phone}.`,
          'These terms apply to the use of the site. By using the site you accept them and the Privacy Policy.',
        ],
      },
      {
        h: '(INFORMATION AND PRICES)',
        body: [
          'Information about products, services and prices is a guide only and is not an offer.',
          'The actual work, price and deadlines are agreed separately, in a written offer or contract. If they differ, the contract applies.',
          'Prices on the site are in euro. The free analysis and the demo do not commit you to anything.',
        ],
      },
      {
        h: '(ENQUIRIES)',
        body: [
          'When you send an enquiry, give true details. Do not send other people’s data without their consent.',
          'We usually call within one working day, but we do not guarantee a response time.',
        ],
      },
      {
        h: '(NOT ALLOWED)',
        body: [
          {
            list: [
              'trying to access parts of the site or our systems that are not public;',
              'sending spam or automated requests through the form;',
              'scraping content from the site in bulk with software;',
              'disrupting the site in any other way.',
            ],
          },
        ],
      },
      {
        h: '(COPYRIGHT)',
        body: [
          'The texts, design, logo, photos, videos and the names Tefter, Retseptsia and Zvezdi belong to NextBot or their authors.',
          'Do not copy them or use them for your own purposes without written permission. You may quote short parts with a link to the site.',
        ],
      },
      {
        h: '(EXTERNAL LINKS)',
        body: [
          'The site links to Instagram, Threads, Google Maps and project websites. We are not responsible for the content or rules of those sites.',
        ],
      },
      {
        h: '(LIABILITY)',
        body: [
          'We try to keep the information correct and the site running without interruption, but we cannot guarantee it.',
          'As far as the law allows, we are not liable for damage from using the site or its information, except in cases of intent or gross negligence.',
        ],
      },
      {
        h: '(LAW AND DISPUTES)',
        body: [
          'These terms are governed by Bulgarian law. We first try to settle disputes by talking. If that fails, the competent Bulgarian court decides.',
          'If you are a consumer, you keep all the rights the law gives you.',
        ],
      },
      {
        h: '(CHANGES)',
        body: ['We may change these terms. The new text applies from the date shown at the top.'],
      },
    ],
  },
  cookies: {
    title: 'COOKIES',
    metaTitle: 'Cookies | NextBot',
    description: 'Which cookies nextbot.me uses: just one, for the language you chose.',
    sections: [
      {
        h: '(IN SHORT)',
        body: [
          'The site uses one cookie, and only if you choose a language yourself. We use no analytics, advertising or third-party cookies. That is why there is no consent banner.',
        ],
      },
      {
        h: '(COOKIES)',
        body: [
          {
            list: [
              'nb-lang: remembers the language you chose (EN or БГ), so we do not redirect you to the other one. First-party cookie. Set only when you press EN or БГ in the menu. Expires after 12 months.',
            ],
          },
        ],
      },
      {
        h: '(OTHER BROWSER STORAGE)',
        body: [
          {
            list: [
              'nb-intro (sessionStorage, not a cookie): remembers that you have seen the opening animation, so it is not shown again. Deleted when you close the tab.',
            ],
          },
        ],
      },
      {
        h: '(OTHER SITES)',
        body: [
          'The links to Instagram, Threads and Google Maps lead to other sites. Once you open them, they may set their own cookies under their own rules.',
        ],
      },
      {
        h: '(HOW TO DELETE THEM)',
        body: [
          'You can delete or block cookies in your browser settings. Without nb-lang the site still works; it may just suggest the other language.',
          `Questions: ${email}.`,
        ],
      },
    ],
  },
}

export const LEGAL: Record<Lang, Record<LegalKey, LegalDoc>> = { bg, en }
