import type { MetadataRoute } from 'next'

// Let crawlers into the public pages; keep the authed app + APIs out.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/explore', '/welcome', '/privacy', '/terms', '/llms.txt', '/battlemap'],
      // `/battle` is a prefix match, so it would also block /battlemap without the Allow above
      // (Google uses the longest matching path). Keep /battle (the app fight screen) disallowed.
      disallow: ['/api/', '/map', '/townhall', '/profile', '/messages', '/cliques', '/settings', '/battle', '/arcade'],
    },
    sitemap: 'https://politicsgo.app/sitemap.xml',
  }
}
