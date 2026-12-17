'use client'
import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next'

// Vercel Web Analytics for the two sites this app serves.
// - myboatclosing.com's pages live under /express (see middleware.ts), so report
//   them there. Otherwise both home pages are counted together as "/".
// - A customer's purchase or invite page has a private link code in its address.
//   Cut the code out, so visitor counts never hold a working link.
function beforeSend(event: BeforeSendEvent): BeforeSendEvent {
  try {
    const u = new URL(event.url)
    if (/(^|\.)myboatclosing\.com$/.test(u.hostname) && !u.pathname.startsWith('/express')) {
      u.pathname = `/express${u.pathname === '/' ? '' : u.pathname}`
    }
    u.pathname = u.pathname.replace(/^(\/express\/(?:deal|seller)|\/join|\/invite)\/[^/]+/, '$1/private-link')
    return { ...event, url: u.toString() }
  } catch {
    return event
  }
}

export default function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />
}
