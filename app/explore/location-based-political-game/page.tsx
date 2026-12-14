import Link from 'next/link'
import type { Metadata } from 'next'
import AnswerPage from '@/components/AnswerPage'
import type { FaqItem } from '@/lib/faqs'
import { canonical } from '@/lib/seo'

const PATH = '/explore/location-based-political-game'
const UPDATED = '2026-12-13'
const DESCRIPTION =
  'PoliticsGo is a free location-based political game: pick Democrat or Republican, walk your real neighborhood for Fighting Points, battle satirical caricatures, and siege real town halls.'

export const metadata: Metadata = {
  title: 'A location-based political game: walk your town, capture the town hall',
  description: DESCRIPTION,
  alternates: { canonical: canonical(PATH) },
}

const FAQS: FaqItem[] = [
  { q: 'Is PoliticsGo a location-based game?', a: 'Yes. You play on a live map of the real United States. Characters spawn around real town halls, and walking with the app open earns Fighting Points.' },
  { q: 'How do I earn Fighting Points?', a: 'Every 150 steps with the app open earns 100 Fighting Points, up to 30,000 steps a day, plus a daily login bonus. Steps do not count while the app is closed on the web version.' },
  { q: 'How do town hall captures work?', a: 'Halls have defense points. Attack within 10 miles to grind them down. After five players catch a given spawn it disappears for the whole area. More than 2,000 real halls are in play.' },
  { q: 'Do I need to download an app?', a: 'Android players can install PoliticsGo from Google Play. Anyone can also play in a phone browser at politicsgo.app. iPhone players add the site to the Home Screen from Safari.' },
]

export default function LocationBasedPoliticalGamePage() {
  return (
    <AnswerPage
      path={PATH}
      title="Location-based political game"
      h1="A location-based political game you play on foot"
      description={DESCRIPTION}
      updated={UPDATED}
      faqs={FAQS}
    >
      <p>
        PoliticsGo is a free game that turns your real neighborhood into a political battlefield.
        Pick Democrat or Republican, then walk: every 150 steps with the app open earns 100
        Fighting Points, up to 30,000 steps a day. Use them to battle satirical caricatures of the
        other party, capture them for your collection, and attack the real town hall near you.
        Spawns are shared, so you and your neighbors see the same characters in the same places.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">How it works</h2>
      <ol className="list-decimal list-inside space-y-2">
        <li><strong className="text-white">Pick a party.</strong> Democrat or Republican. That choice decides which caricatures you hunt and which halls you defend.</li>
        <li><strong className="text-white">Walk for Fighting Points.</strong> Steps with the app open become FP, the currency for captures, sieges, and PvP stakes.</li>
        <li><strong className="text-white">Battle and capture.</strong> Tap a nearby spawn, win the fight, then spend FP on a capture roll. Rarer characters escape more often.</li>
        <li><strong className="text-white">Siege town halls.</strong> Real halls are contested territory. Attack within range, flip the holder, then defend it with your clique.</li>
      </ol>

      <h2 className="text-xl font-bold text-white pt-2">What makes a town hall capturable</h2>
      <p>
        The live <Link href="/battlemap" className="text-purple-300 hover:text-purple-200">Battle Map</Link> shows
        2,000+ real United States town halls. Each hall is a landmark you can visit, a siege target
        within a 10-mile attack range, and a town square feed. Character spawns around a hall are
        shared: the same lineup, in the same spots, for every player. Once five players catch a
        spawn, it disappears for the whole area — including each party’s legendary characters, which
        get a single spawn spot per hall.
      </p>
      <p>
        Every hall also has a public page under <Link href="/explore" className="text-purple-300 hover:text-purple-200">/explore</Link>.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">What you need</h2>
      <ul className="list-disc list-inside space-y-1">
        <li>A phone with location access (spawns and halls in range depend on it).</li>
        <li>An adult player — see the <Link href="/explore/faq" className="text-purple-300 hover:text-purple-200">FAQ</Link> for the age requirement.</li>
        <li>Android (Google Play) or any modern phone browser. iPhone: Safari, then Add to Home Screen.</li>
      </ul>
    </AnswerPage>
  )
}
