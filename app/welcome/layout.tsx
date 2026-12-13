import type { Metadata } from 'next'
import { META_DESCRIPTION, canonical } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Play PoliticsGo — walk your town, battle the other party',
  description: META_DESCRIPTION,
  alternates: { canonical: canonical('/welcome') },
}

export default function WelcomeLayout({ children }: { children: React.ReactNode }) {
  return children
}
