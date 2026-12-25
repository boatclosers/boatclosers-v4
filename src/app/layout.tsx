import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import MetaPixel from '@/components/MetaPixel'
import SiteAnalytics from '@/components/SiteAnalytics'
import StartLinkTracker from '@/components/StartLinkTracker'

import { GOOGLE_ADS_ID } from '@/lib/track'

const GA_ID = 'G-TSE5VMCK7N'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0f1b2d' }

export const metadata: Metadata = {
  metadataBase: new URL('https://www.boatclosers.com'),
  title: {
    default: 'Sell or Buy a Boat Privately, Close It Online | BoatClosers',
    template: '%s · BoatClosers',
  },
  description:
    'Selling or buying a boat privately? Close the deal online: offers, escrow, inspections and every state’s paperwork in one deal room. Flat $249. Not a brokerage.',
  keywords: [
    'sell a boat without a broker',
    'buy a boat without a broker',
    'private boat sale',
    'boat bill of sale',
    'boat purchase agreement',
    'boat title transfer',
    'boat closing documents',
    'boat sale paperwork',
    'boat escrow',
    'USCG documented vessel transfer',
    'how to sell a boat privately',
    'inherited boat sale',
    'how to buy a used boat',
    'selling my boat',
    'boat for sale by owner',
    'sell a yacht privately',
    'sell a sailboat',
    'sell a pontoon boat',
    'jet ski bill of sale',
    'boat title',
    'how to buy a boat safely',
    'boat buying scams',
    'AI boat buying assistant',
    'use ChatGPT to buy a boat',
    'use AI to sell a boat',
  ],
  authors: [{ name: 'BoatClosers' }],
  creator: 'BoatClosers',
  applicationName: 'BoatClosers',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icons/bc-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icons/bc-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/icons/bc-180.png',
  },
  appleWebApp: { capable: true, title: 'BoatClosers', statusBarStyle: 'black-translucent' },
  // No sitewide canonical here on purpose: a canonical set in this layout is
  // inherited by every page that doesn't set its own, which tells Google that
  // page is just a copy of the homepage. The homepage sets its own in page.tsx.
  openGraph: {
    type: 'website',
    url: 'https://www.boatclosers.com',
    siteName: 'BoatClosers',
    title: 'Sell or Buy a Boat Privately, Close It Online | BoatClosers',
    description:
      'Online closing tool for private boat sales. Offers, escrow, inspections and every state’s paperwork in one deal room. Flat $249. Not a brokerage.',
    locale: 'en_US',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'BoatClosers — close a private boat sale online',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sell or Buy a Boat Privately, Close It Online | BoatClosers',
    description:
      'Online closing tool for private boat sales. Offers, escrow, inspections and every state’s paperwork in one deal room. Flat $249. Not a brokerage.',
    images: ['/og-image.png'],
  },
  // Bing Webmaster Tools site verification (used for myboatclosing.com,
  // which is served by this app; harmless on boatclosers.com).
  verification: {
    other: { 'msvalidate.01': 'D6CE284E5391B083F5C801D6A3529F5D' },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Landing-page fonts, loaded for every screen so the app matches it. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Before paint: if there's a saved session or link parameters, show the
            loading screen instead of flashing the homepage (see BoatClosersApp). */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(location.pathname==='/'&&(localStorage.getItem('bc_session')||location.search.length>1)){document.documentElement.classList.add('bc-boot')}}catch(e){}" }} />
        <style dangerouslySetInnerHTML={{ __html: ".bc-boot-overlay{display:none}html.bc-boot .bc-boot-overlay{display:flex}html.bc-boot .bc-boot-landing{visibility:hidden}" }} />
        <link id="bc-landing-fonts" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&family=Inter:wght@400;500;600;700&display=swap" />
      </head>
      <body>
        {children}
        {/* Meta Pixel: loads only when NEXT_PUBLIC_META_PIXEL_ID is set in Vercel. */}
        <MetaPixel />
        {/* Vercel Web Analytics: privacy-friendly visitor counts the weekly sales report reads. */}
        <SiteAnalytics />
        {/* Counts taps on links that start a deal (no personal details). */}
        <StartLinkTracker />
        {/* Google Analytics 4. Loaded with afterInteractive so it never blocks
            first paint — the deal flow renders before analytics touches the page. */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
            ${GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}');` : ''}
          `}
        </Script>
      </body>
    </html>
  )
}
