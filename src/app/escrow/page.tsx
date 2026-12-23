import type { Metadata } from 'next'
import Link from 'next/link'
import MarketingShell, { buttonStyle, cardStyle, ctaBoxStyle, ghostButtonStyle, gold, h2Style, linkStyle, pStyle } from '@/components/marketing/MarketingShell'
import { faqPage, jsonLd } from '@/lib/structured-data'

const URL = 'https://www.boatclosers.com/escrow'
const TITLE = 'Boat Escrow: How Your Deposit Is Held'
const DESC =
  'How escrow works on BoatClosers: who can hold a boat deposit, what escrow costs, and what happens to the money if the survey is bad or the deal falls through.'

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

const HOLDERS = [
  ['Escrow.com', 'A licensed online escrow service, and the option we recommend. The deal room can check with Escrow.com and show you both when the deposit is funded. BoatClosers has no affiliation with Escrow.com and earns nothing from its fees.'],
  ['Attorney or title company', 'Common on larger or more complex deals. Many charge a flat fee to hold a deposit, so ask for a quote.'],
  ['Licensed broker’s trust account', 'A state-licensed yacht brokerage holds the deposit in its trust account, under its own terms.'],
  ['Another holder you agree on', 'You can name a different holder and write the terms into your agreement. Check that they are licensed and bonded first.'],
  ['Direct to the seller', 'You can agree to this, but it is not escrow. It is the least protected choice, because getting the money back depends on the seller.'],
]

const FAQ = [
  {
    q: 'How much does boat escrow cost?',
    a: 'The holder sets the fee and it is separate from the BoatClosers $249. Escrow.com charges on the amount it holds, so if it holds only the deposit, the fee is based on the deposit and not the price of the boat.',
  },
  {
    q: 'What happens to the deposit if the survey is bad?',
    a: 'If the buyer formally rejects the boat during due diligence, the deposit goes back under the terms you both signed, and the reason is recorded in a Rejection Notice. The holder returns the money, not BoatClosers. Under Escrow.com’s policy, the buyer pays its fee if the deal is cancelled after the money has been approved.',
  },
  {
    q: 'Does BoatClosers hold the money?',
    a: 'No. BoatClosers never holds, touches or releases funds.',
  },
]

const webPage = {
  '@type': 'WebPage',
  '@id': `${URL}#page`,
  url: URL,
  name: TITLE,
  description: DESC,
  isPartOf: { '@id': 'https://www.boatclosers.com/#website' },
  about: { '@id': 'https://www.boatclosers.com/#organization' },
}

export default function Page() {
  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(webPage, faqPage(FAQ)) }}
      />
      <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(32px, 6vw, 44px)', lineHeight: 1.15, margin: '0 0 16px' }}>
        Boat <span style={{ color: gold }}>escrow</span> and deposits
      </h1>
      <p style={{ fontSize: 20, opacity: 0.85, lineHeight: 1.7, marginBottom: 36 }}>
        Escrow means a neutral third party holds the money until the deal terms are met. BoatClosers never holds it. You both choose who does.
      </p>

      <h2 style={{ ...h2Style, marginTop: 36 }}>Who can hold the deposit</h2>
      {HOLDERS.map(([t, d]) => (
        <div key={t} style={cardStyle}>
          <h3 style={{ fontFamily: 'Georgia, serif', fontSize: 21, margin: '0 0 6px' }}>{t}</h3>
          <p style={{ ...pStyle, margin: 0 }}>{d}</p>
        </div>
      ))}

      <h2 style={h2Style}>How it fits into your deal</h2>
      <ol style={{ ...pStyle, paddingLeft: 22 }}>
        <li>The deposit amount and the holder are written into the offer.</li>
        <li>You both sign the purchase agreement.</li>
        <li>The buyer sends the deposit to the holder, and the deal room shows when it is confirmed.</li>
        <li>The buyer completes the survey, sea trial and title checks.</li>
        <li>The holder releases the money when the deal closes, or handles its return if the deal ends.</li>
      </ol>

      <h2 style={h2Style}>Before you send money</h2>
      <p style={pStyle}>
        Confirm wiring instructions by phone, using a number you looked up yourself. Check that the holder is licensed,
        and get its terms and fees in writing.
      </p>
      <p style={pStyle}>
        For more detail, read{' '}
        <Link href="/guides/boat-escrow-for-private-sales" style={linkStyle}>boat escrow for private sales</Link> and{' '}
        <Link href="/guides/boat-deposit-and-escrow" style={linkStyle}>why a boat deal needs a deposit and escrow</Link>.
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
