import type { Metadata } from 'next'
import Link from 'next/link'
import SiteFooterLinks from '@/components/SiteLinks'
import { STATE_GUIDES } from '@/lib/state-guides'
import { TOPIC_GUIDES } from '@/lib/topic-guides'

export const metadata: Metadata = {
  title: 'Private Boat Sale Guides',
  description:
    'Practical guides to buying and selling a boat privately: negotiation, marine surveys, buyer and seller due diligence, required documents, deposits and escrow, and closing without a broker.',
  alternates: {
    canonical: 'https://www.boatclosers.com/guides',
  },
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BoatClosers: close a private boat sale online' }],
    type: 'website',
    url: 'https://www.boatclosers.com/guides',
    title: 'Private Boat Sale Guides',
    description:
      'Practical guides to buying and selling a boat privately, without a broker.',
  },
}

const navy = '#0f1b2d'
const gold = '#c9962e'
const cream = '#f5f1e8'

const guides: { slug: string; title: string; blurb: string; href?: string }[] = [
  {
    slug: 'boat-ai-prompts',
    href: '/boat-ai-prompts',
    title: '10 Free AI Prompts for Buying or Selling a Boat',
    blurb:
      'Copy and paste into ChatGPT, Claude or any AI: check the boat, write the offer, answer a lowball, spot a fake buyer and plan closing day.',
  },
  {
    slug: 'sell-a-boat-without-a-broker',
    title: 'How to Sell a Boat Privately Without a Broker',
    blurb:
      'The full process end to end: pricing against real sold comps, gathering paperwork before you list, filtering serious buyers, and closing in the right order.',
  },
  {
    slug: 'buy-a-boat-without-a-broker',
    title: 'How to Buy a Boat Without a Broker: A Step-by-Step Closing Guide',
    blurb:
      'The buyer’s path in six steps: verify the HIN, make a deposit-backed offer, sign the agreement, use escrow, survey and renegotiate, and file for title.',
  },
  {
    slug: 'how-to-negotiate-boat-purchase',
    title: 'How to Negotiate a Private Boat Purchase',
    blurb:
      'Why you should see the vessel before you make a real offer, how to anchor on sold prices, and why the survey is your second negotiation.',
  },
  {
    slug: 'marine-survey-what-it-covers',
    title: 'What a Marine Survey Covers and What It Costs',
    blurb:
      'What the surveyor actually inspects, what it costs, why the haul-out and sea trial are not optional, and how to read the report you get back.',
  },
  {
    slug: 'boat-survey-came-back-bad',
    title: 'What to Do When a Boat Survey Comes Back Bad',
    blurb:
      'How to sort the findings, get real repair numbers, and decide whether to renegotiate, require repairs, or withdraw and recover your deposit.',
  },
  {
    slug: 'seller-due-diligence-boat-sale',
    title: 'Seller Due Diligence: What You Owe the Buyer and What Protects You',
    blurb:
      'Verify your own title and payoff before you list, know what you must disclose, vet the buyer, and protect yourself after the boat leaves the dock.',
  },
  {
    slug: 'documents-needed-private-boat-sale',
    title: 'What Documents You Need to Close a Private Boat Sale',
    blurb:
      'The four documents every private sale requires, the ones people forget, and why the sequence they are signed in protects both sides.',
  },
  {
    slug: 'boat-deposit-and-escrow',
    title: 'Why Every Private Boat Deal Needs a Deposit and Escrow',
    blurb:
      'What a deposit actually commits, when it should be refundable, and why a seller holding the money is the fastest route to a dispute.',
  },
  {
    slug: 'buy-used-boat-private-seller-florida',
    title: 'How to Buy a Used Boat From a Private Seller in Florida',
    blurb:
      'HIN and lien checks, the inspection, paying safely, the bill of sale that doubles as temporary registration, and titling within 30 days.',
  },
  {
    slug: 'boat-bill-of-sale',
    title: 'Boat Bill of Sale: What It Must Include to Hold Up',
    blurb:
      'Hull identification number, purchase price, as-is language, lien affirmation, and when your state requires a notary.',
  },
  {
    slug: 'texas-boat-bill-of-sale',
    title: 'Texas Boat Bill of Sale and Title Transfer',
    blurb:
      'The PWD 143 and PWD 144 forms that act as the bill of sale, the 6.25% boat tax and its cap, the 45 working day deadline, outboards and trailers.',
  },
  {
    slug: 'broker-vs-boatclosers-vs-diy',
    title: 'Selling a Boat: Broker vs. BoatClosers vs. Doing It Yourself',
    blurb:
      'An honest side-by-side: what each costs, who finds the buyer, how deposits and paperwork work, and when a broker is worth the commission.',
  },
  // Topic guides from src/lib/topic-guides.ts
  ...TOPIC_GUIDES.map((g) => ({ slug: g.slug, title: g.title, blurb: g.description })),
  // State guides from src/lib/state-guides.ts
  ...STATE_GUIDES.map((g) => ({
    slug: g.slug,
    title: `${g.state} Boat Bill of Sale and Title Transfer`,
    blurb: g.description,
  })),
]

export default function Page() {
  return (
    <div style={{ background: navy, minHeight: '100vh', color: cream }}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          padding: '24px 20px',
          borderBottom: `2px dashed ${gold}`,
        }}
      >
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div
            style={{
              color: gold,
              fontFamily: 'Georgia, serif',
              fontSize: 26,
              letterSpacing: 2,
              fontWeight: 700,
            }}
          >
            BOATCLOSERS
          </div>
          <div style={{ color: cream, fontSize: 10, letterSpacing: 3, opacity: 0.75 }}>
            PRIVATE VESSEL TRANSACTIONS
          </div>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <Link
            href="/guides"
            style={{
              color: cream,
              textDecoration: 'none',
              fontSize: 15,
              opacity: 0.85,
            }}
          >
            Guides
          </Link>
          <Link
            href="/faq"
            style={{
              color: cream,
              textDecoration: 'none',
              fontSize: 15,
              opacity: 0.85,
            }}
          >
            FAQ
          </Link>
          <Link
            href="/"
            style={{
              background: gold,
              color: navy,
              padding: '12px 26px',
              borderRadius: 4,
              fontWeight: 700,
              textDecoration: 'none',
              fontSize: 15,
            }}
          >
            Get Started
          </Link>
        </div>
      </header>

      <main
        style={{
          maxWidth: 820,
          margin: '0 auto',
          padding: '64px 24px 80px',
        }}
      >
        <h1
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: 44,
            lineHeight: 1.15,
            marginBottom: 16,
          }}
        >
          Private Boat Sale <span style={{ color: gold }}>Guides</span>
        </h1>
        <p style={{ fontSize: 20, opacity: 0.85, lineHeight: 1.7, marginBottom: 52 }}>
          Straight answers on how a private boat transaction actually works, written
          for buyers and sellers handling the deal themselves.
        </p>

        <p style={{ fontSize: 17, opacity: 0.85, lineHeight: 1.7, margin: '-28px 0 40px' }}>
          Looking for a quick answer instead?{' '}
          <Link href="/faq" style={{ color: gold, fontWeight: 700 }}>
            Browse the private boat sale FAQ →
          </Link>
        </p>

        {guides.map((g) => (
          <Link
            key={g.slug}
            href={g.href ?? `/guides/${g.slug}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div
              style={{
                border: '1px solid rgba(201,150,46,0.35)',
                borderRadius: 6,
                padding: '28px 30px',
                marginBottom: 20,
                background: 'rgba(201,150,46,0.05)',
              }}
            >
              <h2
                style={{
                  fontFamily: 'Georgia, serif',
                  color: gold,
                  fontSize: 25,
                  lineHeight: 1.25,
                  margin: '0 0 10px',
                }}
              >
                {g.title}
              </h2>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.7, opacity: 0.85 }}>
                {g.blurb}
              </p>
              <div style={{ marginTop: 16, color: gold, fontSize: 15, fontWeight: 700 }}>
                Read the guide
              </div>
            </div>
          </Link>
        ))}

        <div
          style={{
            marginTop: 48,
            padding: 36,
            border: `1px solid ${gold}`,
            borderRadius: 6,
            background: 'rgba(201,150,46,0.07)',
          }}
        >
          <h3 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 24, marginTop: 0 }}>
            Ready to run the deal itself
          </h3>
          <p style={{ marginBottom: 26, fontSize: 17, lineHeight: 1.7 }}>
            BoatClosers turns a private conversation into a structured transaction:
            deposit-backed offers, organized negotiation, secure escrow, and 56
            professional documents generated and ready to sign. No broker, no
            commission. Flat $249, paid only after you both sign.
          </p>
          <Link
            href="/"
            style={{
              display: 'inline-block',
              background: gold,
              color: navy,
              padding: '14px 32px',
              borderRadius: 4,
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            Start Your Deal
          </Link>
        </div>
      </main>

      <footer
        style={{
          borderTop: `2px dashed ${gold}`,
          padding: '28px 32px',
          textAlign: 'center',
          fontSize: 13,
          opacity: 0.75,
        }}
      >
        <SiteFooterLinks />
        © {new Date().getFullYear()} BoatClosers · Private Vessel Transactions
      </footer>
    </div>
  )
}
