'use client'
import { useEffect } from 'react'
import { trackClosing, trackStep } from '@/lib/funnel'

// Guides and landing pages start a deal with a link to /?start=buyer or
// /?start=seller. One listener counts taps on all of them (see lib/funnel.ts).
export default function StartLinkTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href*="start="]')
      const role = a?.getAttribute('href')?.match(/^(?:https:\/\/(?:www\.)?boatclosers\.com)?\/\?start=(buyer|seller)\b/)?.[1]
      if (role) return trackStep('start_clicked', role)
      // Links to My Boat Closing, from anywhere except My Boat Closing itself.
      const closing = (e.target as Element | null)?.closest?.('a[href^="https://myboatclosing.com"], a[href^="https://www.myboatclosing.com"], a[href^="/express"]')
      const onClosing = /myboatclosing\.com$/.test(location.hostname) || location.pathname.startsWith('/express')
      if (closing && !onClosing) trackClosing('mbc_link_clicked')
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return null
}
