import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { callerId, partyOf } from '@/lib/dealAuth'
import { connectorUrl, hashToken, newToken } from '@/lib/aiLink'

export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'

// The signed-in person's private "connect your own AI" link.
//   GET    -> { on, lastUsed, limits }
//   POST   -> { url }  (shown once; any older link stops working)
//             optional body: { dealId, priceLimit, expiresInDays } (Deal Agent limits)
//   DELETE -> turns AI access off ("Take over")

const turnOff = (uid: string) =>
  supabaseAdmin.from('ai_links').update({ revoked_at: new Date().toISOString() }).eq('user_id', uid).is('revoked_at', null)

export async function GET(req: Request) {
  const uid = await callerId(req)
  if (!uid) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 })
  const { data, error } = await supabaseAdmin.from('ai_links').select('created_at, last_used_at, deal_id, price_limit, expires_at').eq('user_id', uid).is('revoked_at', null).maybeSingle()
  if (error) return NextResponse.json({ on: false, lastUsed: null, unavailable: true })
  const expired = !!(data?.expires_at && Date.parse(data.expires_at) <= Date.now())
  return NextResponse.json({
    on: !!data && !expired,
    lastUsed: data?.last_used_at || null,
    limits: data && !expired ? { dealId: data.deal_id || null, priceLimit: data.price_limit == null ? null : Number(data.price_limit), expiresAt: data.expires_at || null } : null,
  })
}

export async function POST(req: Request) {
  const uid = await callerId(req)
  if (!uid) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 })
  const body = (await req.json().catch(() => ({}))) as { dealId?: unknown; priceLimit?: unknown; expiresInDays?: unknown }

  // Optional limits. A deal can only be chosen by someone who is on it.
  let dealId: string | null = null
  if (typeof body.dealId === 'string' && body.dealId.trim()) {
    dealId = body.dealId.trim().slice(0, 100)
    if (!(await partyOf(req, dealId))) return NextResponse.json({ error: "That deal isn't on your account." }, { status: 403 })
  }
  let priceLimit: number | null = null
  if (body.priceLimit !== undefined && body.priceLimit !== null && body.priceLimit !== '') {
    const n = Number(String(body.priceLimit).replace(/[^0-9.]/g, ''))
    if (!Number.isFinite(n) || n <= 0 || n > 100_000_000) return NextResponse.json({ error: 'Enter a price limit in dollars, or leave it blank.' }, { status: 400 })
    priceLimit = Math.round(n)
  }
  let expiresAt: string | null = null
  const days = Number(body.expiresInDays)
  if (body.expiresInDays !== undefined && body.expiresInDays !== null && body.expiresInDays !== '') {
    if (!Number.isFinite(days) || days < 1 || days > 365) return NextResponse.json({ error: 'Choose when the link should end.' }, { status: 400 })
    expiresAt = new Date(Date.now() + Math.round(days) * 86_400_000).toISOString()
  }

  await turnOff(uid)
  const token = newToken()
  const { error } = await supabaseAdmin.from('ai_links').insert({ user_id: uid, token_hash: hashToken(token), deal_id: dealId, price_limit: priceLimit, expires_at: expiresAt })
  if (error) return NextResponse.json({ error: "We couldn't make a link just now. Try again later." }, { status: 500 })
  return NextResponse.json({ url: connectorUrl(token) })
}

export async function DELETE(req: Request) {
  const uid = await callerId(req)
  if (!uid) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 })
  const { error } = await turnOff(uid)
  if (error) return NextResponse.json({ error: "That didn't work. Try again." }, { status: 500 })
  return NextResponse.json({ ok: true })
}
