import { NextResponse } from 'next/server'
import { lockedNegotiate } from '@/lib/dealLock'
import { notifyOnDealChange } from '@/lib/dealNotify'
import { createClient } from '@supabase/supabase-js'
import { claimExpressCredit } from '@/lib/expressCredit'

// Always run live: never let Next.js cache this route or its Stripe/database fetches.
export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'

const SUPABASE_URL = 'https://xoihnmkgncuocxiknvgs.supabase.co'
function admin() {
  return createClient(SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY || '', {
    auth: { autoRefreshToken: false, persistSession: false }
  })
}

// Robustly pull session_id from the request URL (new URL() can throw on some
// Vercel runtimes, so fall back to a regex).
function getSessionId(reqUrl: string): string | null {
  try {
    return new URL(reqUrl).searchParams.get('session_id')
  } catch {
    const m = reqUrl.match(/[?&]session_id=([^&]+)/)
    return m ? decodeURIComponent(m[1]) : null
  }
}

export async function GET(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) return NextResponse.json({ paid: false, dbg: 'no-stripe-key' })

  const sessionId = getSessionId(req.url)
  if (!sessionId) return NextResponse.json({ paid: false, dbg: 'no-session-id' })

  // 1. Confirm the payment with Stripe.
  let paid = false, dealId: string | null = null, who = 'initiator'
  try {
    const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
      headers: { 'Authorization': `Bearer ${key}` }
    })
    const data = await res.json()
    if (!res.ok) return NextResponse.json({ paid: false, dbg: 'stripe-not-ok: ' + (data?.error?.message || res.status) })
    paid = data.payment_status === 'paid'
    dealId = data?.metadata?.dealId || null
    who = data?.metadata?.who || 'initiator'
    if (paid && dealId) await claimExpressCredit(data?.metadata?.expressCreditId, dealId)
  } catch (e: any) {
    return NextResponse.json({ paid: false, dbg: 'stripe-fetch-threw: ' + (e?.message || String(e)) })
  }

  let dbg = `paid=${paid} dealId=${dealId ? 'yes' : 'MISSING'} who=${who}`

  // 2. On a confirmed payment, lock the deal so the app releases to BOTH parties.
  if (paid && dealId) {
    try {
      const sb = admin()
      const { data: row, error: readErr } = await sb.from('deals').select('*').eq('id', dealId).maybeSingle()
      if (readErr) return NextResponse.json({ paid, dealId, who, dbg: dbg + ' readErr=' + readErr.message })
      const neg: any = row?.negotiate || {}
      const { next, complete, agreed } = lockedNegotiate(neg, who)
      dbg += ` agreed=${agreed ? 'yes' : 'NONE'} complete=${complete} wasLocked=${!!neg.dealLocked}`
      const newNeg = complete && neg.dealLocked ? { ...neg, paidInitiator: next.paidInitiator, paidOther: next.paidOther, payPlan: next.payPlan } : next

      const { data: saved, error: upErr } = await sb.from('deals').update({ negotiate: newNeg }).eq('id', dealId).select().maybeSingle()
      if (!upErr && saved && complete && !neg.dealLocked) await notifyOnDealChange(row, saved)
      if (upErr) dbg += ' updateErr=' + upErr.message
    } catch (e: any) {
      dbg += ' lock-threw: ' + (e?.message || String(e))
    }
  }

  return NextResponse.json({ paid, dealId, who, dbg })
}
