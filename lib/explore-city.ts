import { createSupabaseAdminClient } from '@/lib/supabase-server'

/** "St. Peter" + "MN" → "st-peter-mn"; "'Ewa Gentry-West Loch" + "HI" → "ewa-gentry-west-loch-hi" */
export function exploreCitySlug(city: string, state: string): string {
  return `${city}-${state}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function hallForExploreSlug<T extends { city_name: string; state: string }>(
  slug: string,
  halls: T[],
): T | undefined {
  return halls.find(h => exploreCitySlug(h.city_name, h.state) === slug)
}

const HALL_COLS = 'id, city_name, state, county, population, holder_party' as const

export type ExploreHall = {
  id: string
  city_name: string
  state: string
  county: string | null
  population: number | null
  holder_party: string | null
}

/** Resolve a public /explore/[city] slug. Matches via slug, not a reconstructed city string,
 *  so names with apostrophes, leading ʻokina, or hyphens still resolve. */
export async function findHallByExploreSlug(slug: string): Promise<ExploreHall | null> {
  const m = /^(.*)-([a-z]{2})$/.exec(slug)
  if (!m) return null
  const state = m[2].toUpperCase()
  const admin = createSupabaseAdminClient()
  const { data: rows } = await admin
    .from('gyms')
    .select(HALL_COLS)
    .eq('state', state)
    .limit(1000)
  return hallForExploreSlug(slug, (rows ?? []) as ExploreHall[]) ?? null
}
