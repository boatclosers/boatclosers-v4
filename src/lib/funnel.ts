import { track } from '@vercel/analytics'

// Counts the three steps from visitor to account, so we can see where people stop:
//   start_clicked     tapped a Start button or link (on the page where they tapped it)
//   signup_viewed     the Create Account form came up
//   signup_completed  an account was created
// And the same for My Boat Closing:
//   mbc_link_clicked  tapped a link to My Boat Closing (from a guide, for example)
//   mbc_start_viewed  the "What are you buying?" page came up
//   mbc_started       finished that page, so a purchase was saved
//   mbc_paid          paid the $29.99
// And the free HIN check:
//   hin_checked       ran a check (never which HIN)
// Goes to Vercel Analytics and Google Analytics, both already on the site.
// Only the step and buyer/seller are sent. Never a name, email or deal detail.
export type FunnelStep = 'start_clicked' | 'signup_viewed' | 'signup_completed'
export type ClosingStep = 'mbc_link_clicked' | 'mbc_start_viewed' | 'mbc_started' | 'mbc_paid' | 'hin_checked'

export function trackStep(step: FunnelStep, role?: string | null) {
  const data = { role: role === 'buyer' || role === 'seller' ? role : 'not_picked' }
  try { track(step, data) } catch {}
  try { (window as any).gtag?.('event', step, data) } catch {}
}

export function trackClosing(step: ClosingStep) {
  try { track(step) } catch {}
  // The $29.99 sale already reaches Google Analytics as a "purchase" (lib/track.ts).
  if (step !== 'mbc_paid') try { (window as any).gtag?.('event', step) } catch {}
}
