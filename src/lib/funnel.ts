import { track } from '@vercel/analytics'

// Counts the three steps from visitor to account, so we can see where people stop:
//   start_clicked     tapped a Start button or link (on the page where they tapped it)
//   signup_viewed     the Create Account form came up
//   signup_completed  an account was created
// Goes to Vercel Analytics and Google Analytics, both already on the site.
// Only the step and buyer/seller are sent. Never a name, email or deal detail.
export type FunnelStep = 'start_clicked' | 'signup_viewed' | 'signup_completed'

export function trackStep(step: FunnelStep, role?: string | null) {
  const data = { role: role === 'buyer' || role === 'seller' ? role : 'not_picked' }
  try { track(step, data) } catch {}
  try { (window as any).gtag?.('event', step, data) } catch {}
}
