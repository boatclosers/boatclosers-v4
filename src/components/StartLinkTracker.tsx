'use client'
import { useEffect } from 'react'
import { trackStep } from '@/lib/funnel'

// Guides and landing pages start a deal with a link to /?start=buyer or
// /?start=seller. One listener counts taps on all of them (see lib/funnel.ts).
export default function StartLinkTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href*="start="]')
      const role = a?.getAttribute('href')?.match(/^(?:https:\/\/(?:www\.)?boatclosers\.com)?\/\?start=(buyer|seller)\b/)?.[1]
      if (role) trackStep('start_clicked', role)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return null
}
