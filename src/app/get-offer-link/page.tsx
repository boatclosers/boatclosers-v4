import type { Metadata } from 'next'
import Link from 'next/link'
import QuickOfferLinkForm from './QuickOfferLinkForm'

// Ad landing page for boat sellers. One free thing they can use today, with no
// password: a "make an offer" link to paste into their listing. Buyers who use
// it make written offers in a BoatClosers deal room.

const navy = '#0f1b2d'
const gold = '#c9962e'
const cream = '#f5f1e8'

const TITLE = 'Free Offer Link for Your Boat Listing | BoatClosers'
const DESC =
  'Selling your boat? Put a free BoatClosers offer link in your listing. Buyers make written offers in a private deal room instead of lowballing your messages.'

export const metadata: Metadata = {
  // absolute: TITLE already ends in "| BoatClosers", so skip the site-wide " · BoatClosers" ending
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: 'https://www.boatclosers.com/get-offer-link' },
  openGraph: { title: TITLE, description: DESC, images: ['/og-image.png'] },
}

export default function Page() {
  return (
    <div style={{ background: navy, minHeight: '100vh', color: cream, fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" }}>
      <style>{'body{margin:0;background:#0f1b2d}'}</style>
      <header style={{ padding: '22px 28px', borderBottom: `2px dashed ${gold}` }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div style={{ color: gold, fontFamily: 'Georgia, serif', fontSize: 24, letterSpacing: 2, fontWeight: 700 }}>BOATCLOSERS</div>
          <div style={{ color: cream, fontSize: 10, letterSpacing: 3, opacity: 0.75 }}>PRIVATE VESSEL TRANSACTIONS</div>
        </Link>
      </header>

      <main style={{ maxWidth: 640, margin: '0 auto', padding: '40px 22px 72px' }}>
        <div style={{ color: gold, fontWeight: 700, fontSize: 15, marginBottom: 12 }}>Selling your boat?</div>
        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(30px, 6vw, 42px)', lineHeight: 1.15, margin: '0 0 14px' }}>
          Stop the lowball messages. Take written offers.
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.65, opacity: 0.88, margin: '0 0 26px' }}>
          Get a free offer link for your listing. Serious buyers use it to send you a real offer, with price, deposit
          and survey terms, all in writing.
        </p>

        <div style={{ background: cream, color: navy, borderRadius: 8, padding: '24px 22px' }}>
          <QuickOfferLinkForm />
        </div>

        <ul style={{ listStyle: 'none', padding: 0, margin: '28px 0 0', display: 'grid', gap: 12, fontSize: 15.5, lineHeight: 1.55 }}>
          {[
            'Free to make the link, and free for buyers to make an offer.',
            'Every offer and counter is in writing, in one place.',
            'The buyer’s deposit goes to a neutral escrow company, not to you or us.',
            'When you agree on a deal, BoatClosers walks you both through survey, paperwork and closing for a flat $249, instead of a broker’s 10%.',
          ].map((t) => (
            <li key={t} style={{ display: 'flex', gap: 10 }}>
              <span style={{ color: gold, fontWeight: 700 }} aria-hidden="true">✓</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>

        <p style={{ fontSize: 13, opacity: 0.6, marginTop: 28, lineHeight: 1.6 }}>
          BoatClosers is an online closing tool for private boat sales. Not a brokerage, and we never hold your money.{' '}
          <Link href="/" style={{ color: gold }}>See how it works</Link>
        </p>
      </main>
    </div>
  )
}
