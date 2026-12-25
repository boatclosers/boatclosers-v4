import BoatClosersApp from '@/components/BoatClosersApp'
import type { Metadata } from 'next'
import { organization, website, boatClosersApp, jsonLd } from '@/lib/structured-data'

// The homepage's own canonical address (kept here, not in the shared layout,
// so other pages never inherit it).
// The title and description are aimed at the searches that already find the
// homepage in Google (e.g. "boat closing services", "yacht closing company",
// "fsbo vessel closing company"). Other pages keep the layout's default.
const TITLE = 'Private Boat Sale Closing Service, Flat $249 | BoatClosers'
const DESC =
  'Online closing service for private (FSBO) boat and yacht sales. Offers, escrow and paperwork for a flat $249. Works with ChatGPT, Claude and Grok. Not a broker.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: 'https://www.boatclosers.com' },
  openGraph: {
    type: 'website',
    url: 'https://www.boatclosers.com',
    siteName: 'BoatClosers',
    title: TITLE,
    description: DESC,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BoatClosers — close a private boat sale online' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/og-image.png'] },
}

// Rendered on the server too, so the homepage text (headline, sections,
// buttons) is in the HTML that Google and link previews read. Signed-in
// visitors still go straight to their deal once the app loads.
// The JSON-LD block is invisible: it tells search engines and AI answer
// engines what BoatClosers is, what it costs and who makes it.
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(organization, website, boatClosersApp) }}
      />
      <BoatClosersApp />
    </>
  )
}
