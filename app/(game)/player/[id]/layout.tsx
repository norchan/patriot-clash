import type { Metadata } from 'next'
import { createSupabaseAdminClient } from '@/lib/supabase-server'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const admin = createSupabaseAdminClient()
  const { data } = await admin.from('profiles').select('username').eq('id', id).maybeSingle()
  const name = data?.username?.trim()
  const title = name ? `${name} — PoliticsGo` : 'Player — PoliticsGo'
  return {
    title: { absolute: title },
    robots: { index: false, follow: true },
    openGraph: { url: `/player/${id}`, title },
  }
}

export default function PlayerLayout({ children }: { children: React.ReactNode }) {
  return children
}
