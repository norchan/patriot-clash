import type { Metadata, Viewport } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import { Inter } from 'next/font/google'
import JsonLd from '@/components/JsonLd'
import { DEFAULT_TITLE, META_DESCRIPTION, SITE_ORIGIN, orgGraph } from '@/lib/seo'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })
// Public AdSense publisher id (visible in page source anyway) — hardcoded so
// verification works without extra env setup; env can override.

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: DEFAULT_TITLE,
    template: '%s | PoliticsGo',
  },
  description: META_DESCRIPTION,
  // Link-preview card (Twitter/X, iMessage, Discord…): a real battle — the
  // Trump bobblehead throwing down — reads far better than the map (Michael
  // 2026-09-21). Without these tags a share is just a bare URL.
  openGraph: {
    title: 'PoliticsGo — pick a side and fight for your town',
    description: 'Catch and battle the other party in the streets, capture your town hall, and put your town on the map.',
    url: '/',
    siteName: 'PoliticsGo',
    type: 'website',
    // ?v busts the card cache when the image is swapped
    images: [{ url: '/og.jpg?v=3', width: 1200, height: 630, alt: 'PoliticsGo — a street brawl between party fighters' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PoliticsGo — pick a side and fight for your town',
    description: 'Catch and battle the other party in the streets, capture your town hall, and put your town on the map.',
    images: ['/og.jpg?v=3'],
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'PoliticsGo',
    startupImage: '/icons/apple-touch-icon.png',
  },
  icons: {
    icon: [
      { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  other: {
    'mobile-web-app-capable': 'yes',
    // AdSense site-ownership verification
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1a2e',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={inter.className}>
          <JsonLd data={orgGraph()} />
          {children}
          {/* AdSense shelved (Michael 2026-08-10) — no ads served, script
              removed so the Play review sees a clean, ad-free app. Re-add the
              Script tag (git history) if ads ever return. */}
        </body>
      </html>
    </ClerkProvider>
  )
}