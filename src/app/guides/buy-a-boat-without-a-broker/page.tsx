import type { Metadata } from 'next'
import Link from 'next/link'
import { guideJsonLd } from '@/lib/guide-schema'

const TITLE = 'How to Buy a Boat Without a Broker: A Step-by-Step Closing Guide'
const DESCRIPTION =
  'How do I buy a boat without a broker? Verify the HIN, make a deposit-backed offer, sign a purchase agreement, use escrow, survey it, and file for title. Florida forms, deadline and tax included.'
const URL = 'https://www.boatclosers.com/guides/buy-a-boat-without-a-broker'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BoatClosers: close a private boat sale online' }],
    type: 'article',
    url: URL,
    title: TITLE,
    description: 'The buyer’s path from the HIN check to the title in your name, in the right order.',
  },
}

// Same wording as the "Common questions" section below. Keep the two in step.
const FAQ = [
  { q: "How do I buy a boat without a broker?", a: "Verify the HIN and title, make a written offer with a deposit, sign a purchase agreement, put the deposit in escrow, complete a survey and sea trial, then close and file for title in your name. In Florida you have thirty days to title and register the boat." },
  { q: "Do I need a broker to buy a boat?", a: "No. You can buy a boat directly from its owner in any state. If the boat is listed with a broker, that broker is usually working for the seller, so you still want your own survey and your own copy of everything in writing." },
  { q: "What form do I need to title a boat in Florida?", a: "HSMV 82040 VS, the Application for Certificate of Vessel Title. Take it to a county tax collector's office with the signed title, the bill of sale and your ID within thirty days of the purchase." },
  { q: "How much is sales tax on a private boat sale in Florida?", a: "6% of the price, plus your county's surtax on the first $5,000. The total is capped at $18,000 per boat, and the buyer pays it when titling the boat." },
  { q: "Who pays for the survey and haul-out?", a: "Usually the buyer, because the survey belongs to the buyer. It is negotiable, so write it into the purchase agreement." },
]

const FAQ_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

const navy = '#0f1b2d'
const gold = '#c9962e'
const cream = '#f5f1e8'

export default function Page() {
  return (
    <div style={{ background: navy, minHeight: '100vh', color: cream }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: guideJsonLd({ slug: 'buy-a-boat-without-a-broker', title: TITLE, description: DESCRIPTION, dateModified: '2026-12-16' }) }}
      />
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
            fontSize: 'clamp(32px, 6vw, 44px)',
            lineHeight: 1.15,
            marginBottom: 20,
          }}
        >
          How to Buy a Boat <span style={{ color: gold }}>Without a Broker:</span> A
          Step-by-Step Closing Guide
        </h1>

        <p style={{ fontSize: 20, opacity: 0.85, marginBottom: 44 }}>
          <strong>How do I buy a boat without a broker?</strong> Verify the hull number
          and the title, make a written offer backed by a deposit, sign a purchase
          agreement, put the money in escrow, survey and sea trial the boat, then close
          and file for title in your name. You do not need a license or a broker to do
          any of it. You need to do it in that order.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          What you are really replacing
        </h2>
        <p>
          On the buying side, a broker does four things worth having: they check that the boat is what the paperwork says it is, they put the offer in writing, they keep your deposit out of the seller&rsquo;s hands, and they make sure the title reaches you clean. None of that requires a license when you are buying a boat for yourself. It requires doing the steps in order and not skipping one because the seller seems like a nice guy.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step one: find the boat and verify the HIN
        </h2>
        <p>
          Private boats turn up on Facebook Marketplace, Boat Trader, Craigslist and the owner forums for each make. When one looks right, ask for two things before you drive out: the hull identification number (HIN) and a photo of the title, front and back.
        </p>
        <p>
          The HIN is 12 characters on any boat built since late 1972, and it is on the starboard side of the transom. Run it through a{' '}
          <Link href="/hin-check" style={{ color: gold }}>
            free HIN check
          </Link>{' '}
          and see whether the builder and model year match the ad. Then, at the boat, read the number off the hull yourself and compare it to the title one character at a time.
        </p>
        <p>
          Check the name on the title against the seller&rsquo;s photo ID, and look for a lender listed on it. A loan follows the boat, not the seller, so an unpaid one becomes your problem. Our{' '}
          <Link href="/lien-check" style={{ color: gold }}>
            lien check walkthrough
          </Link>{' '}
          shows where to look, and{' '}
          <Link href="/guides/buy-a-boat-with-a-loan-on-it" style={{ color: gold }}>
            buying a boat with a lien on it
          </Link>{' '}
          covers how the payoff works.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step two: make a deposit-backed offer
        </h2>
        <p>
          &ldquo;Would you take 40?&rdquo; is not an offer. An offer states the price, the deposit, the closing date, what is included, and what the deal depends on. For most boats that means a marine survey, a sea trial, and a clean title. Base the price on what similar boats sold for, not on what other sellers are asking.
        </p>
        <p>
          The deposit is what makes a seller take you seriously and stop showing the boat. Around ten percent is common, and a smaller one often does the job on a private sale. Put an expiration on the offer, 48 hours is typical, so it cannot sit while the seller shops it around. Do not hand the deposit over yet. It moves in step four, after the agreement is signed.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step three: sign the purchase agreement
        </h2>
        <p>
          Once you agree on a number, get it signed before you spend a dollar on a surveyor. Without a signed agreement, the seller can sell the boat to someone else the morning after you pay for the haul-out.
        </p>
        <p>
          The agreement should name both parties and the boat by HIN, and set the price, the deposit, the inspection deadline, who pays for the survey and haul-out, the closing date, and exactly when your deposit comes back. Every owner on the title signs. See{' '}
          <Link href="/guides/boat-purchase-agreement" style={{ color: gold }}>
            what a boat purchase agreement must include
          </Link>.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step four: use escrow, so you never wire to a stranger
        </h2>
        <p>
          The deposit goes to a neutral third party, not to the seller. That can be Escrow.com, an attorney&rsquo;s trust account, a title or documentation company, or a licensed broker&rsquo;s trust account. The money is released only under the terms you both signed: back to you if the boat fails inspection inside your deadline, or toward the price if you accept it.
        </p>
        <p>
          Pay the balance the same way. If you wire money straight to someone you met online and the deal goes wrong, getting it back depends on that person. Choose the escrow company yourself, type its web address in yourself, and confirm any wire instructions by calling a number you looked up, not one from an email. More in{' '}
          <Link href="/guides/boat-escrow-for-private-sales" style={{ color: gold }}>
            how boat escrow works in a private sale
          </Link>.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step five: survey, sea trial, and the renegotiation window
        </h2>
        <p>
          Hire your own surveyor, not one the seller recommends. Haul the boat so the bottom gets inspected, and run the sea trial long enough to see the engines at full load and full temperature. Ten to fourteen days is a typical window for all of it. Get insurance quotes in the same window, because many insurers want to see the survey.
        </p>
        <p>
          The survey will find something. It nearly always does. Sort the list into safety items, expensive items, and ordinary wear, and get real repair quotes on the first two. Then you have three choices: accept the boat, ask for a lower price or repairs, or walk away and take your deposit back.
        </p>
        <p>
          All three depend on the deadline in your agreement. Put your answer in writing before it passes. If you need more time, get the extension signed by both of you. If the price changes, that gets signed too. See{' '}
          <Link href="/guides/boat-survey-came-back-bad" style={{ color: gold }}>
            what to do when a survey comes back bad
          </Link>.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Step six: close, then file for title within thirty days
        </h2>
        <p>
          At closing, the balance, the signed title, the bill of sale and any lien release change hands together. Check once more that the HIN matches on the hull, the title and the bill of sale. Then go put the boat in your name. In Florida, it works like this:
        </p>
        <ul style={{ paddingLeft: 24 }}>
          <li style={{ marginBottom: 12 }}>
            <strong>The deadline is thirty days.</strong> You have thirty days from the purchase to title and register the boat. A late title transfer adds a $10 fee, and running an unregistered boat after thirty days is a second-degree misdemeanor.
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>The form is HSMV 82040 VS.</strong> That is the vessel version of Florida&rsquo;s HSMV 82040 title application. Bring it to a county tax collector&rsquo;s office with the signed title, the bill of sale and your ID. The older general 82040 is no longer used for boats.
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>Keep the bill of sale aboard.</strong> A complete one serves as your temporary registration for those thirty days.
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>Sales tax is 6%, capped at $18,000 per boat.</strong> It is due on private sales too, and you pay it at the tax collector, not to the seller. Your county&rsquo;s surtax applies to the first $5,000 of the price and counts toward the cap. On a $60,000 boat, the state tax is $3,600. At around $300,000 you reach the cap, and a more expensive boat owes no more than that.
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>Trailers and documented boats are separate.</strong> A trailer gets its own title paperwork. A Coast Guard documented boat transfers through the National Vessel Documentation Center instead of getting a Florida title, but you still register it here if you keep it here.
          </li>
        </ul>
        <p>
          The full counter checklist is in our guide to{' '}
          <Link href="/guides/register-a-boat-after-buying-florida" style={{ color: gold }}>
            titling and registering a boat after you buy it in Florida
          </Link>. Buying somewhere else? The steps are the same, but the form, the deadline and the tax change, so check with that state&rsquo;s titling agency before you close.
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Red flags that should stop the deal
        </h2>
        <p>
          One of these is a reason to stop and ask questions. Two is a reason to go look at another boat.
        </p>
        <ul style={{ paddingLeft: 24 }}>
          <li style={{ marginBottom: 12 }}>
            <strong>The seller pressures you to skip escrow.</strong> &ldquo;My last buyer just wired it&rdquo; is not a reason. An honest seller gets paid through escrow just the same.
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>The title does not match the hull number.</strong> One wrong character may be a clerk&rsquo;s typo. It is still the seller&rsquo;s job to{' '}
          <Link href="/guides/boat-hin-does-not-match-title" style={{ color: gold }}>
            get the title corrected
          </Link>{' '}
          before you pay. A number that is completely different, ground down or missing is a reason to walk.
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>The name on the title is not the seller&rsquo;s.</strong> Selling it for a brother-in-law is not good enough. The owner signs, or someone with a valid power of attorney does.
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>No survey, no sea trial, no time.</strong> Another buyer is always coming Saturday. If the boat can&rsquo;t wait for an inspection, let the other buyer have it.
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>The seller picks the escrow company.</strong> Fake escrow sites are a common scam. So are wire instructions that change at the last minute.
          </li>
          <li style={{ marginBottom: 12 }}>
            <strong>A request to write a lower price on the bill of sale.</strong> That is tax fraud, and your signature is on it.
          </li>
        </ul>

        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 28, marginTop: 52 }}>
          Common questions
        </h2>
        <h3 style={{ fontFamily: 'Georgia, serif', color: cream, fontSize: 20, marginTop: 28 }}>
          How do I buy a boat without a broker?
        </h3>
        <p>
          Verify the HIN and title, make a written offer with a deposit, sign a purchase agreement, put the deposit in escrow, complete a survey and sea trial, then close and file for title in your name. In Florida you have thirty days to title and register the boat.
        </p>
        <h3 style={{ fontFamily: 'Georgia, serif', color: cream, fontSize: 20, marginTop: 28 }}>
          Do I need a broker to buy a boat?
        </h3>
        <p>
          No. You can buy a boat directly from its owner in any state. If the boat is listed with a broker, that broker is usually working for the seller, so you still want your own survey and your own copy of everything in writing.
        </p>
        <h3 style={{ fontFamily: 'Georgia, serif', color: cream, fontSize: 20, marginTop: 28 }}>
          What form do I need to title a boat in Florida?
        </h3>
        <p>
          HSMV 82040 VS, the Application for Certificate of Vessel Title. Take it to a county tax collector&rsquo;s office with the signed title, the bill of sale and your ID within thirty days of the purchase.
        </p>
        <h3 style={{ fontFamily: 'Georgia, serif', color: cream, fontSize: 20, marginTop: 28 }}>
          How much is sales tax on a private boat sale in Florida?
        </h3>
        <p>
          6% of the price, plus your county&rsquo;s surtax on the first $5,000. The total is capped at $18,000 per boat, and the buyer pays it when titling the boat.
        </p>
        <h3 style={{ fontFamily: 'Georgia, serif', color: cream, fontSize: 20, marginTop: 28 }}>
          Who pays for the survey and haul-out?
        </h3>
        <p>
          Usually the buyer, because the survey belongs to the buyer. It is negotiable, so write it into the purchase agreement.
        </p>

        <p style={{ marginTop: 44 }}>
          On the other side of the deal? Read{' '}
          <Link href="/guides/sell-a-boat-without-a-broker" style={{ color: gold }}>
            how to sell a boat privately without a broker
          </Link>
          . It is worth sending to your seller too.
        </p>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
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
            All six steps in one place
          </h3>
          <p style={{ marginBottom: 26 }}>
            You can run this yourself with a folder and a calendar. If you would rather
            have software keep track of it, BoatClosers handles the offer, the purchase
            agreement, the escrow steps, the survey deadline and the closing documents,
            including Florida&rsquo;s vessel title application. Flat $249, whatever the
            boat costs, paid only when you are ready to sign. Escrow fees are separate.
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
      </article>

      <footer
        style={{
          borderTop: `2px dashed ${gold}`,
          padding: '28px 32px',
          textAlign: 'center',
          fontSize: 13,
          opacity: 0.6,
        }}
      >
        © {new Date().getFullYear()} BoatClosers · Private Vessel Transactions
      </footer>
    </div>
  )
}
