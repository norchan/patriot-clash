import Link from 'next/link'
import type { Metadata } from 'next'
import AnswerPage from '@/components/AnswerPage'
import type { FaqItem } from '@/lib/faqs'
import { PLAY_STORE_URL, canonical } from '@/lib/seo'

const PATH = '/explore/political-games-for-android'
const UPDATED = '2026-12-13'
const DESCRIPTION =
  'Most political games for Android are strategy or simulation titles. PoliticsGo is a walking satire game over real town halls, also on Google Play.'

export const metadata: Metadata = {
  title: 'Political games for Android: what to play and where PoliticsGo fits',
  description: DESCRIPTION,
  alternates: { canonical: canonical(PATH) },
}

const FAQS: FaqItem[] = [
  { q: 'Is PoliticsGo on Google Play?', a: `Yes. PoliticsGo is listed as a free Android game at ${PLAY_STORE_URL}. You can also play in Chrome at politicsgo.app.` },
  { q: 'Is PoliticsGo a political strategy game?', a: 'No. It is a location-based walking game with cartoon battles and real town-hall sieges. Strategy and nation-sim games (run a country, pass laws, fight map wars from a menu) are a different genre.' },
  { q: 'Does PoliticsGo work without installing the Android app?', a: 'Yes. The same game runs in a mobile browser. The Play listing is a Trusted Web Activity wrapper around politicsgo.app.' },
  { q: 'What are the limits of the walking game?', a: 'Steps count only while the app is open on the web version. Location access is required. It is built for an adult audience (see the FAQ for the age line).' },
]

const COMPARISON: { name: string; type: string; play: string; href: string }[] = [
  {
    name: 'DragPolit: Political Simulator',
    type: 'Political strategy MMO',
    play: 'Player-run countries, elections, laws, economy, and war on a live world map. Browser and Android.',
    href: 'https://play.google.com/store/apps/details?id=org.dragpolit.app',
  },
  {
    name: 'Rival Regions: Politics & War',
    type: 'Political strategy MMO',
    play: 'Elections, laws, player-driven economy, and territorial war on a real-world map.',
    href: 'https://play.google.com/store/apps/details?id=com.rivalregions.rivalregions',
  },
  {
    name: 'Presidential: Run a Country',
    type: 'Country simulation',
    play: 'Govern one of 193 real countries for a week, then hand the seat to the next player.',
    href: 'https://play.google.com/store/apps/details?id=app.president.game',
  },
  {
    name: 'Politics and War',
    type: 'Nation-building MMO',
    play: 'Found a nation, trade, diplomacy, and war with other players. Long-running browser game with an Android client.',
    href: 'https://play.google.com/store/apps/details?id=com.game.politicsandwar',
  },
  {
    name: 'PoliticsGo',
    type: 'Location-based political satire',
    play: 'Walk your real town, battle original caricatures of the other party, and siege real U.S. town halls.',
    href: PLAY_STORE_URL,
  },
]

export default function PoliticalGamesForAndroidPage() {
  return (
    <AnswerPage
      path={PATH}
      title="Political games for Android"
      h1="Political games for Android"
      description={DESCRIPTION}
      updated={UPDATED}
      faqs={FAQS}
    >
      <p>
        Most political games on Android are strategy or simulation games: you run a country, a
        party or an economy from a menu. PoliticsGo is different. It is a walking game: you play
        on foot in your real town, and the map war is fought over real town halls. If you want
        spreadsheets and treaties, try the strategy games below. If you want political satire with
        cartoon combat that gets you outside, start here.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">A fair split by type</h2>
      <p className="text-sm text-gray-400">
        Listings confirmed on Google Play as of December 13, 2026. Descriptions are paraphrased
        from each store page — not reviews, ratings, or download counts.
      </p>
      <div className="overflow-x-auto rounded-xl border border-gray-800">
        <table className="w-full text-sm">
          <thead className="bg-gray-900 text-left text-gray-300">
            <tr>
              <th className="p-3 font-bold">Game</th>
              <th className="p-3 font-bold">Type</th>
              <th className="p-3 font-bold">How you play</th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map(row => (
              <tr key={row.name} className="border-t border-gray-800">
                <td className="p-3">
                  <a href={row.href} className="text-purple-300 hover:text-purple-200" target="_blank" rel="noopener noreferrer">
                    {row.name}
                  </a>
                </td>
                <td className="p-3 text-gray-400">{row.type}</td>
                <td className="p-3 text-gray-300">{row.play}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-white pt-2">Who each suits</h2>
      <p>
        Strategy and nation-sim titles suit players who want long sessions, diplomacy, and
        menu-driven economies. PoliticsGo suits players who want a short outdoor loop: walk,
        fight a caricature, chip away at the local hall, post in the town square.
      </p>
      <p>
        PoliticsGo is free to play (optional Fighting Point packs). It is satire, not a campaign
        tool: both parties are caricatured equally, and characters are original, not real people.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">Honest limits</h2>
      <ul className="list-disc list-inside space-y-1">
        <li>On the web build, steps count only while the app is open.</li>
        <li>Location access is required for spawns and hall range.</li>
        <li>Adult audience — see the <Link href="/explore/faq" className="text-purple-300 hover:text-purple-200">FAQ</Link> age answer.</li>
        <li>There is no App Store iPhone app; iPhone play is Safari plus Add to Home Screen.</li>
      </ul>
      <p>
        Get PoliticsGo on Android:{' '}
        <a href={PLAY_STORE_URL} className="text-purple-300 hover:text-purple-200" target="_blank" rel="noopener noreferrer">
          Google Play listing
        </a>
        . Revisit this comparison if a listing disappears; we do not rank or rate the other games.
      </p>
    </AnswerPage>
  )
}
