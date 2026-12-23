import type { Metadata } from 'next'
import Link from 'next/link'
import MarketingShell, { buttonStyle, cardStyle, ctaBoxStyle, ghostButtonStyle, gold, h2Style, linkStyle, pStyle } from '@/components/marketing/MarketingShell'
import { boatClosersApp, faqPage, jsonLd } from '@/lib/structured-data'
import { DOCUMENTS } from '@/data/documents'
import { FAQS } from '@/lib/faqs'

const URL = 'https://www.boatclosers.com/pricing'
const TITLE = 'Pricing: $249 Flat Per Boat Sale'
const DESC =
  'BoatClosers costs a flat $249 per boat sale, whatever the boat costs. Free to start, paid only after both sides sign. No commission and no subscription.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BoatClosers: close a private boat sale online' }],
    type: 'website',
    url: URL,
    title: `${TITLE} | BoatClosers`,
    description: DESC,
  },
}

// Same answers as the FAQ page, so the two never drift apart.
const FAQ = ['who-pays', 'use-broker-or-attorney'].flatMap((id) => FAQS.filter((f) => f.id === id))

const webPage = {
  '@type': 'WebPage',
  '@id': `${URL}#page`,
  url: URL,
  name: TITLE,
  description: DESC,
  isPartOf: { '@id': 'https://www.boatclosers.com/#website' },
  about: { '@id': 'https://www.boatclosers.com/#app' },
}

export default function Page() {
  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(webPage, boatClosersApp, faqPage(FAQ)) }}
      />
      <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(32px, 6vw, 44px)', lineHeight: 1.15, margin: '0 0 16px' }}>
        Pricing: <span style={{ color: gold }}>$249 flat</span> per deal
      </h1>
      <p style={{ fontSize: 20, opacity: 0.85, lineHeight: 1.7, marginBottom: 36 }}>
        One price for the whole closing, whatever the boat costs. No commission, no percentage and no subscription.
      </p>

      <h2 style={{ ...h2Style, marginTop: 36 }}>What the $249 includes</h2>
      <ul style={{ ...pStyle, paddingLeft: 22 }}>
        <li>One deal room shared by buyer and seller</li>
        <li>Offers, counteroffers and contingencies</li>
        <li>Deposit terms, with the escrow holder you choose</li>
        <li>Due diligence and closing checklists</li>
        <li>All {DOCUMENTS.length} documents, filled in from your deal</li>
        <li>Electronic signatures for both sides</li>
      </ul>

      <h2 style={h2Style}>When you pay</h2>
      <p style={pStyle}>
        Opening a deal, inviting the other party and negotiating are free. The $249 is due after you both sign the
        purchase agreement. Whoever started the deal pays it. The other party joins free.
      </p>
      <p style={pStyle}>
        If a deal you paid for falls through before closing, you can start another one within 60 days at no additional
        fee. Except where the law requires it, the $249 is otherwise non-refundable.
      </p>

      <h2 style={h2Style}>What costs extra</h2>
      <p style={pStyle}>
        Services from other companies are paid to them directly: the <Link href="/escrow" style={linkStyle}>escrow</Link>{' '}
        holder&apos;s fee, a marine survey, a haul-out, a notary or attorney if your deal needs one, and your state&apos;s
        title, registration and tax.
      </p>

      <h2 style={h2Style}>Smaller deal, or just looking?</h2>
      <div style={cardStyle}>
        <p style={{ ...pStyle, margin: 0 }}>
          <strong>Simple purchase, price already agreed:</strong>{' '}
          <a href="https://myboatclosing.com" style={linkStyle}>My Boat Closing</a> covers the paperwork for $29.99.
        </p>
      </div>
      <div style={cardStyle}>
        <p style={{ ...pStyle, margin: 0 }}>
          <strong>Free tools:</strong> <Link href="/hin-check" style={linkStyle}>HIN check</Link>,{' '}
          <Link href="/lien-check" style={linkStyle}>lien check</Link> and the{' '}
          <Link href="/broker-commission-calculator" style={linkStyle}>broker commission calculator</Link>.
        </p>
      </div>

      <h2 style={h2Style}>Common questions</h2>
      {FAQ.map((f) => (
        <div key={f.q} style={{ marginBottom: 24 }}>
          <h3 style={{ fontFamily: 'Georgia, serif', fontSize: 21, margin: '0 0 6px' }}>{f.q}</h3>
          <p style={pStyle}>{f.a}</p>
        </div>
      ))}

      <div style={ctaBoxStyle}>
        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 24, marginTop: 0 }}>Ready to start?</h2>
        <p style={{ ...pStyle, marginBottom: 26 }}>
          Opening a deal is free. The $249 is due only after you both sign, and the other party joins free.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <Link href="/?start=buyer" style={buttonStyle}>
            Start as buyer
          </Link>
          <Link href="/?start=seller" style={ghostButtonStyle}>
            Start as seller
          </Link>
        </div>
      </div>
    </MarketingShell>
  )
}
