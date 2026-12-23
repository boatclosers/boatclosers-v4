'use client'
import { useEffect, useRef, useState } from 'react'

// A slim bar with the next step, for people part-way down a long guide. It only
// appears once the offer box (which this sits inside) has scrolled off the top,
// so nobody sees it before they've had their answer, and it goes away at the
// footer so it never covers anything.
export default function GuideStickyBar({ kind, closingHref }: { kind: 'mbc' | 'bc' | 'both'; closingHref: string }) {
  const mark = useRef<HTMLSpanElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const top = mark.current?.getBoundingClientRect().top ?? 1
      const footer = document.querySelector('footer')?.getBoundingClientRect().top ?? Infinity
      setShow(top < 0 && footer > window.innerHeight)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const btn = {
    background: '#c9962e',
    color: '#0f1b2d',
    padding: '12px 16px',
    borderRadius: 4,
    fontWeight: 700,
    fontSize: 15,
    lineHeight: 1.2,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
  } as const

  return (
    <>
      <span ref={mark} aria-hidden="true" style={{ display: 'block', height: 0 }} />
      {show && (
        <div
          className="guide-bar no-print"
          role="region"
          aria-label="Start your deal"
          style={{
            position: 'fixed',
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 50,
            background: '#0f1b2d',
            borderTop: '2px solid #c9962e',
            padding: '10px 16px calc(10px + env(safe-area-inset-bottom))',
          }}
        >
          <style>{'@media print{.guide-bar{display:none !important}}'}</style>
          <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <span style={{ color: '#f5f1e8', fontSize: 14, lineHeight: 1.35 }}>
              {kind === 'bc' ? 'Close it on BoatClosers. Free to start.' : 'Get the paperwork ready. Free to start.'}
            </span>
            <span style={{ display: 'flex', gap: 8, flex: '0 0 auto' }}>
              {kind === 'bc' ? (
                <>
                  <a href="/?start=buyer" style={btn}>I’m buying</a>
                  <a href="/?start=seller" style={btn}>I’m selling</a>
                </>
              ) : (
                <a href={closingHref} style={btn}>Start free</a>
              )}
            </span>
          </div>
        </div>
      )}
    </>
  )
}
