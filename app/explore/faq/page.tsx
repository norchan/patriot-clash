import Link from 'next/link'
import type { Metadata } from 'next'
import ExploreFooter from '@/components/ExploreFooter'
import GooglePlayBadge from '@/components/GooglePlayBadge'
import JsonLd from '@/components/JsonLd'
import { FAQS } from '@/lib/faqs'
import { breadcrumbLd, canonical, faqPageLd } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'FAQ — everything players ask',
  description:
    'Answers to the most common PoliticsGo questions: how FP works, how capturing works, town hall sieges, PvP, parties, privacy, and more.',
  alternates: { canonical: canonical('/explore/faq') },
}

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">
      <JsonLd data={breadcrumbLd([
        { name: 'Explore', path: '/explore' },
        { name: 'FAQ', path: '/explore/faq' },
      ])} />
      <JsonLd data={faqPageLd(FAQS)} />
      <div className="max-w-3xl mx-auto px-5 py-10">
        <nav className="text-sm text-gray-500 mb-6">
          <Link href="/explore" className="hover:text-white">← Explore</Link>
        </nav>
        <h1 className="text-3xl font-black text-white">Frequently Asked Questions</h1>
        <div className="mt-8 space-y-6">
          {FAQS.map(f => (
            <div key={f.q}>
              <h2 className="text-lg font-bold text-white">{f.q}</h2>
              <p className="mt-1.5 text-gray-400 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-purple-800 bg-purple-950/30 p-5 text-center">
          <p className="text-gray-300 text-sm">Still curious? The best answer is a walk around the block.</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className="inline-block px-6 py-2.5 rounded-xl font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)' }}>
              Play PoliticsGo free
            </Link>
            <GooglePlayBadge />
          </div>
        </div>
      </div>
      <ExploreFooter />
    </div>
  )
}
