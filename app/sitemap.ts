import { republicanEnemies, democratEnemies } from '@/config/enemies'
import { POSTS } from '@/app/explore/news/posts'
import type { MetadataRoute } from 'next'
import { createSupabaseAdminClient } from '@/lib/supabase-server'
import {
  ANSWER_PAGES,
  CONTENT_LAST_EDITED,
  PRIVACY_LAST_EDITED,
  SITE_ORIGIN,
  TERMS_LAST_EDITED,
  utcMonday,
} from '@/lib/seo'

function slugify(city: string, state: string): string {
  return `${city}-${state}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function loc(path: string, lastModified: Date): MetadataRoute.Sitemap[number] {
  return { url: path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`, lastModified }
}

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const weekly = utcMonday()
  const copy = CONTENT_LAST_EDITED

  const base: MetadataRoute.Sitemap = [
    loc('/', copy),
    loc('/explore', copy),
    loc('/explore/guide', copy),
    loc('/explore/characters', copy),
    loc('/explore/news', POSTS[0] ? new Date(`${POSTS[0].date}T00:00:00.000Z`) : copy),
    loc('/explore/scoreboard', weekly),
    loc('/explore/faq', copy),
    loc('/explore/about', copy),
    loc('/explore/leaderboards', weekly),
    loc('/battlemap', weekly),
    loc('/p/all', weekly),
    loc('/p/democrats', weekly),
    loc('/p/republicans', weekly),
    loc('/p/minnesota', weekly),
    loc('/welcome', copy),
    loc('/privacy', PRIVACY_LAST_EDITED),
    loc('/terms', TERMS_LAST_EDITED),
  ]

  for (const page of ANSWER_PAGES) {
    base.push(loc(page.href, copy))
  }

  for (const e of [...republicanEnemies, ...democratEnemies]) {
    base.push(loc(`/explore/characters/${e.id}`, copy))
  }

  for (const post of POSTS) {
    base.push(loc(`/explore/news/${post.slug}`, new Date(`${post.date}T00:00:00.000Z`)))
  }

  // One entry per town hall (biggest cities first). lastmod is weekly unless
  // the hall row has a real updated_at.
  try {
    const admin = createSupabaseAdminClient()
    const halls: { city_name: string; state: string; updated_at?: string | null }[] = []
    for (let p = 0; p < 3; p++) {
      const { data, error } = await admin.from('gyms').select('city_name, state, updated_at')
        .order('population', { ascending: false }).range(p * 1000, p * 1000 + 999)
      if (error) {
        const fallback = await admin.from('gyms').select('city_name, state')
          .order('population', { ascending: false }).range(p * 1000, p * 1000 + 999)
        if (!fallback.data?.length) break
        halls.push(...fallback.data)
        if (fallback.data.length < 1000) break
        continue
      }
      if (!data?.length) break
      halls.push(...data)
      if (data.length < 1000) break
    }
    const seen = new Set<string>()
    for (const h of halls) {
      if (!h.city_name) continue
      const slug = slugify(h.city_name, h.state)
      if (seen.has(slug)) continue
      seen.add(slug)
      const lastModified = h.updated_at ? new Date(h.updated_at) : weekly
      base.push(loc(`/explore/${slug}`, lastModified))
    }
  } catch { /* sitemap still returns the static entries */ }

  return base
}
