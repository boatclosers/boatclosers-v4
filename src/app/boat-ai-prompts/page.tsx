import type { Metadata } from 'next'
import Link from 'next/link'
import MarketingShell, {
  buttonStyle,
  cardStyle,
  ctaBoxStyle,
  ghostButtonStyle,
  gold,
  h2Style,
  linkStyle,
  pStyle,
} from '@/components/marketing/MarketingShell'
import { InlineCta, StickyCta, TrustStrip, startHref } from '@/components/marketing/DealPitch'
import { PROMPT_GROUPS } from '@/lib/boat-prompts'
import CopyPrompt from './CopyPrompt'

// Free copy-and-paste AI prompts for private boat buyers and sellers.
// The prompts themselves live in src/lib/boat-prompts.ts.

const URL = 'https://www.boatclosers.com/boat-ai-prompts'
const TITLE = '10 Free AI Prompts for Buying or Selling a Boat'
const DESC =
  'Copy and paste these free prompts into ChatGPT, Claude or any AI to check a used boat, write an offer, answer a lowball, spot a scam and close a private boat sale.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BoatClosers: close a private boat sale online' }],
    type: 'website', url: URL, title: `${TITLE} | BoatClosers`, description: DESC,
  },
}

const ALL = PROMPT_GROUPS.flatMap((g) => g.prompts)

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: TITLE,
  description: DESC,
  url: URL,
  numberOfItems: ALL.length,
  itemListElement: ALL.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: `${URL}#${p.id}` })),
}

/** The prompt text with the [fill-in] parts in gold. */
function PromptText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\$?\[[^\]]+\])/).map((part, i) =>
        i % 2 ? (
          <span key={i} style={{ color: '#e6b85c', fontWeight: 600 }}>
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  )
}

const AFTER: Record<string, React.ReactNode> = {
  buyers: <InlineCta role="buyer" text="Ready to put your offer in writing?" />,
  sellers: <InlineCta role="seller" text="Got a serious buyer? Get it in writing." />,
}

export default function Page() {
  return (
    <MarketingShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(32px, 6vw, 46px)', lineHeight: 1.15, margin: '0 0 16px' }}>
        10 free AI prompts for buying or selling a boat
      </h1>
      <p style={{ fontSize: 20, opacity: 0.85, lineHeight: 1.7, marginBottom: 28 }}>
        Copy one, paste it into ChatGPT, Claude or any AI, and fill in the gold parts. When you’re ready to do the deal
        for real, BoatClosers walks both sides through it.
      </p>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        <Link href={startHref('buyer')} style={buttonStyle}>
          I’m buying
        </Link>
        <Link href={startHref('seller')} style={ghostButtonStyle}>
          I’m selling
        </Link>
      </div>
      <TrustStrip />

      <nav aria-label="Prompts on this page" style={{ marginTop: 44 }}>
        <ol style={{ margin: 0, paddingLeft: 24, fontSize: 17, lineHeight: 2.1 }}>
          {ALL.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`} style={linkStyle}>
                {p.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <p style={{ ...pStyle, marginTop: 32 }}>
        <strong>Before you paste:</strong> leave out phone numbers, home addresses, Social Security numbers and account
        numbers. AI can be wrong, so confirm title, tax and legal answers with your state, and have a marine surveyor look
        at the boat.
      </p>

      {PROMPT_GROUPS.map((g) => (
        <section key={g.id} aria-labelledby={g.id}>
          <h2 id={g.id} style={h2Style}>
            {g.heading}
          </h2>
          {g.prompts.map((p) => (
            <article key={p.id} id={p.id} style={{ ...cardStyle, scrollMarginTop: 20 }}>
              <h3 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 23, lineHeight: 1.3, margin: '0 0 6px' }}>
                {ALL.indexOf(p) + 1}. {p.title}
              </h3>
              <p style={{ fontSize: 16, lineHeight: 1.6, margin: '0 0 16px', opacity: 0.9 }}>{p.when}</p>
              <blockquote
                style={{ margin: '0 0 18px', padding: '18px 20px', borderRadius: 6, background: 'rgba(0,0,0,0.28)', fontSize: 16, lineHeight: 1.7 }}
              >
                <PromptText text={p.prompt} />
              </blockquote>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 18px' }}>
                <CopyPrompt id={p.id} title={p.title} text={p.prompt} />
              </div>
              <p style={{ fontSize: 15, margin: '16px 0 0' }}>
                <Link href={p.more.href} style={linkStyle}>
                  {p.more.label}
                </Link>
              </p>
            </article>
          ))}
          {AFTER[g.id]}
        </section>
      ))}

      <div style={ctaBoxStyle}>
        <h2 style={{ fontFamily: 'Georgia, serif', color: gold, fontSize: 26, margin: '0 0 12px' }}>
          AI can tell you the steps. BoatClosers runs them.
        </h2>
        <p style={{ ...pStyle, marginBottom: 26 }}>
          Buyer and seller share one deal room for the written offer, the escrow deposit terms, the survey dates and the
          closing papers. Free to start. $249 flat, paid only after you both sign.
        </p>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <Link href={startHref('buyer')} style={buttonStyle}>
            I’m buying
          </Link>
          <Link href={startHref('seller')} style={ghostButtonStyle}>
            I’m selling
          </Link>
        </div>
      </div>
      <StickyCta role="both" />
    </MarketingShell>
  )
}
