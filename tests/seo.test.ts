import { describe, it, expect } from 'vitest'
import { republicanEnemies, democratEnemies } from '@/config/enemies'
import { POSTS } from '@/app/explore/news/posts'
import { FAQS } from '@/lib/faqs'
import {
  ANSWER_PAGES,
  articleLd,
  assertNoFakeStats,
  faqPageLd,
  howToLd,
  orgGraph,
  utcMonday,
} from '@/lib/seo'
import robots from '@/app/robots'
import { exploreCitySlug, hallForExploreSlug } from '@/lib/explore-city'

describe('JSON-LD builders', () => {
  it('FAQPage names and answers match the visible FAQS array exactly', () => {
    const ld = faqPageLd(FAQS)
    expect(ld['@type']).toBe('FAQPage')
    expect(ld.mainEntity).toHaveLength(FAQS.length)
    ld.mainEntity.forEach((q, i) => {
      expect(q.name).toBe(FAQS[i].q)
      expect(q.acceptedAnswer.text).toBe(FAQS[i].a)
    })
  })

  it('does not invent ratings, review counts or download numbers', () => {
    const graph = orgGraph()
    assertNoFakeStats(graph)
    assertNoFakeStats(faqPageLd(FAQS))
    assertNoFakeStats(howToLd())
    assertNoFakeStats(articleLd({
      path: '/explore/news/politicsgo-is-live',
      headline: 't',
      description: 'd',
      datePublished: '2026-07-09',
    }))
    const raw = JSON.stringify(graph)
    expect(raw).not.toMatch(/aggregateRating/)
    expect(raw).not.toMatch(/reviewCount/)
    expect(raw).not.toMatch(/ratingValue/)
  })

  it('Organization, WebSite, VideoGame and MobileApplication share ids', () => {
    const types = orgGraph()['@graph'].map(n => n['@type'])
    expect(types).toContain('Organization')
    expect(types).toContain('WebSite')
    expect(types).toContainEqual(['VideoGame', 'WebApplication'])
    expect(types).toContain('MobileApplication')
    const android = orgGraph()['@graph'].find(n => n['@type'] === 'MobileApplication') as { downloadUrl: string }
    expect(android.downloadUrl).toContain('app.politicsgo.twa')
  })
})

describe('sitemap inputs', () => {
  it('includes every character id and news slug', () => {
    const ids = [...republicanEnemies, ...democratEnemies].map(e => e.id)
    expect(ids).toContain('billionaire')
    expect(POSTS.map(p => p.slug)).toEqual(expect.arrayContaining([
      'politicsgo-is-live',
      'four-new-fighters-and-a-new-front-door',
    ]))
    expect(ANSWER_PAGES).toHaveLength(4)
  })

  it('utcMonday is stable within a week', () => {
    const a = utcMonday(new Date('2026-12-15T12:00:00Z'))
    const b = utcMonday(new Date('2026-12-16T01:00:00Z'))
    expect(a.toISOString().slice(0, 10)).toBe(b.toISOString().slice(0, 10))
    expect(a.toISOString().slice(0, 10)).toBe('2026-12-14')
  })
})

describe('robots.txt', () => {
  it('allows /battlemap while still disallowing /battle', () => {
    const { rules } = robots()
    const r = Array.isArray(rules) ? rules[0] : rules
    expect(r.allow).toEqual(expect.arrayContaining(['/battlemap']))
    expect(r.disallow).toEqual(expect.arrayContaining(['/battle']))
    expect(r.disallow).not.toEqual(expect.arrayContaining(['/battlemap']))
  })
})

describe('explore city slugs', () => {
  it('strips apostrophes and leading okina so sitemap slugs resolve', () => {
    expect(exploreCitySlug("'Ewa Gentry-West Loch", 'HI')).toBe('ewa-gentry-west-loch-hi')
    expect(exploreCitySlug("Lee's Summit", 'MO')).toBe('lee-s-summit-mo')
    expect(exploreCitySlug('St. Peter', 'MN')).toBe('st-peter-mn')
    expect(exploreCitySlug('Arden-Arcade', 'CA')).toBe('arden-arcade-ca')
  })

  it('matches halls by slug rather than reconstructed city text', () => {
    const halls = [
      { city_name: "'Ewa Gentry-West Loch", state: 'HI' },
      { city_name: "Lee's Summit", state: 'MO' },
      { city_name: 'Honolulu', state: 'HI' },
    ]
    expect(hallForExploreSlug('ewa-gentry-west-loch-hi', halls)?.city_name).toBe("'Ewa Gentry-West Loch")
    expect(hallForExploreSlug('lee-s-summit-mo', halls)?.city_name).toBe("Lee's Summit")
    expect(hallForExploreSlug('honolulu-hi', halls)?.city_name).toBe('Honolulu')
    expect(hallForExploreSlug('missing-hi', halls)).toBeUndefined()
  })
})
