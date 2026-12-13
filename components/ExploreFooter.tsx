import Link from 'next/link'
import GooglePlayBadge from '@/components/GooglePlayBadge'
import { ANSWER_PAGES } from '@/lib/seo'

export default function ExploreFooter() {
  return (
    <footer className="mt-12 border-t border-gray-800">
      <div className="max-w-5xl mx-auto px-5 py-6 text-sm text-gray-500">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/explore" className="hover:text-gray-300">Explore</Link>
          <Link href="/explore/guide" className="hover:text-gray-300">How to play</Link>
          <Link href="/explore/faq" className="hover:text-gray-300">FAQ</Link>
          <Link href="/explore/characters" className="hover:text-gray-300">Characters</Link>
          <Link href="/explore/news" className="hover:text-gray-300">News</Link>
          <Link href="/explore/about" className="hover:text-gray-300">About</Link>
          <Link href="/welcome" className="hover:text-gray-300">Live map</Link>
          <Link href="/privacy" className="hover:text-gray-300">Privacy</Link>
          <Link href="/terms" className="hover:text-gray-300">Terms</Link>
        </div>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {ANSWER_PAGES.map(p => (
            <Link key={p.href} href={p.href} className="hover:text-gray-300">{p.label}</Link>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} PoliticsGo L.L.C.</span>
          <GooglePlayBadge />
        </div>
      </div>
    </footer>
  )
}
