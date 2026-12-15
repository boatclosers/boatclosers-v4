import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { createClient } from '@supabase/supabase-js'
import { supabaseAdmin, SUPABASE_PROJECT_URL } from '@/lib/supabaseAdmin'
import { sendEmail, emailLayout } from '@/lib/sendEmail'
import { isSpamTrap } from '@/lib/spamTrap'
import { normalizePhone, setPrefs, smsConfigured } from '@/lib/comm'

export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'

// /get-offer-link: a seller types their boat, name and email and gets a public
// "make an offer" link for their listing. No password.
//
// Behind the scenes this is a normal seller deal (so offers land in the normal
// deal room) plus a row in offer_links, the same as the in-app "offer link" button.
//
// Safety rules (same thinking as /api/deals/open):
//  - New email: we make a passwordless guest account, show the link right away
//    and sign them in, so "Open my deal room" works with one tap.
//  - Email that already has an account: a typed email proves nothing about who is
//    typing it. We never sign anyone in and never show the link on the page.
//    The link is emailed to that address, so only its owner gets it.
//  - Max 3 links per email per day.

const MAX_PER_DAY = 3
const BASE = () => process.env.NEXT_PUBLIC_APP_URL || 'https://www.boatclosers.com'
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)

function makeCode() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
  const bytes = crypto.randomBytes(7)
  let s = ''
  for (let i = 0; i < 7; i++) s += chars[bytes[i] % chars.length]
  return s
}

async function findUserByEmail(email: string) {
  for (let page = 1; page <= 5; page++) {
    const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 1000 })
    if (error || !data?.users?.length) return null
    const hit = data.users.find((u: any) => (u.email || '').toLowerCase() === email)
    if (hit) return hit
    if (data.users.length < 1000) return null
  }
  return null
}

// A real session for a brand-new guest, without a password (same method as /api/deals/open).
async function sessionFor(email: string) {
  const { data, error } = await supabaseAdmin.auth.admin.generateLink({ type: 'magiclink', email })
  const hashed = data?.properties?.hashed_token
  if (error || !hashed) return null
  const key = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || ''
  const client = createClient(SUPABASE_PROJECT_URL, key, { auth: { autoRefreshToken: false, persistSession: false } })
  for (const type of ['magiclink', 'email'] as const) {
    const { data: v } = await client.auth.verifyOtp({ token_hash: hashed, type })
    if (v?.session) return v.session
  }
  return null
}

async function emailSeller(to: string, boat: string, url: string, isGuest: boolean) {
  const base = BASE()
  const line = `Ready to make an offer? I only accept written offers, through BoatClosers.com, the closing service I'm using. It's free for buyers, there's nothing to pay to make an offer, and the deposit is held in escrow: ${url}`
  const r = await sendEmail({
    to,
    subject: `Your offer link for the ${boat}`,
    smsText: `BoatClosers: your offer link for the ${boat}: ${url}`,
    context: boat,
    html: emailLayout(`
      <h2 style="color:#08152e; font-size:19px; margin:0 0 8px;">Your offer link is ready</h2>
      <p style="color:#475569; font-size:14px; line-height:1.6; margin:0 0 14px;">
        Put this link in your listing for the <strong>${esc(boat)}</strong>. Buyers who use it make a written offer
        in their own private deal room with you, instead of a lowball in your messages.
      </p>
      <p style="background:#f5f0e8; padding:12px 14px; border-radius:6px; font-size:15px; word-break:break-all; margin:0 0 14px;">
        <a href="${url}" style="color:#08152e; font-weight:700;">${esc(url)}</a>
      </p>
      <p style="color:#475569; font-size:14px; line-height:1.6; margin:0 0 6px;"><strong>Copy this line into your ad:</strong></p>
      <p style="color:#475569; font-size:14px; line-height:1.6; margin:0 0 18px; font-style:italic;">${esc(line)}</p>
      <p style="color:#475569; font-size:14px; line-height:1.6; margin:0 0 14px;">
        We'll email you every time a buyer starts an offer. Making the link is free; the flat $249 is only due if you
        and a buyer agree on a deal and want to sign.
      </p>
      ${isGuest ? `<p style="color:#475569; font-size:14px; line-height:1.6; margin:0 0 14px;">
        To get back into your deal room from another device, <a href="${base}/forgot-password" style="color:#b8863a;">set a password</a> with this email.
      </p>` : ''}
    `),
  })
  if (!r.success) console.error('quick offer link: seller email not sent', r.error)
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  if (isSpamTrap(body.website)) return NextResponse.json({ error: 'Please try again.' }, { status: 400 })

  const name = String(body.name || '').trim().slice(0, 120)
  const email = String(body.email || '').trim().toLowerCase()
  const year = String(body.year || '').trim().slice(0, 4)
  const make = String(body.make || '').trim().slice(0, 60)
  const model = String(body.model || '').trim().slice(0, 80)
  // Optional: the seller ticks "Text me too" and enters their own mobile number.
  const phone = body.smsOk ? normalizePhone(String(body.phone || '')) : ''
  if (body.smsOk && !phone) return NextResponse.json({ error: 'Please enter a valid mobile number, or untick "Text me too".' }, { status: 400 })
  const price = Number(String(body.askingPrice || '').replace(/[^0-9.]/g, '')) || 0

  if (!/^(19|20)\d\d$/.test(year)) return NextResponse.json({ error: 'Please enter the boat’s year, like 2018.' }, { status: 400 })
  if (!make || !model) return NextResponse.json({ error: 'Please enter the boat’s make and model.' }, { status: 400 })
  if (!name) return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'Please enter a valid email.' }, { status: 400 })
  }

  try {
    let user: any = await findUserByEmail(email)
    const isNew = !user
    if (!user) {
      const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
        email,
        email_confirm: true,
        user_metadata: { full_name: name, role: 'seller' },
        app_metadata: { passwordless_guest: true },
      })
      if (error || !created?.user) {
        console.error('quick offer link: createUser failed', error)
        return NextResponse.json({ error: 'Could not make your link. Please try again.' }, { status: 500 })
      }
      user = created.user
    } else {
      const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString()
      const { count } = await supabaseAdmin
        .from('offer_links')
        .select('code', { count: 'exact', head: true })
        .eq('seller_id', user.id)
        .gte('created_at', since)
      if ((count || 0) >= MAX_PER_DAY) {
        return NextResponse.json({ error: 'You’ve made several links today. Check your email, or try again tomorrow.' }, { status: 429 })
      }
    }

    const vessel: any = { year, make, model }
    if (price > 0) vessel.askingPrice = price

    const { data: deal, error: dealErr } = await supabaseAdmin
      .from('deals')
      .insert({
        vessel,
        parties: { seller: { name, email }, buyer: {} },
        negotiate: {},
        dd_data: {},
        docs_data: {},
        step: 1,
        max_step: 1,
        initiator_id: user.id,
        party_a_user_id: user.id,
        initiator_role: 'seller',
        status: 'active',
        paid: false,
      })
      .select('id')
      .single()
    if (dealErr || !deal) {
      console.error('quick offer link: deal insert failed', dealErr)
      return NextResponse.json({ error: 'Could not make your link. Please try again.' }, { status: 500 })
    }

    let code = ''
    for (let tries = 0; tries < 3 && !code; tries++) {
      const c = makeCode()
      const { error } = await supabaseAdmin.from('offer_links').insert({ code: c, source_deal_id: deal.id, seller_id: user.id })
      if (!error) code = c
      else if (error.code !== '23505') {
        console.error('quick offer link: link insert failed', error)
        break
      }
    }
    if (!code) return NextResponse.json({ error: 'Could not make your link. Please try again.' }, { status: 500 })

    const url = `${BASE()}/offer/${code}`
    const boat = `${year} ${make} ${model}`
    // Texts are saved only for a brand-new account: a typed email doesn't prove the
    // typer owns an existing one, so they can't change its settings from here.
    // With texts on, every notice (this link, each new offer) goes by text AND email.
    if (isNew && phone) await setPrefs(email, phone, ['email', 'sms'], 'self')
    await emailSeller(email, boat, url, isNew)

    if (!isNew) return NextResponse.json({ emailed: true })

    const session = await sessionFor(email)
    return NextResponse.json({
      url,
      dealId: deal.id,
      texted: !!phone && smsConfigured(),
      session: session
        ? { token: session.access_token, refreshToken: session.refresh_token, userId: user.id, name, email, role: 'seller', dealId: deal.id }
        : null,
    })
  } catch (e: any) {
    console.error('quick offer link failed', e)
    return NextResponse.json({ error: 'Could not make your link. Please try again.' }, { status: 500 })
  }
}
