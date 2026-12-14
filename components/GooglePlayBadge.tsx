import { PLAY_STORE_URL } from '@/lib/seo'

export default function GooglePlayBadge({ className = '' }: { className?: string }) {
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block ${className}`.trim()}
    >
      {/* Official Play badge artwork, hosted by Google. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Get it on Google Play"
        src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
        width={155}
        height={60}
        className="h-[60px] w-auto"
      />
    </a>
  )
}
