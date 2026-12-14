import type { FaqItem } from '@/lib/faqs'

export const SITE_ORIGIN = 'https://politicsgo.app'
export const SITE_URL = `${SITE_ORIGIN}/`
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=app.politicsgo.twa'
export const PLAY_PACKAGE_ID = 'app.politicsgo.twa'
export const CONTACT_EMAIL = 'info@politicsgo.net'
export const ORG_ID = `${SITE_ORIGIN}/#org`
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`
export const GAME_ID = `${SITE_ORIGIN}/#game`
export const ANDROID_ID = `${SITE_ORIGIN}/#android`

/** Bump this ISO date when explore copy (guide, FAQ, about, characters, answer pages) changes. */
export const CONTENT_LAST_EDITED = new Date('2026-12-13T00:00:00.000Z')
export const PRIVACY_LAST_EDITED = new Date('2026-07-12T00:00:00.000Z')
export const TERMS_LAST_EDITED = new Date('2026-07-18T00:00:00.000Z')

export const GAME_DESCRIPTION =
  'A free, location-based political satire game. Pick Democrat or Republican, walk to earn Fighting Points, battle and capture original satirical characters, and fight for control of real town halls.'

export const META_DESCRIPTION =
  'PoliticsGo is a free location-based political satire game. Pick Democrat or Republican, walk to earn points, battle caricatures and capture your town hall.'

export const DEFAULT_TITLE =
  'PoliticsGo — free political satire walking game (Android and iPhone)'

export const ANSWER_PAGES = [
  { href: '/explore/location-based-political-game', label: 'Location-based political game' },
  { href: '/explore/political-games-for-android', label: 'Political games for Android' },
  { href: '/explore/political-satire-game', label: 'Political satire game' },
  { href: '/explore/play-on-iphone', label: 'Play on iPhone' },
] as const

export const GUIDE_STEPS = [
  { name: 'Pick your party', text: 'Choose Democrat or Republican. Your party decides which characters you hunt, which town halls are friendly, and which side of the national rankings you fight for. You can switch once every 30 days.' },
  { name: 'Walk to earn Fighting Points', text: 'Every 150 steps with the app open earns 100 Fighting Points, up to 30,000 steps a day, plus a 1,000 FP daily login bonus. FP pays for captures, sieges, PvP stakes, and shop items.' },
  { name: 'Battle and capture characters', text: 'Enemy caricatures spawn around town halls — the same spots for every player. Battle them, then spend FP on a capture attempt. After five players catch a spawn it disappears for the whole area.' },
  { name: 'Siege town halls', text: 'Real town halls across America are capturable territory. Attack within 10 miles to grind defense down, then land the final assault to flip the hall for your party.' },
  { name: 'Fight players in the Arena', text: 'The colosseum next to your local town hall is the Arena: build a fighter, pick a bobblehead, and challenge real players in live one-on-one fights.' },
  { name: 'The Arcade', text: 'Pic Hunt, Checkmate Chamber, Landslide, Tet-Kris and more sit next to your hall. Free arcade games pay out up to 5,000 FP a day.' },
] as const

export function canonical(path = '/'): string {
  if (path === '/') return SITE_URL
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`
}

export function utcMonday(d = new Date()): Date {
  const copy = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()))
  const day = copy.getUTCDay()
  copy.setUTCDate(copy.getUTCDate() - (day === 0 ? 6 : day - 1))
  return copy
}

export function orgGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: 'PoliticsGo L.L.C.',
        alternateName: 'PoliticsGo',
        url: SITE_URL,
        logo: `${SITE_ORIGIN}/icons/icon-512.png`,
        email: CONTACT_EMAIL,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Saint Peter',
          addressRegion: 'MN',
          addressCountry: 'US',
        },
        sameAs: [
          PLAY_STORE_URL,
          'https://x.com/_politicsgo',
          'https://www.tiktok.com/@politicsgo5',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: 'PoliticsGo',
        publisher: { '@id': ORG_ID },
        inLanguage: 'en-US',
      },
      {
        '@type': ['VideoGame', 'WebApplication'],
        '@id': GAME_ID,
        name: 'PoliticsGo',
        description: GAME_DESCRIPTION,
        url: SITE_URL,
        genre: ['Adventure', 'Satire', 'Location-based game'],
        applicationCategory: 'GameApplication',
        operatingSystem: 'Web browser (iPhone Safari, Android Chrome)',
        gamePlatform: ['Web browser', 'Android'],
        playMode: ['SinglePlayer', 'MultiPlayer'],
        inLanguage: 'en-US',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': ORG_ID },
        image: `${SITE_ORIGIN}/og.jpg`,
        sameAs: [ANDROID_ID, PLAY_STORE_URL],
      },
      {
        '@type': 'MobileApplication',
        '@id': ANDROID_ID,
        name: 'PoliticsGo',
        operatingSystem: 'ANDROID',
        applicationCategory: 'GameApplication',
        downloadUrl: PLAY_STORE_URL,
        installUrl: PLAY_STORE_URL,
        url: PLAY_STORE_URL,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': ORG_ID },
        isRelatedTo: { '@id': GAME_ID },
      },
    ],
  }
}

export function faqPageLd(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: canonical(item.path),
    })),
  }
}

export function howToLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to play PoliticsGo',
    description: GAME_DESCRIPTION,
    url: canonical('/explore/guide'),
    step: GUIDE_STEPS.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
      url: canonical(`/explore/guide#step-${i + 1}`),
    })),
  }
}

export function webPageLd(opts: { path: string; name: string; description: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': canonical(opts.path),
    url: canonical(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': GAME_ID },
    publisher: { '@id': ORG_ID },
  }
}

export function articleLd(opts: {
  path: string
  headline: string
  description: string
  datePublished: string
  dateModified?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    url: canonical(opts.path),
    mainEntityOfPage: canonical(opts.path),
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    about: { '@id': GAME_ID },
    inLanguage: 'en-US',
    isAccessibleForFree: true,
  }
}

export function assertNoFakeStats(data: unknown): void {
  const raw = JSON.stringify(data)
  if (/aggregateRating|"reviewCount"|"ratingValue"|"userRatingCount"/i.test(raw)) {
    throw new Error('JSON-LD must not invent ratings or review counts')
  }
}
