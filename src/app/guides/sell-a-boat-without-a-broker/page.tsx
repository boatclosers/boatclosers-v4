import type { Metadata } from 'next'
import Link from 'next/link'
import GuideOffer, { GuideStartButtons } from '@/components/GuideOffer'
import SiteFooterLinks from '@/components/SiteLinks'
import { guideJsonLdGraph } from '@/lib/guide-schema'

export const metadata: Metadata = {
  title: 'How to Sell a Boat Privately: Step-by-Step Guide (No Broker Needed)',
  description:
    'How to sell a boat privately, step by step: price it, gather the paperwork, list it, screen buyers, put the offer in writing, handle the survey, get paid safely, and sign over the title.',
  alternates: {
    canonical: 'https://www.boatclosers.com/guides/sell-a-boat-without-a-broker',
  },
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BoatClosers: close a private boat sale online' }],
    type: 'article',
    url: 'https://www.boatclosers.com/guides/sell-a-boat-without-a-broker',
    title: 'How to Sell a Boat Privately: Step-by-Step Guide',
    description:
      'How to sell a boat privately, step by step, from pricing to signing over the title.',
  },
}

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is it legal to sell a boat privately without a broker?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Selling your own boat is legal in every state. You don't need a license to sell a boat you own; you need a clean title (or Coast Guard documentation), a bill of sale, and a buyer."
      }
    },
    {
      "@type": "Question",
      "name": "What paperwork do I need to sell my boat privately?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The title or Coast Guard documentation, a bill of sale (use your state's official form if it has one), a lien release if there was a loan, and the trailer title if a trailer is included. Many states also want you to file a notice of sale."
      }
    },
    {
      "@type": "Question",
      "name": "What is the safest way to get paid for a boat?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A wire you have confirmed arrived in your account, a cashier's check verified with the issuing bank, or an escrow service that releases funds at closing. Avoid personal checks, payment apps and any overpayment."
      }
    },
    {
      "@type": "Question",
      "name": "Can I sell my boat if I still owe money on it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The loan is paid off from the sale price at closing: the payoff goes directly to your lender, the rest comes to you, and the lender releases its lien so the title can transfer."
      }
    }
  ]
}

// Article (with picture, author and date) + breadcrumb, like every other guide.
// dateModified = the last time this page's content changed.
const ARTICLE_LD = {
  '@context': 'https://schema.org',
  '@graph': guideJsonLdGraph({
    slug: 'sell-a-boat-without-a-broker',
    title: 'How to Sell a Boat Privately: Step-by-Step Guide (No Broker Needed)',
    description:
      'How to sell a boat privately, step by step: price it, gather the paperwork, list it, screen buyers, put the offer in writing, handle the survey, get paid safely, and sign over the title.',
    dateModified: '2026-12-27',
  }),
}

const navy = '#0f1b2d'
const gold = '#c9962e'
const cream = '#f5f1e8'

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

      <article
        style={{
          maxWidth: 760,
          margin: '0 auto',
          padding: '64px 24px 80px',
          fontSize: 18,
          lineHeight: 1.75,
        }}
      >
        <h1
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: 44,
            lineHeight: 1.15,
            marginBottom: 20,
          }}
        >
          How to Sell a Boat Privately{' '}
          <span style={{ color: gold }}>Without a Broker</span>
        </h1>

        <p style={{ fontSize: 20, opacity: 0.85, marginBottom: 44 }}>
          Selling a boat privately is legal in every state, and on a vessel worth a few
          hundred thousand dollars it keeps a great deal of money in your pocket. What
          a broker actually provides is structure, and structure is something you can
          put in place yourself. Buying instead? See{' '}
          <Link href="/guides/buy-a-boat-without-a-broker" style={{ color: gold }}>
            how to buy a boat without a broker
          </Link>
          .
        </p>

        <p>
          <strong style={{ color: gold }}>The short version:</strong> to sell a boat
          privately, price it against real sales, gather the title and records, list it
          where buyers look, screen buyers and show the boat, put the offer in writing
          with a deposit, handle the survey, get paid in funds that have actually
          cleared, and only then sign over the title and bill of sale. Each step is
          below.
        </p>

        <GuideOffer kind="bc" title="Got a buyer? Close the sale yourself." />

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 44 }}>
          What you are really replacing
        </h2>
        <p>
          A broker does four things worth paying for: they price the boat against real
          comparable sales, they filter serious buyers from tire-kickers, they keep
          the negotiation orderly, and they make sure the paperwork closes correctly.
          The marketing is the smallest part of the job, though it is the part most
          people assume they are buying.
        </p>
        <p>
          A ten percent commission on a three hundred thousand dollar boat is thirty
          thousand dollars. Handled deliberately, each of those four functions can be
          covered for a fraction of that.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step one: price it against actual sales
        </h2>
        <p>
          Asking prices are not data. Sold prices are. Look at what comparable hulls
          in comparable condition actually closed for, not what similar boats are
          currently listed at, because listings that have sat for eight months are
          priced wrong by definition.
        </p>
        <p>
          Account honestly for engine hours, survey history, and whether major systems
          are original. A boat priced ten percent over the market will sit, and a boat
          that sits gets stale. Buyers notice listing age and read it as a problem.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step two: document the vessel before you list it
        </h2>
        <p>
          Gather the title or Coast Guard documentation, maintenance records, prior
          surveys, engine service history, and any outstanding lien information before
          the first showing. Sellers who scramble for paperwork after accepting an
          offer are the ones whose deals stall for weeks.
        </p>
        <p>
          If there is a lien on the boat, contact the lender now and find out exactly
          what their payoff and release process requires. That single phone call
          prevents the most common closing delay in private vessel sales. Our{' '}
          <Link href="/guides/documents-needed-private-boat-sale" style={{ color: gold }}>
            full document checklist
          </Link>{' '}
          covers everything you should have on hand.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step three: list it where buyers look
        </h2>
        <p>
          Most private boats sell through Facebook Marketplace, Boat Trader, Craigslist
          and owner forums for the make you own. Post in more than one place, and use
          the same price everywhere.
        </p>
        <p>
          Good photos sell boats: wash it first, shoot in daylight, and include the
          helm, engines, hull, cabin, trailer and the HIN plate. Write a description
          that answers the questions buyers always ask: year, make and model, engine
          hours, service history, what&rsquo;s included, what doesn&rsquo;t work, and
          where the boat is. Honest listings get fewer wasted calls and fewer fights
          after the survey.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step four: screen buyers, then show the boat
        </h2>
        <p>
          A serious buyer asks about survey scheduling, engine hours, and whether the
          boat has been in salt or fresh water. A browser asks whether you would take
          half. The fastest filter is a written offer with a deposit attached, because
          people who are not serious will not put money behind a number.
        </p>
        <p>
          Be equally cautious in the other direction. Buyers who want to close
          immediately without a survey, who propose overpayment schemes, or who push
          hard to wire funds outside a neutral holding account are the two most common
          fraud patterns in this market.
        </p>
        <p>
          For showings, meet at the boat, bring a friend, and have the paperwork ready
          to show (not hand over). A sea trial is for buyers who have already made an
          offer, or are about to. Don&rsquo;t take strangers out for a joyride.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step five: put the offer in writing
        </h2>
        <p>
          Verbal agreements on a dock feel efficient and are worth nothing. A written
          purchase agreement fixes the price, the deposit, the contingency period, who
          pays for haul-out and survey, and what happens if the survey comes back
          poorly. Every one of those becomes a dispute later if it is not settled
          first.
        </p>
        <p>
          The deposit is what turns the conversation into a commitment. See{' '}
          <Link href="/guides/boat-deposit-and-escrow" style={{ color: gold }}>
            why every private boat deal needs a deposit and escrow
          </Link>
          .
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step six: expect a survey, and expect a renegotiation
        </h2>
        <p>
          Any buyer financing or insuring the vessel will require a survey, and most
          serious cash buyers will order one anyway. Surveys almost always find
          something. That is normal, and it is not the deal collapsing.
        </p>
        <p>
          What matters is that the purchase agreement already defines what happens
          next: whether the buyer may withdraw, request a price adjustment, or ask for
          repairs before closing. When that path is written down in advance, the
          post-survey conversation is a negotiation. When it is not, it is an
          argument.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step seven: get paid safely
        </h2>
        <p>
          Payment is where private sellers get burned. Safe options are a wire you have
          confirmed landed in your own account, a cashier&rsquo;s check you verify by
          calling the issuing bank at a number you look up yourself (or cash it together
          at that bank), or an escrow service that releases the funds at closing.
          Personal checks, payment apps and &ldquo;overpayments&rdquo; with a request to
          send back the difference are how scams work. See{' '}
          <Link href="/guides/boat-buyer-overpayment-scam" style={{ color: gold }}>
            the overpayment and fake check scam
          </Link>
          .
        </p>
        <p>
          If you still owe money on the boat, the payoff goes straight to your lender
          at closing and the rest comes to you. See{' '}
          <Link href="/guides/buy-a-boat-with-a-loan-on-it" style={{ color: gold }}>
            selling a boat with a lien on it
          </Link>
          .
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step eight: sign over the title in the right order
        </h2>
        <p>
          At closing, the balance of funds, the signed bill of sale, the lien release,
          and the title transfer all move together. Never sign over a title before
          funds have cleared, and never accept a personal check as final payment on a
          vessel of any real value. The{' '}
          <Link href="/guides/boat-bill-of-sale" style={{ color: gold }}>
            bill of sale has to include specific elements
          </Link>{' '}
          to hold up at the title office.
        </p>
        <p>
          After closing, file the transfer with your state agency or the Coast Guard,
          cancel your insurance and registration, and keep a signed copy of every
          document. The paperwork is what proves the boat is no longer your liability.
          Many states also want you to report the sale yourself. See{' '}
          <Link href="/guides/after-you-sell-a-boat" style={{ color: gold }}>
            what to do after you sell a boat
          </Link>{' '}
          and{' '}
          <Link href="/guides/how-to-sign-over-a-boat-title" style={{ color: gold }}>
            how to sign over a boat title
          </Link>
          .
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Common questions
        </h2>
        <h3 style={{ fontFamily: 'Georgia, serif', color: cream, fontSize: 20, marginTop: 28 }}>
          Is it legal to sell a boat privately without a broker?
        </h3>
        <p>Yes. Selling your own boat is legal in every state. You don&rsquo;t need a license to sell a boat you own; you need a clean title (or Coast Guard documentation), a bill of sale, and a buyer.</p>
        <h3 style={{ fontFamily: 'Georgia, serif', color: cream, fontSize: 20, marginTop: 28 }}>
          What paperwork do I need to sell my boat privately?
        </h3>
        <p>The title or Coast Guard documentation, a bill of sale (use your state&rsquo;s official form if it has one), a lien release if there was a loan, and the trailer title if a trailer is included. Many states also want you to file a notice of sale.</p>
        <h3 style={{ fontFamily: 'Georgia, serif', color: cream, fontSize: 20, marginTop: 28 }}>
          What is the safest way to get paid for a boat?
        </h3>
        <p>A wire you have confirmed arrived in your account, a cashier&rsquo;s check verified with the issuing bank, or an escrow service that releases funds at closing. Avoid personal checks, payment apps and any overpayment.</p>
        <h3 style={{ fontFamily: 'Georgia, serif', color: cream, fontSize: 20, marginTop: 28 }}>
          Can I sell my boat if I still owe money on it?
        </h3>
        <p>Yes. The loan is paid off from the sale price at closing: the payoff goes directly to your lender, the rest comes to you, and the lender releases its lien so the title can transfer.</p>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_LD) }}
        />

        <div
          style={{
            marginTop: 60,
            padding: 36,
            border: `1px solid ${gold}`,
            borderRadius: 6,
            background: 'rgba(201,150,46,0.07)',
          }}
        >
          <h3 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 24, marginTop: 0 }}>
            The structure of a broker-assisted deal, without the commission
          </h3>
          <p style={{ marginBottom: 26 }}>
            BoatClosers guides a private buyer and seller through every step above:
            deposit-backed offers, organized negotiation, secure escrow, and 56
            professional documents generated and ready to sign. Flat $249, paid only
            after you both sign.
          </p>
          <GuideStartButtons />
        </div>
      </article>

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
