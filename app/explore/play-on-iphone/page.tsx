import Link from 'next/link'
import type { Metadata } from 'next'
import AnswerPage from '@/components/AnswerPage'
import type { FaqItem } from '@/lib/faqs'
import { PLAY_STORE_URL, canonical } from '@/lib/seo'

const PATH = '/explore/play-on-iphone'
const UPDATED = '2026-12-13'
const DESCRIPTION =
  'There is no App Store app. Play PoliticsGo on iPhone by opening politicsgo.app in Safari and using Share → Add to Home Screen.'

export const metadata: Metadata = {
  title: 'How to play PoliticsGo on iPhone (no download needed)',
  description: DESCRIPTION,
  alternates: { canonical: canonical(PATH) },
}

const FAQS: FaqItem[] = [
  { q: 'Is there an iPhone app for PoliticsGo?', a: 'Not in the App Store. Open politicsgo.app in Safari, tap Share, then Add to Home Screen. It runs full screen like an app.' },
  { q: 'Do push notifications work on iPhone?', a: 'Yes, on iOS 16.4 and later, after you add the site to the Home Screen and allow notifications.' },
  { q: 'Do my steps count if I close the app?', a: 'Not on the web version. Steps count while PoliticsGo is open on screen. Store versions are planned to connect to Apple Health; there is no date for that, and there is no App Store listing today.' },
]

export default function PlayOnIphonePage() {
  return (
    <AnswerPage
      path={PATH}
      title="Play on iPhone"
      h1="Play PoliticsGo on iPhone"
      description={DESCRIPTION}
      updated={UPDATED}
      faqs={FAQS}
    >
      <p>
        Open <a href="https://politicsgo.app" className="text-purple-300 hover:text-purple-200">politicsgo.app</a> in
        Safari, tap Share, then Add to Home Screen. PoliticsGo is a web game, not an App Store
        download. Once it sits on your Home Screen it runs full screen like an app.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">Add it to your Home Screen</h2>
      <ol className="list-decimal list-inside space-y-2">
        <li>Open <strong className="text-white">Safari</strong> (Chrome on iPhone cannot add a full-screen Home Screen app the same way).</li>
        <li>Go to <strong className="text-white">https://politicsgo.app</strong>.</li>
        <li>Tap the <strong className="text-white">Share</strong> button (the square with an arrow).</li>
        <li>Scroll the share sheet and tap <strong className="text-white">Add to Home Screen</strong>, then Add.</li>
        <li>Open the new PoliticsGo icon. Sign in or play as a guest, pick a party, and walk.</li>
      </ol>
      <p className="text-sm text-gray-400">
        Screenshots of this flow are not on this page yet. The steps match iOS Safari&apos;s
        standard Add to Home Screen path.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">Notifications</h2>
      <p>
        After the Home Screen install, iOS 16.4 and later can deliver web push. Allow
        notifications when PoliticsGo asks if you want fight and hall alerts.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">What still differs from a store app</h2>
      <p>
        Walking only earns Fighting Points while PoliticsGo is open on screen. That is a browser
        limit, not a PoliticsGo setting. The <Link href="/explore/faq" className="text-purple-300 hover:text-purple-200">FAQ</Link> notes
        that future store versions are intended to connect to Apple Health — we are not promising
        a date, and we are not claiming an App Store app exists.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">Android instead</h2>
      <p>
        If you have an Android phone, install PoliticsGo from{' '}
        <a href={PLAY_STORE_URL} className="text-purple-300 hover:text-purple-200" target="_blank" rel="noopener noreferrer">
          Google Play
        </a>
        . The Play app is the same game wrapped as a Trusted Web Activity for package{' '}
        <code className="text-gray-300">app.politicsgo.twa</code>.
      </p>
    </AnswerPage>
  )
}
