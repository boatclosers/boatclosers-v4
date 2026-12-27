import { STATES } from '@/lib/express/states'
import GuideStickyBar from './GuideStickyBar'

// The offer, shown right after a guide answers the reader's question, so nobody
// has to scroll to the box at the very bottom to find it. Used by the state bill
// of sale guides and every topic guide. The answer always comes first.
//
// kind matches a topic guide's `cta`: 'mbc' (My Boat Closing), 'bc' (BoatClosers)
// or 'both'. `state` is a state name ("Georgia") on the state guides.

const navy = '#0f1b2d'
const gold = '#c9962e'
const cream = '#f5f1e8'

const btn = {
  display: 'inline-block',
  background: navy,
  color: cream,
  padding: '14px 26px',
  borderRadius: 4,
  fontWeight: 700,
  fontSize: 16,
  textDecoration: 'none',
} as const

/** My Boat Closing's start page, with the state already picked. */
export function closingStartHref(state?: string) {
  const code = state && STATES.find((s) => s.name === state)?.code
  const q = new URLSearchParams()
  if (code) q.set('state', code)
  q.set('utm_source', 'boatclosers')
  q.set('utm_medium', 'guide')
  return `https://myboatclosing.com/start?${q}`
}

/** "I'm buying" and "I'm selling", for the box at the end of a guide. Goes straight
 *  to starting a deal instead of back to the homepage. */
export function GuideStartButtons() {
  const gold1 = { ...btn, background: gold, color: navy }
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      <a href="/?start=buyer" style={gold1}>
        I’m buying
      </a>
      <a href="/?start=seller" style={{ ...btn, background: 'transparent', color: gold, boxShadow: `inset 0 0 0 1px ${gold}` }}>
        I’m selling
      </a>
    </div>
  )
}

/** `title` replaces the BoatClosers heading, so it can speak to that guide's reader. */
export default function GuideOffer({ kind, state, title }: { kind: 'mbc' | 'bc' | 'both'; state?: string; title?: string }) {
  const closing = kind !== 'bc'
  return (
    <aside
      aria-label={closing ? 'My Boat Closing' : 'BoatClosers'}
      className="no-print"
      style={{ background: cream, color: navy, borderLeft: `6px solid ${gold}`, borderRadius: 6, padding: '24px 26px', margin: '36px 0 0' }}
    >
      {closing ? (
        <>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 23, fontWeight: 700, lineHeight: 1.25, marginBottom: 8 }}>
            {state ? `Buying the boat? Get your ${state} paperwork ready.` : 'Buying the boat? Get the paperwork ready.'}
          </div>
          <p style={{ margin: '0 0 18px', fontSize: 16, lineHeight: 1.6 }}>
            My Boat Closing gives you the bill of sale for {state || 'your state'}, shows you both where to sign the title,
            and tells you what to bring to the title office. Free to start. $29.99 only when you want the papers.
          </p>
          <a href={closingStartHref(state)} style={btn}>
            Start free
          </a>
          <p style={{ margin: '16px 0 0', fontSize: 15, lineHeight: 1.6 }}>
            Selling, or is there a deposit, survey or loan?{' '}
            <a href="/have-a-buyer" style={{ color: navy, fontWeight: 600 }}>
              See how BoatClosers runs the whole sale for $249
            </a>
          </p>
        </>
      ) : (
        <>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 23, fontWeight: 700, lineHeight: 1.25, marginBottom: 8 }}>
            {title || 'In the middle of a deal like this?'}
          </div>
          <p style={{ margin: '0 0 18px', fontSize: 16, lineHeight: 1.6 }}>
            BoatClosers puts the offer, the escrow deposit terms, the survey dates and the closing papers in one place you
            both can see. Free to start. $249 flat, paid only after you both sign.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a href="/?start=buyer" style={btn}>
              I’m buying
            </a>
            <a href="/?start=seller" style={{ ...btn, background: 'transparent', color: navy, boxShadow: `inset 0 0 0 2px ${navy}` }}>
              I’m selling
            </a>
          </div>
          <p style={{ margin: '16px 0 0', fontSize: 15, lineHeight: 1.6 }}>
            Still looking at boats?{' '}
            <a href="/hin-check" style={{ color: navy, fontWeight: 600 }}>
              Run a free HIN check first
            </a>
          </p>
        </>
      )}
      <GuideStickyBar kind={kind} closingHref={closingStartHref(state)} />
    </aside>
  )
}
