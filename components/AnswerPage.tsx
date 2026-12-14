import Link from 'next/link'
import GooglePlayBadge from '@/components/GooglePlayBadge'
import ExploreFooter from '@/components/ExploreFooter'
import JsonLd from '@/components/JsonLd'
import type { FaqItem } from '@/lib/faqs'
import { articleLd, breadcrumbLd, faqPageLd } from '@/lib/seo'

export default function AnswerPage({
  path,
  title,
  h1,
  description,
  updated,
  faqs,
  children,
}: {
  path: string
  title: string
  h1: string
  description: string
  updated: string
  faqs: FaqItem[]
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">
      <JsonLd data={breadcrumbLd([
        { name: 'Explore', path: '/explore' },
        { name: title, path },
      ])} />
      <JsonLd data={articleLd({
        path,
        headline: h1,
        description,
        datePublished: updated,
        dateModified: updated,
      })} />
      <JsonLd data={faqPageLd(faqs)} />
      <div className="max-w-3xl mx-auto px-5 py-10">
        <nav className="text-sm text-gray-500 mb-6">
          <Link href="/explore" className="hover:text-white">Explore</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-300">{title}</span>
        </nav>
        <h1 className="text-3xl font-black text-white">{h1}</h1>
        <p className="mt-1 text-xs text-gray-500">Last updated {updated}</p>
        <div className="mt-6 space-y-4 text-gray-300 leading-relaxed">{children}</div>
        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">FAQ</h2>
          <div className="mt-4 space-y-5">
            {faqs.map(f => (
              <div key={f.q}>
                <h3 className="font-bold text-white">{f.q}</h3>
                <p className="mt-1 text-gray-400">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
        <div className="mt-10 rounded-2xl border border-purple-800 bg-purple-950/30 p-5 text-center">
          <p className="text-gray-300 text-sm">Play free in your browser, or install the Android app.</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className="inline-block px-6 py-2.5 rounded-xl font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)' }}>
              Open PoliticsGo
            </Link>
            <GooglePlayBadge />
          </div>
          <p className="mt-3 text-xs text-gray-500">
            <Link href="/explore/guide" className="hover:text-gray-300">How to play</Link>
            {' · '}
            <Link href="/explore/faq" className="hover:text-gray-300">Full FAQ</Link>
          </p>
        </div>
      </div>
      <ExploreFooter />
    </div>
  )
}
