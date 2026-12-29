import Link from 'next/link'
import type { Metadata } from 'next'
import { createSupabaseAdminClient } from '@/lib/supabase-server'
import ReplyBox from '@/components/ReplyBox'
import PostActions from '@/components/PostActions'
import PsubNav from '@/components/PsubNav'
import { videoEmbed } from '@/lib/video-embed'
import { canonical } from '@/lib/seo'

// PUBLIC POST PAGE — one post opened X-style: big text, media, link preview,
// stats, then the reply thread. Anyone can read; replying takes an account.
export const revalidate = 60

function timeAgo(iso: string): string {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (s < 3600) return `${Math.max(1, Math.floor(s / 60))}m`
  if (s < 86400) return `${Math.floor(s / 3600)}h`
  return `${Math.floor(s / 86400)}d`
}

const partyColor = (p: string | null) =>
  p === 'democrat' ? '#2563eb' : p === 'republican' ? '#dc2626' : '#6b7280'

function Avatar({ url, name, party, size = 44 }: { url: string | null; name: string; party: string | null; size?: number }) {
  return url ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt="" className="rounded-full object-cover shrink-0 border-2"
      style={{ width: size, height: size, borderColor: partyColor(party) }} />
  ) : (
    <div className="rounded-full shrink-0 flex items-center justify-center font-black text-white"
      style={{ width: size, height: size, background: partyColor(party), fontSize: size * 0.4 }}>
      {name[0]?.toUpperCase() ?? 'P'}
    </div>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ postId: string }> }): Promise<Metadata> {
  const { postId } = await params
  const admin = createSupabaseAdminClient()
  const { data: p } = await admin.from('hall_posts')
    .select('content, link_title, image_url, hidden').eq('id', postId).maybeSingle()
  const path = `/p/post/${postId}`
  if (!p || p.hidden) {
    return {
      title: { absolute: 'Post — PoliticsGo' },
      robots: { index: false, follow: true },
      alternates: { canonical: canonical(path) },
    }
  }
  const text = (p.content ?? p.link_title ?? 'A post').replace(/\s+/g, ' ').trim()
  const title = text ? `${text.slice(0, 70)}${text.length > 70 ? '…' : ''}` : 'A post from the PoliticsGo boards'
  const description = text
    ? text.slice(0, 160)
    : 'A post from the PoliticsGo boards.'
  return {
    title: { absolute: `${title} — PoliticsGo` },
    description,
    alternates: { canonical: canonical(path) },
    openGraph: {
      title,
      description,
      url: path,
      ...(p.image_url ? { images: [p.image_url] } : {}),
    },
  }
}

export default async function PublicPostPage({ params }: { params: Promise<{ postId: string }> }) {
  const { postId } = await params
  const admin = createSupabaseAdminClient()

  const { data: post } = await admin.from('hall_posts')
    .select('id, profile_id, content, image_url, image_url2, link_url, link_title, link_image, link_domain, score, comment_count, created_at, party, hidden, impressions, profiles!hall_posts_profile_id_fkey(username, avatar_url), gyms!hall_posts_gym_id_fkey(id, city_name, state), boards(slug, name)')
    .eq('id', postId)
    .maybeSingle()

  if (!post || (post as any).hidden) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-200 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-black text-white">This post is gone</p>
          <p className="text-gray-500 text-sm mt-1">It may have been removed, or the link is old.</p>
          <Link href="/boards" className="text-purple-400 hover:text-purple-300 mt-3 inline-block font-bold">← Boards</Link>
        </div>
      </div>
    )
  }
  const p: any = post

  const { data: comments } = await admin.from('hall_comments')
    .select('id, parent_id, profile_id, content, score, created_at, profiles!hall_comments_profile_id_fkey(username, avatar_url, party)')
    .eq('post_id', postId)
    .order('created_at', { ascending: true })
    .limit(200)

  const origin = p.gyms ? `${p.gyms.city_name}, ${p.gyms.state}` : p.boards ? `p/${p.boards.slug}` : null
  const originHref = p.gyms
    ? `/p/${`${p.gyms.city_name}-${p.gyms.state}`.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
    : p.boards ? `/p/${p.boards.slug}` : '/p/all'

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 pb-24">
      <PsubNav />
      <div className="max-w-xl mx-auto px-4 py-6">
        <nav className="text-sm text-gray-500 mb-4 flex items-center justify-between">
          <Link href="/boards" className="hover:text-white">← Boards</Link>
          {origin && <Link href={originHref} className="text-purple-400 hover:text-purple-300 font-bold">{origin}</Link>}
        </nav>

        {/* the post, X-style */}
        <article className="border-b border-gray-800 pb-4">
          <div className="flex items-center gap-3">
            <Link href={`/player/${p.profile_id}`} className="flex items-center gap-3 min-w-0 group">
              <Avatar url={p.profiles?.avatar_url ?? null} name={p.profiles?.username ?? 'P'} party={p.party} />
              <div className="min-w-0">
                <p className="font-bold text-white truncate group-hover:underline">{p.profiles?.username ?? 'Player'}</p>
                <p className="text-gray-500 text-xs">{origin ? `${origin} · ` : ''}{timeAgo(p.created_at)} ago</p>
              </div>
            </Link>
          </div>
          {p.content && (
            <p className="mt-3 text-[19px] text-gray-100 leading-snug whitespace-pre-wrap break-words">{p.content}</p>
          )}
          {p.image_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.image_url} alt="" className="mt-3 w-full rounded-2xl border border-gray-700/80 max-h-[560px] object-contain bg-black/40" />
          )}
          {p.image_url2 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.image_url2} alt="" className="mt-3 w-full rounded-2xl border border-gray-700/80 max-h-[560px] object-contain bg-black/40" />
          )}
          {/* video links play RIGHT HERE via the platform's official player */}
          {(() => {
            const v = videoEmbed(p.link_url)
            if (!v) return null
            return (
              <div className={`mt-3 rounded-2xl overflow-hidden border border-gray-800 bg-black ${v.vertical ? 'max-w-[320px] mx-auto' : ''}`}
                style={{ aspectRatio: v.vertical ? '9 / 16' : '16 / 9' }}>
                <iframe src={v.src} className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen title="Video" />
              </div>
            )
          })()}
          {/* X-scale link card: big photo, domain muted + title strong under
              it. One hero per post (uploaded image wins the hero slot); links
              with no photo collapse to a minimal domain line. */}
          {p.link_url && !videoEmbed(p.link_url) && (
            p.link_image && !p.image_url ? (
              <a href={p.link_url} target="_blank" rel="noopener noreferrer"
                className="block mt-3 rounded-2xl border border-gray-700/80 overflow-hidden hover:border-gray-500 transition">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.link_image} alt="" className="w-full max-h-[560px] object-cover" />
                <div className="px-3.5 py-3">
                  <p className="text-gray-500 text-xs">🔗 {p.link_domain ?? new URL(p.link_url).hostname}</p>
                  <p className="text-gray-100 text-[16px] font-semibold leading-snug mt-0.5">{p.link_title ?? p.link_url}</p>
                </div>
              </a>
            ) : (
              <a href={p.link_url} target="_blank" rel="noopener noreferrer"
                className="block mt-3 text-[13px] text-gray-500 hover:text-gray-300 transition">
                🔗 {p.link_domain ?? new URL(p.link_url).hostname}
              </a>
            )
          )}
          <div className="mt-2">
            <PostActions kind="post" id={p.id} postId={p.id} score={p.score} commentCount={p.comment_count} impressions={p.impressions ?? 0} />
          </div>
        </article>

        <ReplyBox postId={p.id} />

        {/* replies */}
        <div className="divide-y divide-gray-800/70">
          {(comments ?? []).length === 0 && (
            <p className="text-gray-600 text-sm text-center py-10">No replies yet — say something.</p>
          )}
          {(comments ?? []).map((c: any) => (
            <div key={c.id} className={`py-3.5 flex gap-3 ${c.parent_id ? 'pl-10' : ''}`}>
              <Link href={`/player/${c.profile_id}`} className="shrink-0">
                <Avatar url={c.profiles?.avatar_url ?? null} name={c.profiles?.username ?? 'P'} party={c.profiles?.party ?? null} size={34} />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[13px]">
                  <Link href={`/player/${c.profile_id}`} className="font-bold text-white truncate hover:underline">
                    {c.profiles?.username ?? 'Player'}
                  </Link>
                  <span className="text-gray-500">· {timeAgo(c.created_at)}</span>
                </div>
                <p className="mt-0.5 text-[14px] text-gray-200 leading-snug whitespace-pre-wrap break-words">{c.content}</p>
                <PostActions kind="comment" id={c.id} postId={p.id} score={c.score} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
