import Link from 'next/link'
import type { Metadata } from 'next'
import AnswerPage from '@/components/AnswerPage'
import type { FaqItem } from '@/lib/faqs'
import { canonical } from '@/lib/seo'

const PATH = '/explore/political-satire-game'
const UPDATED = '2026-12-13'
const DESCRIPTION =
  'PoliticsGo is a political satire walking game: original caricatures, both parties roasted equally, real town halls, and cross-party friendships.'

export const metadata: Metadata = {
  title: 'A political satire game where both parties get roasted equally',
  description: DESCRIPTION,
  alternates: { canonical: canonical(PATH) },
}

const FAQS: FaqItem[] = [
  { q: 'Are PoliticsGo characters real politicians?', a: 'No. Every character is an original satirical caricature — exaggerated archetypes in the tradition of political cartoons. Any resemblance is the joke, not the claim.' },
  { q: 'Does the game favor one party?', a: 'No. Both parties get the same treatment: the same capture rules, the same hall war, and a roster of original caricatures on each side.' },
  { q: 'Can I be friends with the other party?', a: 'Yes. Friendships are fully cross-party. Your friends list is private.' },
  { q: 'What happens if someone harasses players?', a: 'Harassment, threats, and hate have no place here. Every post has a one-tap report tool.' },
]

const SAMPLES = [
  { href: '/explore/characters/militia_grandpa', name: 'Neighborhood Watch', line: 'Seventy-two years old and guarding a driveway nobody is coming for' },
  { href: '/explore/characters/truther', name: 'The Truther', line: 'He has connected everything with red yarn and he needs you to see it' },
  { href: '/explore/characters/broadcaster', name: 'The Broadcaster', line: 'Golden throat, golden tan, and callers lined up all the way to the top of the hour' },
  { href: '/explore/characters/frog_guy', name: 'The Frog Guy', line: 'Screaming into a headset about the water supply, with a very calm frog on his shoulder' },
  { href: '/explore/characters/oil_baron', name: 'Oil Baron', line: 'A portly tycoon with oil rigs on his hat' },
  { href: '/explore/characters/politician', name: 'The Don', line: 'A powerful political figure in a blue suit' },
  { href: '/explore/characters/crazy_liberal', name: 'HR', line: 'The department of fun prevention — every fight is a compliance review' },
  { href: '/explore/characters/crying_liberal', name: 'Tear Drop', line: 'An emotional protester in a green jacket' },
  { href: '/explore/characters/tampon_tim', name: 'The Governor', line: 'The folksy governor — paces the stage and never stops pointing' },
  { href: '/explore/characters/firebrand', name: 'Firebrand', line: 'The movement in heels — every sentence is a rally' },
]

export default function PoliticalSatireGamePage() {
  return (
    <AnswerPage
      path={PATH}
      title="Political satire game"
      h1="A political satire game that roasts both parties"
      description={DESCRIPTION}
      updated={UPDATED}
      faqs={FAQS}
    >
      <p>
        PoliticsGo is political satire you can play. Every character is an original caricature in
        the tradition of the political cartoon: exaggerated archetypes, not real people. Both
        parties get the same treatment, and you can be friends with players from the other side.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">The satire rules</h2>
      <ul className="list-disc list-inside space-y-1">
        <li>Original caricatures only — not real people, not campaign assets.</li>
        <li>Both parties get the same roster treatment, capture odds, and hall war.</li>
        <li>The joke is the archetype. The fight stays in the game.</li>
      </ul>

      <h2 className="text-xl font-bold text-white pt-2">Sample characters from the roster</h2>
      <p className="text-sm text-gray-400">
        Names and one-liners match the public <Link href="/explore/characters" className="text-purple-300 hover:text-purple-200">character roster</Link>.
      </p>
      <ul className="space-y-2">
        {SAMPLES.map(c => (
          <li key={c.href}>
            <Link href={c.href} className="font-bold text-white hover:text-purple-200">{c.name}</Link>
            <span className="text-gray-400"> — {c.line}</span>
          </li>
        ))}
      </ul>

      <h2 className="text-xl font-bold text-white pt-2">Battles, captures, and halls</h2>
      <p>
        You hunt the other party&apos;s roster on a live map. Win a fight, then spend Fighting
        Points on a capture. Shared spawns mean you are racing neighbors; five catches retire a
        spawn for everyone. Real town halls are the map war — attack within 10 miles, flip the
        holder, argue in the town square afterward.
      </p>

      <h2 className="text-xl font-bold text-white pt-2">Moderation</h2>
      <p>
        Town squares get rowdy — that&apos;s the fun — but harassment, threats, and hate have no
        place here, and reporting tools are one tap away on every post. Friendships are
        cross-party and private.
      </p>
    </AnswerPage>
  )
}
