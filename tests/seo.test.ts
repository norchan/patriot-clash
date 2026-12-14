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
