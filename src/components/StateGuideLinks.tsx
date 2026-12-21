import Link from 'next/link'
import { STATE_GUIDES } from '@/lib/state-guides'

// Links every state's bill of sale guide to the others. New states added to
// src/lib/state-guides.ts show up here on their own. Texas has its own page.
const STATES = [...STATE_GUIDES.map((g) => ({ slug: g.slug, state: g.state })), { slug: 'texas-boat-bill-of-sale', state: 'Texas' }].sort((a, b) =>
  a.state.localeCompare(b.state),
)

export default function StateGuideLinks({ current, title = 'Boat bill of sale guides for other states' }: { current?: string; title?: string }) {
  return (
    <nav aria-label={title} className="no-print" style={{ marginTop: 52 }}>
      <h2 style={{ fontFamily: 'Georgia, serif', color: '#c9962e', fontSize: 22, margin: '0 0 12px' }}>{title}</h2>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: '4px 20px', fontSize: 16 }}>
        {STATES.filter((s) => s.slug !== current).map((s) => (
          <li key={s.slug}>
            <Link href={`/guides/${s.slug}`} style={{ color: '#c9962e', display: 'inline-block', padding: '6px 0' }}>
              {s.state}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
