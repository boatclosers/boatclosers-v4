import type { Metadata } from 'next'
import Link from 'next/link'
import MarketingShell, { buttonStyle, ctaBoxStyle, ghostButtonStyle, gold, h2Style, linkStyle, pStyle } from '@/components/marketing/MarketingShell'
import { jsonLd } from '@/lib/structured-data'

const URL = 'https://www.boatclosers.com/about'
const TITLE = 'About BoatClosers'
const DESC =
  'BoatClosers is an online closing tool for private boat sales, built by a licensed Florida yacht broker and captain. It is not a brokerage and never holds your money.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BoatClosers: close a private boat sale online' }],
    type: 'website',
    url: URL,
    title: TITLE,
    description: DESC,
  },
}


const webPage = {
  '@type': 'AboutPage',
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
        dangerouslySetInnerHTML={{ __html: jsonLd(webPage) }}
      />
      <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(32px, 6vw, 44px)', lineHeight: 1.15, margin: '0 0 16px' }}>
        About <span style={{ color: gold }}>BoatClosers</span>
      </h1>
      <p style={{ fontSize: 20, opacity: 0.85, lineHeight: 1.7, marginBottom: 36 }}>
        BoatClosers helps private buyers and sellers close a boat sale safely, without paying a commission to get the paperwork right.
      </p>

      <h2 style={{ ...h2Style, marginTop: 36 }}>Why it exists</h2>
      <p style={pStyle}>
        Finding a boat or a buyer is often the easy part. Then come the offer, the deposit, the survey, the title and the
        paperwork, usually between two people who have never met. BoatClosers gives you both one place to do all of it, in
        the right order.
      </p>

      <h2 style={h2Style}>Who built it</h2>
      <p style={pStyle}>
        BoatClosers was built by a licensed Florida yacht broker and captain, from how real vessel transactions close,
        including the complicated ones.
      </p>

      <h2 style={h2Style}>What we are, and what we&apos;re not</h2>
      <p style={pStyle}>
        We are an online closing tool for private sales in all 50 states. We are not a brokerage, a law firm, an escrow
        agent or a listing site. We don&apos;t represent either side, and we never hold your money. We are also not
        YachtCloser, which is contract software for yacht brokers from a different company.
      </p>

      <h2 style={h2Style}>Our other boating tools</h2>
      <ul style={{ ...pStyle, paddingLeft: 22 }}>
        <li><a href="https://myboatclosing.com" style={linkStyle}>My Boat Closing</a>: paperwork for simple purchases</li>
        <li><a href="https://myboatinspector.com" style={linkStyle}>My Boat Inspector</a>: a guided used-boat inspection</li>
        <li><a href="https://www.myboatlisting.com" style={linkStyle}>My Boat Listing</a>: a listing builder for private sellers</li>
        <li><a href="https://myboatlogs.com" style={linkStyle}>My Boat Logs</a>: maintenance and ownership records</li>
        <li><a href="/hurricane-plan" style={linkStyle}>Hurricane Plan</a>: a free storm plan for your boat</li>
      </ul>

      <h2 style={h2Style}>Contact</h2>
      <p style={pStyle}>
        Email <a href="mailto:support@boatclosers.com" style={linkStyle}>support@boatclosers.com</a>, or see{' '}
        <Link href="/how-it-works" style={linkStyle}>how it works</Link> and the{' '}
        <Link href="/faq" style={linkStyle}>FAQ</Link>.
      </p>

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
