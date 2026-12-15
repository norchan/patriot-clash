import Link from 'next/link'
import GooglePlayBadge from '@/components/GooglePlayBadge'

/** Visible, crawlable product intro — used on the home map and /welcome. */
export default function AboutPoliticsGo({ variant = 'section' }: { variant?: 'section' | 'panel' }) {
  const body = (
    <>
      <h2 className="text-lg font-black text-white">What is PoliticsGo?</h2>
      <p className="mt-2 text-gray-300 leading-relaxed">
        PoliticsGo is a free, location-based political satire game. You pick a side, Democrat or
        Republican, then walk your real neighborhood to earn Fighting Points, battle over-the-top
        caricatures of the other party, capture them for your collection, and fight for control of
        real town halls. Every character is an original caricature, not a real person, and both
        parties get the same treatment.
      </p>
      <h2 className="mt-4 text-lg font-black text-white">Where can I play?</h2>
      <p className="mt-2 text-gray-300 leading-relaxed">
        Install the Android app from Google Play, or open politicsgo.app in your phone&apos;s
        browser. On iPhone, open the site in Safari and choose Share, then Add to Home Screen, and
        it runs full screen like an app.
      </p>
      <p className="mt-3 text-gray-400 text-sm">
        Start here:{' '}
        <Link href="/explore" className="text-purple-300 hover:text-purple-200">Town halls</Link>
        {' · '}
        <Link href="/explore/guide" className="text-purple-300 hover:text-purple-200">How to play</Link>
        {' · '}
        <Link href="/explore/faq" className="text-purple-300 hover:text-purple-200">FAQ</Link>
        {' · '}
        <Link href="/explore/characters" className="text-purple-300 hover:text-purple-200">Characters</Link>
        {' · '}
        <Link href="/explore/scoreboard" className="text-purple-300 hover:text-purple-200">National scoreboard</Link>
        {' · '}
        <Link href="/explore/about" className="text-purple-300 hover:text-purple-200">About</Link>
      </p>
      <div className="mt-3">
        <GooglePlayBadge />
      </div>
    </>
  )

  if (variant === 'panel') {
    return (
      <details className="mt-3 rounded-xl border border-gray-700 bg-black/40 px-3 py-2" open>
        <summary className="cursor-pointer text-sm font-bold text-white">About PoliticsGo</summary>
        <div className="mt-2 pb-1">{body}</div>
      </details>
    )
  }

  return (
    <section className="mt-8 pb-10 border-t border-gray-800 pt-6" aria-label="About PoliticsGo">
      {body}
    </section>
  )
}
