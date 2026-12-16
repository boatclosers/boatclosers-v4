import type { Metadata } from 'next'
import Link from 'next/link'
import TopicGuidePage, { topicGuideMetadata } from '@/components/TopicGuide'
import { getTopicGuide } from '@/lib/topic-guides'

const g = getTopicGuide('boat-purchase-agreement')
const IMG = 'https://www.boatclosers.com/guides/boat-purchase-agreement-sample.png'
const IMG_ALT = 'Sample BoatClosers boat purchase and sale agreement, 23 sections, marked SAMPLE'

const base = topicGuideMetadata(g)
export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [{ url: IMG, width: 1000, height: 1000, alt: IMG_ALT }] },
}

const navy = '#0f1b2d'
const gold = '#c9962e'
const cream = '#f5f1e8'
const btn = {
  display: 'inline-block',
  background: gold,
  color: navy,
  padding: '14px 26px',
  borderRadius: 4,
  fontWeight: 700,
  textDecoration: 'none',
} as const
const btnOutline = { ...btn, background: 'transparent', border: `1px solid ${gold}`, color: gold } as const
const cell = { padding: '10px 12px', borderBottom: '1px solid rgba(201,150,46,0.3)', verticalAlign: 'top' as const }

// What a typical free one-page form leaves out, next to what the BoatClosers
// agreement covers. Every right-hand fact comes from the agreement the app
// generates (src/data/documents.js "psa" and the purchase agreement screen).
const ROWS: [string, string, string][] = [
  ['Buyer, seller, boat, engines, price', 'Yes', 'Yes, copied from your deal'],
  ['Survey, sea trial and financing conditions', 'Usually listed', 'Yes, each with a deadline date'],
  ['Who holds the deposit', 'Often not covered', 'Names the holder: Escrow.com, an attorney, a licensed broker or another holder you pick'],
  ['Deadline to fund the deposit', 'Rarely', 'Yes, and what the seller can do if it isn’t paid'],
  ['What happens if the buyer backs out', 'Rarely', 'Yes (Buyer Default)'],
  ['What happens if the seller backs out', 'Rarely', 'Yes (Seller Default)'],
  ['Deposit dispute', 'Rarely', 'Yes (Disputed Earnest Money)'],
  ['Price change after the survey', 'Start over', 'Written addendum, original stays intact'],
  ['Signing', 'Print, sign, scan', 'Both sign online'],
]

function FreeAgreementBlock() {
  return (
    <section
      style={{
        margin: '36px 0 12px',
        padding: 28,
        border: `1px solid ${gold}`,
        borderRadius: 6,
        background: 'rgba(201,150,46,0.07)',
      }}
    >
      <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 0 }}>
        Create your boat purchase agreement free
      </h2>
      <p>
        BoatClosers builds a full 23-section purchase and sale agreement from your offer: the boat, price, deposit,
        who holds the deposit, survey and sea trial deadlines, closing date, and what happens if either side backs out.
        Building it, negotiating and signing are free. The $249 is due only after both of you have signed, to make
        the deal binding, and only the person who started the deal pays it.
      </p>
      <figure style={{ margin: '24px 0' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/guides/boat-purchase-agreement-sample.png"
          alt={IMG_ALT}
          width={1000}
          height={1000}
          loading="lazy"
          style={{ width: '100%', height: 'auto', borderRadius: 4, border: `1px solid ${gold}` }}
        />
        <figcaption style={{ fontSize: 14, opacity: 0.7, marginTop: 8 }}>
          A preview of the agreement BoatClosers creates. Yours is filled in with your boat, your price and your
          dates.
        </figcaption>
      </figure>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 8 }}>
        <Link href="/?start=buyer" style={btn}>
          I’m buying: create it free
        </Link>
        <Link href="/?start=seller" style={btnOutline}>
          I’m selling: create it free
        </Link>
      </div>

      <h3 style={{ fontFamily: 'Georgia, serif', color: cream, fontSize: 22, marginTop: 36 }}>
        Free one-page form vs the BoatClosers agreement
      </h3>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 16, lineHeight: 1.5 }}>
          <thead>
            <tr style={{ color: gold, textAlign: 'left' }}>
              <th style={cell}>What it covers</th>
              <th style={cell}>Typical free form</th>
              <th style={cell}>BoatClosers</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([what, form, bc]) => (
              <tr key={what}>
                <td style={cell}>{what}</td>
                <td style={{ ...cell, opacity: 0.75 }}>{form}</td>
                <td style={cell}>{bc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default function Page() {
  return (
    <TopicGuidePage g={g}>
      <FreeAgreementBlock />
    </TopicGuidePage>
  )
}
