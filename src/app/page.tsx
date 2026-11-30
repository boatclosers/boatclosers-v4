import BoatClosersApp from '@/components/BoatClosersApp'
import type { Metadata } from 'next'
import { organization, website, boatClosersApp, jsonLd } from '@/lib/structured-data'

// The homepage's own canonical address (kept here, not in the shared layout,
// so other pages never inherit it).
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.boatclosers.com' },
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
