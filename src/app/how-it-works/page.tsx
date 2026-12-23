import type { Metadata } from 'next'
import Link from 'next/link'
import MarketingShell, { buttonStyle, cardStyle, ctaBoxStyle, ghostButtonStyle, gold, h2Style, linkStyle, pStyle } from '@/components/marketing/MarketingShell'
import { boatClosersApp, faqPage, jsonLd } from '@/lib/structured-data'
import { DOCUMENTS } from '@/data/documents'
import { FAQS } from '@/lib/faqs'

const URL = 'https://www.boatclosers.com/how-it-works'
const TITLE = 'How It Works, Step by Step'
const DESC =
  'How a private boat sale closes on BoatClosers: open a deal, agree on terms, sign, fund the deposit, do the due diligence, then sign the closing documents.'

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

const STEPS = [
  ['Open the deal', 'Buyer or seller can start. Enter the boat, then invite the other party by email or with a link. They join free.'],
  ['Agree on the terms', 'Price, deposit, contingencies and deadlines go back and forth in one thread, so you both always see the latest offer and whose turn it is.'],
  ['Sign the purchase agreement', 'The agreement is built from the terms you settled on, and you both sign online. The $249 is due after both signatures, from whoever started the deal.'],
  ['Put down the deposit', 'If your deal has a deposit, the buyer sends it to the holder you both chose, such as Escrow.com, an attorney or a licensed broker’s trust account.'],
  ['Do the due diligence', 'Survey, sea trial, title and lien checks, with your deadline in view. The buyer then accepts the boat, rejects it or proposes a new price.'],
  ['Sign and close', `The closing documents fill in from your deal. There are ${DOCUMENTS.length} in all, and you see the ones yours needs. The money is released, the title is signed over, and you both keep the file.`],
]
// Same answers as the FAQ page, so the two never drift apart.
const FAQ = ['which-states', 'deal-falls-through'].flatMap((id) => FAQS.filter((f) => f.id === id))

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
        How <span style={{ color: gold }}>BoatClosers</span> works
      </h1>
      <p style={{ fontSize: 20, opacity: 0.85, lineHeight: 1.7, marginBottom: 36 }}>
        You found each other. BoatClosers takes the sale from the first offer to the signed title, in one deal room you both share.
      </p>

      <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {STEPS.map(([t, d], i) => (
          <li key={t} style={cardStyle}>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 23, lineHeight: 1.3, margin: '0 0 8px' }}>
              <span style={{ color: gold }}>{i + 1}.</span> {t}
            </h2>
            <p style={{ ...pStyle, margin: 0 }}>{d}</p>
          </li>
        ))}
      </ol>

      <h2 style={h2Style}>What we do and don&apos;t do</h2>
      <p style={pStyle}>
        BoatClosers is an online closing tool, not a brokerage. We don&apos;t represent either side, list boats or hold
        your money. You make the decisions, and the deal room keeps the terms, dates and paperwork in order.
      </p>
      <p style={pStyle}>
        See <Link href="/pricing" style={linkStyle}>what it costs</Link>,{' '}
        <Link href="/escrow" style={linkStyle}>how the deposit is protected</Link>, or read the full{' '}
        <Link href="/buyers-guide" style={linkStyle}>buyer&apos;s guide</Link> or{' '}
        <Link href="/sellers-guide" style={linkStyle}>seller&apos;s guide</Link>.
      </p>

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
