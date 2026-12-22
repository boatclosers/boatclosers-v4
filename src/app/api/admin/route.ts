import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import crypto from 'crypto'

const SUPABASE_URL = 'https://xoihnmkgncuocxiknvgs.supabase.co'

function admin() {
  return createClient(SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY || '', {
    auth: { autoRefreshToken: false, persistSession: false }
  })
}

// Owner-only view of every deal on the platform.
//
// AUTH: the password is checked HERE, on the server, against ADMIN_PASSWORD in
// Vercel. It is never sent to the browser and there is no client-side check to
// bypass — the page renders nothing until this route hands back data. Compared
// with timingSafeEqual so the response time can't be used to guess it.
//
// MOSTLY READ. The listing half cannot modify anything. A small set of named
// control actions (adminAddNote, adminResetRole, adminResetDeposit,
// adminReopenDeal, adminClearJoin, adminResendInvite, adminDeleteDeal) can, but
// each is single-purpose and writes what it did into negotiate.adminLog. There
// is deliberately no free-form field editor — a dashboard that can edit any
// field on a live deal is a dashboard that can break one at 11pm.
//
// A deal with status 'finalized' is reported as 'Closed' and drops out of the
// live counts, so finished business archives itself instead of cluttering the
// working view.

function passwordOk(given: string) {
  const expected = process.env.ADMIN_PASSWORD || ''
  if (!expected || !given) return false
  const a = Buffer.from(String(given))
  const b = Buffer.from(expected)
  if (a.length !== b.length) return false
  try { return crypto.timingSafeEqual(a, b) } catch { return false }
}

const days = (ts: any) => {
  const t = typeof ts === 'number' ? ts : Date.parse(ts || '')
  if (!t || isNaN(t)) return null
  return Math.floor((Date.now() - t) / 86400000)
}

// My Boat Closing: where each purchase stands, and the buyer's title deadline.
function assessExpress(e: any) {
  const p = e?.progress || {}
  const h = p.handoff || {}
  const insp = Object.keys(p.inspection?.items || {}).length
  const photos = Array.isArray(p.photos) ? p.photos.length : 0
  const handoffDone = !!(h.saleDate && h.buyerAddress && h.sellerAddress && h.paymentMethod && h.titledHow && h.lien)
  const titled = !!p.checks?.['n-title']
  const sellerSent = Array.isArray(p.sellerEmailed) ? p.sellerEmailed.length : 0
  let stage = 'Free tools only'
  if (e.status === 'paid') {
    stage = titled ? 'Titled' : sellerSent ? 'Seller sent papers' : handoffDone ? 'Papers ready' : insp ? 'Inspecting' : 'Paid, not started'
  }
  let titleDue: string | null = null
  let titleDaysLeft: number | null = null
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(h.saleDate || '')
  if (m) {
    const due = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + 30)
    titleDue = due.toISOString().slice(0, 10)
    titleDaysLeft = Math.ceil((due.getTime() - Date.now()) / 86400000)
  }
  return {
    id: e.id,
    token: e.access_token,
    buyer: { name: e.buyer_name, email: e.buyer_email },
    seller: e.seller_name,
    items: Object.entries(e.items || {}).map(([k, v]: any) => `${k}: ${v?.description || ''}`),
    price: Math.round((e.price_cents || 0) / 100),
    paid: e.status === 'paid',
    test: !!p.testDeal,
    paidAt: e.paid_at,
    stage,
    inspected: insp,
    photos,
    asked: Array.isArray(p.asked) ? p.asked.length : 0,
    sellerSent,
    saleDate: h.saleDate || null,
    titleDue,
    titleDaysLeft: titled ? null : titleDaysLeft,
    reminders: Array.isArray(p.reminders) ? p.reminders : [],
    creditUsed: !!e.credit_used_deal_id,
    createdDays: days(e.created_at),
    idleDays: days(e.updated_at),
  }
}

// Works out what a deal is actually waiting on. This is the whole point of the
// dashboard: not "here are your deals" but "here is who owes what, and for how
// long" — the question behind almost every support email.
function assess(d: any) {
  const neg = d?.negotiate || {}
  const dd = d?.dd_data || {}
  const offers: any[] = Array.isArray(neg.offers) ? neg.offers : []
  const agreed = offers.find(o => o.status === 'agreed')
  const accepted = offers.find(o => o.status === 'accepted')
  const paid = !!(neg.paid || neg.dealLocked || accepted)
  const depositDue = Number(neg.deposit) > 0
  const instr = !!(neg.depositInstructions && neg.depositInstructions.details)
  const proof = !!(neg.depositProof && neg.depositProof.sig)
  const verif = neg.depositVerification || null
  const verified = verif?.status === 'confirmed'
  const disputed = verif?.status === 'disputed'
  // Both-confirm / escrow model: a party is "confirmed" via their flag OR a signed receipt.
  const buyerConfirmed = !!neg.depositBuyerConfirmed || !!(neg.depositProof && neg.depositProof.sig)
  const sellerConfirmed = !!neg.depositSellerConfirmed || (verif?.status === 'confirmed' && !!verif?.sig)
  const escrowVerified = verif?.status === 'confirmed'
  const joined = !!d.other_party_id

  let state = 'unknown', waitingOn = '—', urgency = 0, note = ''

  if (d.status === 'finalized')  { state = 'Closed';               waitingOn = '—'; urgency = 0; note = 'Deal closed and finalized. Archived.' }
  else if (neg.canceled)         { state = 'Cancelled';            waitingOn = '—'; urgency = 0; note = 'Deal was cancelled.' }
  else if (neg.depositEnded)     { state = 'Ended — no deposit';   waitingOn = '—'; urgency = 1; note = 'Deposit never funded; deal closed.' }
  else if (dd.outcome === 'reject') { state = 'Vessel rejected';   waitingOn = '—'; urgency = 1; note = 'Buyer rejected the vessel.' }
  else if (!joined)              { state = 'Awaiting join';        waitingOn = 'Invited party'; urgency = 2; note = 'Invite sent, other party has not created an account yet.' }
  else if (disputed)             { state = 'Deposit disputed';     waitingOn = 'Both'; urgency = 5; note = 'Seller says the deposit has not arrived. Nothing moves until resolved.' }
  else if (!agreed && !accepted) { state = 'Negotiating';          waitingOn = offers.length ? 'Other party' : 'Buyer'; urgency = 1; note = offers.length ? `${offers.length} offer(s) exchanged, no agreement yet.` : 'No offers made yet.' }
  else if (agreed && !(agreed.paBuyerSig && agreed.paSellerSig)) {
    const who = agreed.paBuyerSig ? 'Seller' : agreed.paSellerSig ? 'Buyer' : 'Both'
    state = 'Awaiting PA signature'; waitingOn = who; urgency = 3; note = 'Price agreed, Purchase Agreement not fully signed.'
  }
  else if (!paid)                { state = 'Awaiting payment';     waitingOn = 'Initiator'; urgency = 4; note = 'Both signed the PA. The $249 has not been paid, so everything is locked.' }
  else if (depositDue && neg.escrowPath === 'escrow_com' && !escrowVerified) { state = 'Awaiting Escrow.com funding'; waitingOn = 'Buyer'; urgency = 3; note = 'Escrow.com deposit not funded/verified yet.' }
  else if (depositDue && !buyerConfirmed) { state = 'Awaiting deposit'; waitingOn = 'Buyer'; urgency = 3; note = 'Buyer has not sent the deposit / signed the receipt yet.' }
  else if (depositDue && !sellerConfirmed) { state = 'Awaiting deposit confirmation'; waitingOn = 'Seller'; urgency = 4; note = 'Buyer confirmed sending; seller has not confirmed receipt.' }
  else if (dd.outcome === 'accept' || (d.max_step || 0) >= 4) { state = 'Documents / closing'; waitingOn = 'Both'; urgency = 1; note = 'Past due diligence.' }
  else                           { state = 'Due diligence';        waitingOn = 'Buyer'; urgency = 1; note = 'Deposit secured, survey and sea trial underway.' }

  const v = d?.vessel || {}
  return {
    id: d.id,
    boat: [v.year, v.make, v.model].filter(Boolean).join(' ') || v.name || '—',
    hin: v.hin || '',
    price: Number(agreed?.amount || accepted?.amount || v.askingPrice || 0),
    deposit: Number(neg.deposit || 0),
    buyer: { name: d?.parties?.buyer?.name || '', email: d?.parties?.buyer?.email || '' },
    seller: { name: d?.parties?.seller?.name || '', email: d?.parties?.seller?.email || '' },
    initiatorRole: d.initiator_role || '',
    inviteEmail: d.invite_email || '',
    inviteStatus: d.invite_status || '',
    joined,
    paid,
    test: !!neg.testDeal,
    state, waitingOn, urgency, note,
    offers: offers.length,
    escrow: neg.escrowPath || '',
    createdDays: days(d.created_at),
    idleDays: days(d.updated_at),
    depositDeadline: neg.depositDeadline || null,
    closedAt: d.finalized_at || null,
    closedDays: d.finalized_at ? days(d.finalized_at) : null,
  }
}

// Problems the deal state alone does not show: the things a customer would
// otherwise have to email about (or never mention at all). Each flag is one
// plain sentence. Any flag puts the deal in "Needs attention".
const HELP_WORDS = /(don[’']?t know how|do not know how|can[’']?t (find|get|sign|open|log|see)|cannot (find|get|sign|open|log|see)|how do i|not working|doesn[’']?t work|won[’']?t let|stuck|confus|error|help me|starts me)/i
function fmtDate(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '')
  if (!m) return iso
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
function problemFlags(d: any, lastSignIn: Record<string, string | null>, waitingOn: string): string[] {
  const out: string[] = []
  const neg = d?.negotiate || {}
  const docs = d?.docs_data || {}
  const closedOrEnded = d.status === 'finalized' || d.status === 'canceled' || neg.canceled || neg.dealFinalized || neg.depositEnded
  if (closedOrEnded) return out

  // 1. Closing date has passed and the deal is still open.
  const cm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(neg.closingDate || '')
  if (cm) {
    const late = Math.floor((Date.now() - new Date(Number(cm[1]), Number(cm[2]) - 1, Number(cm[3]) + 1).getTime()) / 86400000) + 1
    if (late > 0) out.push(`Closing date (${fmtDate(neg.closingDate)}) passed ${late} day${late === 1 ? '' : 's'} ago and the deal is not closed.`)
  }

  // 2. Documents one side signed that the other side has not.
  const signed = docs.signedDocs && typeof docs.signedDocs === 'object' ? docs.signedDocs : {}
  const waiting: Record<string, { n: number; oldest: number }> = {}
  for (const v of Object.values(signed) as any[]) {
    if (!v || v.bothSigned || !v.firstRole) continue
    const other = v.firstRole === 'seller' ? 'buyer' : 'seller'
    const age = typeof v.at === 'number' ? Math.floor((Date.now() - v.at) / 86400000) : 0
    const w = waiting[other] || { n: 0, oldest: 0 }
    w.n += 1; w.oldest = Math.max(w.oldest, age); waiting[other] = w
  }
  for (const [role, w] of Object.entries(waiting)) {
    if (w.oldest < 2) continue
    const signer = role === 'buyer' ? 'Seller' : 'Buyer'
    out.push(`${signer} signed ${w.n} document${w.n === 1 ? '' : 's'} the ${role} has not signed yet (oldest waiting ${w.oldest} days).`)
  }

  // 3. Someone wrote in the deal chat that they are stuck.
  const msgs: any[] = Array.isArray(neg.messages) ? neg.messages : []
  for (let i = msgs.length - 1; i >= 0; i--) {
    const m = msgs[i]; const text = String(m?.text || '')
    if (!text || /^[✍✓]/.test(text)) continue
    if (HELP_WORDS.test(text)) {
      const who = m.from === 'buyer' ? 'Buyer' : m.from === 'seller' ? 'Seller' : 'A party'
      const when = typeof m.at === 'number' ? ` (${Math.floor((Date.now() - m.at) / 86400000)}d ago)` : ''
      out.push(`${who} may be stuck${when}: "${text.length > 140 ? text.slice(0, 140) + '…' : text}"`)
      break
    }
  }

  // 4. The person the deal is waiting on has not signed in for a week.
  const initRole = d.initiator_role === 'seller' ? 'seller' : 'buyer'
  const idFor = (role: string) => role === initRole ? d.initiator_id : d.other_party_id
  for (const role of ['buyer', 'seller']) {
    const due = waitingOn === 'Both' || waitingOn.toLowerCase() === role || (waiting[role]?.oldest ?? 0) >= 2
    if (!due) continue
    const uid = idFor(role)
    if (!uid || !(uid in lastSignIn)) continue
    const seen = lastSignIn[uid]
    const gone = seen ? Math.floor((Date.now() - Date.parse(seen)) / 86400000) : null
    if (gone === null) out.push(`The ${role} has never signed in.`)
    else if (gone >= 7) out.push(`The ${role} has not signed in for ${gone} days.`)
  }

  // 5. The deal's records disagree about who the second party is.
  if (d.other_party_id && d.party_b_user_id && d.other_party_id !== d.party_b_user_id) {
    out.push('Deal records disagree about who the invited party is. Check before anyone signs.')
  }
  return out
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { password } = body
    if (!passwordOk(password)) {
      return NextResponse.json({ error: 'Not authorised.' }, { status: 401 })
    }

    // ── Escrow.com check, behind the same admin password ──────────────────────
    // Read-only: given a transaction ID (or "1" to just test the connection),
    // asks Escrow.com whether it's funded. Cannot move money. Lets the owner
    // confirm a real deposit without relying on the seller's word.
    if (body.action === 'escrowCheck') {
      const base = process.env.ESCROW_API_BASE || 'https://api.escrow-sandbox.com'
      const email = process.env.ESCROW_API_EMAIL || ''
      const key = process.env.ESCROW_API_KEY || ''
      if (!email || !key) {
        return NextResponse.json({ escrow: { ok: false, configured: false, message: 'Escrow.com keys are not set on the server yet (ESCROW_API_EMAIL / ESCROW_API_KEY).' } })
      }
      const txId = String(body.transactionId || '1').trim()
      if (!/^\d+$/.test(txId)) {
        return NextResponse.json({ escrow: { ok: false, message: 'Transaction ID must be numbers only.' } })
      }
      try {
        const auth = 'Basic ' + Buffer.from(`${email}:${key}`).toString('base64')
        const r = await fetch(`${base}/2017-09-01/transaction/${txId}`, {
          method: 'GET', headers: { Authorization: auth, Accept: 'application/json' }, cache: 'no-store',
        })
        const envLabel = base.includes('sandbox') ? 'sandbox' : 'LIVE'
        if (r.status === 401 || r.status === 403) {
          return NextResponse.json({ escrow: { ok: false, connected: true, env: envLabel, message: `Reached Escrow.com (${envLabel}), but it rejected the credentials. Check the API email and key.` } })
        }
        if (r.status === 404) {
          return NextResponse.json({ escrow: { ok: true, connected: true, env: envLabel, funded: false, message: `✓ Connected to Escrow.com (${envLabel}). No transaction #${txId} exists yet — that's expected until you create one.` } })
        }
        if (!r.ok) {
          const t = await r.text().catch(() => '')
          return NextResponse.json({ escrow: { ok: false, connected: true, env: envLabel, message: `Escrow.com (${envLabel}) returned ${r.status}.`, detail: t.slice(0, 200) } })
        }
        const tx = await r.json().catch(() => null)
        const status = String(tx?.status?.transaction || tx?.status?.state || '').toLowerCase()
        const funded = ['secured','in_dispute','dispute','closed','completed','shipped','received','accepted','in_progress'].some(s => status.includes(s))
        return NextResponse.json({ escrow: {
          ok: true, connected: true, env: envLabel, funded, state: status || 'unknown',
          // The raw status + party states, so we can confirm the funded-mapping against
          // a real funded transaction the first time one appears. Safe to show — it's
          // status metadata, not money-moving controls.
          raw: { status: tx?.status ?? null, parties: Array.isArray(tx?.parties) ? tx.parties.map((p: any) => ({ role: p?.role, status: p?.status ?? null })) : null },
          message: funded
            ? `✓ Transaction #${txId} on Escrow.com (${envLabel}) is FUNDED — the deposit is really in escrow.`
            : `Transaction #${txId} exists on Escrow.com (${envLabel}) but is NOT funded yet (state: ${status || 'unknown'}).`,
        } })
      } catch (e: any) {
        return NextResponse.json({ escrow: { ok: false, message: 'Could not reach Escrow.com: ' + (e?.message || 'unknown') } })
      }
    }

    // ── Funnel + Virtual Broker usage (read-only) ────────────────────────────
    if (body.action === 'stats') {
      const sb = admin()
      const { data: deals } = await sb
        .from('deals')
        .select('id, created_at, vessel, negotiate, other_party_id, party_b_user_id, invite_email, finalized_at, status, max_step')
        .order('created_at', { ascending: false })
        .limit(2000)
      const now = Date.now()
      const real = (deals || []).filter((d: any) => !d?.negotiate?.testDeal)
      const STAGES: [string, (d: any) => boolean][] = [
        ['Started a deal', () => true],
        ['Described the boat', (d) => { const v = d.vessel || {}; return !!(v.year && v.make && v.model) }],
        ['Invited the other party', (d) => !!(d.invite_email || d.other_party_id || d.party_b_user_id)],
        ['Other party joined', (d) => !!(d.other_party_id || d.party_b_user_id)],
        ['First offer sent', (d) => ((d.negotiate?.offers || []).filter(Boolean).length > 0)],
        ['Price agreed', (d) => !!(d.negotiate?.agreedPrice || (d.negotiate?.offers || []).some((o: any) => o && (o.status === 'accepted' || o.status === 'agreed')))],
        ['Paid $249', (d) => !!(d.negotiate?.paid || d.negotiate?.dealLocked)],
        ['Closed', (d) => !!(d.finalized_at || d.negotiate?.dealFinalized || d.status === 'finalized')],
      ]
      const windowOf = (days: number | null) => real.filter((d: any) => days == null || now - Date.parse(d.created_at) <= days * 86400000)
      const funnel = (days: number | null) => {
        const list = windowOf(days)
        return STAGES.map(([label, test]) => ({ label, count: list.filter((d: any) => { try { return test(d) } catch { return false } }).length }))
      }

      // Virtual Broker questions, per customer.
      const since30 = new Date(now - 30 * 86400000).toISOString()
      const { data: msgs, error: msgErr } = await sb
        .from('assistant_messages')
        .select('user_id, deal_id, step, role, question, answer, created_at')
        .order('created_at', { ascending: false })
        .limit(3000)
      const emails: Record<string, string> = {}
      try {
        const { data: u } = await sb.auth.admin.listUsers({ page: 1, perPage: 1000 })
        for (const x of u?.users || []) if (x.email) emails[x.id] = x.email
      } catch { /* optional */ }
      const per: Record<string, any> = {}
      const stepCount: Record<string, number> = {}
      let today = 0, week = 0, month = 0
      for (const m of msgs || []) {
        const age = now - Date.parse(m.created_at)
        if (age <= 86400000) today++
        if (age <= 7 * 86400000) week++
        if (m.created_at >= since30) month++
        stepCount[m.step || '?'] = (stepCount[m.step || '?'] || 0) + 1
        const k = m.user_id
        if (!per[k]) per[k] = { userId: k, email: emails[k] || '', today: 0, week: 0, month: 0, total: 0, lastAt: m.created_at, lastQuestion: m.question, deals: new Set<string>(), role: m.role }
        const r = per[k]
        r.total++
        if (age <= 86400000) r.today++
        if (age <= 7 * 86400000) r.week++
        if (m.created_at >= since30) r.month++
        if (m.deal_id) r.deals.add(m.deal_id)
      }
      const users = Object.values(per).map((r: any) => ({ ...r, deals: r.deals.size })).sort((a: any, b: any) => b.month - a.month || b.total - a.total)
      const limit = Number(process.env.ASSISTANT_DAILY_LIMIT || 40)
      return NextResponse.json({
        ok: true,
        funnel: { d7: funnel(7), d30: funnel(30), all: funnel(null) },
        ai: {
          available: !msgErr, keySet: !!process.env.ANTHROPIC_API_KEY, model: process.env.AI_MODEL || 'claude-sonnet-5-5', dailyLimit: limit,
          totals: { today, week, month, all: (msgs || []).length, people: users.length, atLimitToday: users.filter((u: any) => u.today >= limit).length },
          byStep: stepCount,
          users: users.slice(0, 200),
          recent: (msgs || []).slice(0, 40).map((m: any) => ({ email: emails[m.user_id] || '', step: m.step, role: m.role, question: m.question, answer: String(m.answer || '').slice(0, 600), at: m.created_at })),
        },
      })
    }

    // ── My Boat Logs (separate app and database) ──────────────────────────────
    // Calls owner_overview() in the My Boat Logs database with a private key
    // (MBL_ADMIN_KEY). Read-only; only a hash of the key is stored over there.
    if (body.action === 'mblOverview') {
      const key = process.env.MBL_ADMIN_KEY || ''
      const url = process.env.MBL_SUPABASE_URL || 'https://dnjdqndllwjyccrrraap.supabase.co'
      const anon = process.env.MBL_SUPABASE_ANON_KEY || 'sb_publishable_eZgmQzMast5XlMink-hd4A_kBtdF-k6'
      if (!key) return NextResponse.json({ error: 'MBL_ADMIN_KEY is not set on the BoatClosers server yet.' }, { status: 500 })
      try {
        const r = await fetch(`${url}/rest/v1/rpc/owner_overview`, {
          method: 'POST', cache: 'no-store',
          headers: { 'Content-Type': 'application/json', apikey: anon, Authorization: `Bearer ${anon}` },
          body: JSON.stringify({ p_key: key }),
        })
        const j = await r.json().catch(() => null)
        if (!r.ok || !j) return NextResponse.json({ error: `My Boat Logs said: ${j?.message || r.status}` }, { status: 502 })
        return NextResponse.json({ ok: true, ...j })
      } catch (e: any) {
        return NextResponse.json({ error: 'Could not reach My Boat Logs: ' + (e?.message || 'unknown') }, { status: 502 })
      }
    }

    // ── My Boat Listing (separate app; its listings live in the My Boat Logs database) ──
    // Calls listing_overview() with the same private key as My Boat Logs (MBL_ADMIN_KEY).
    // Read-only.
    if (body.action === 'listingOverview') {
      const key = process.env.MBL_ADMIN_KEY || ''
      const url = process.env.MBL_SUPABASE_URL || 'https://dnjdqndllwjyccrrraap.supabase.co'
      const anon = process.env.MBL_SUPABASE_ANON_KEY || 'sb_publishable_eZgmQzMast5XlMink-hd4A_kBtdF-k6'
      if (!key) return NextResponse.json({ error: 'MBL_ADMIN_KEY is not set on the BoatClosers server yet.' }, { status: 500 })
      try {
        const r = await fetch(`${url}/rest/v1/rpc/listing_overview`, {
          method: 'POST', cache: 'no-store',
          headers: { 'Content-Type': 'application/json', apikey: anon, Authorization: `Bearer ${anon}` },
          body: JSON.stringify({ p_key: key }),
        })
        const j = await r.json().catch(() => null)
        if (!r.ok || !j) return NextResponse.json({ error: `My Boat Listing said: ${j?.message || r.status}` }, { status: 502 })
        return NextResponse.json({ ok: true, ...j })
      } catch (e: any) {
        return NextResponse.json({ error: 'Could not reach My Boat Listing: ' + (e?.message || 'unknown') }, { status: 502 })
      }
    }

    // ── Hurricane Plan (free app; its plans live in the My Boat Logs database, hp_ tables) ──
    // Calls hurricane_overview() (hurricane-plan repo, migration 0002) with the same
    // private key as My Boat Logs (MBL_ADMIN_KEY). Read-only.
    if (body.action === 'hurricaneOverview') {
      const key = process.env.MBL_ADMIN_KEY || ''
      const url = process.env.MBL_SUPABASE_URL || 'https://dnjdqndllwjyccrrraap.supabase.co'
      const anon = process.env.MBL_SUPABASE_ANON_KEY || 'sb_publishable_eZgmQzMast5XlMink-hd4A_kBtdF-k6'
      if (!key) return NextResponse.json({ error: 'MBL_ADMIN_KEY is not set on the BoatClosers server yet.' }, { status: 500 })
      try {
        const r = await fetch(`${url}/rest/v1/rpc/hurricane_overview`, {
          method: 'POST', cache: 'no-store',
          headers: { 'Content-Type': 'application/json', apikey: anon, Authorization: `Bearer ${anon}` },
          body: JSON.stringify({ p_key: key }),
        })
        const j = await r.json().catch(() => null)
        if (r.status === 404 || j?.code === 'PGRST202') return NextResponse.json({ error: 'The Hurricane Plan stats aren’t switched on yet (one database step is waiting: hurricane-plan migration 0002).' }, { status: 502 })
        if (!r.ok || !j) return NextResponse.json({ error: `Hurricane Plan said: ${j?.message || r.status}` }, { status: 502 })
        return NextResponse.json({ ok: true, ...j })
      } catch (e: any) {
        return NextResponse.json({ error: 'Could not reach the Hurricane Plan: ' + (e?.message || 'unknown') }, { status: 502 })
      }
    }

    // ── My Boat Listing owner tools: view one listing, make a help link, delete ──
    // Uses listing_admin_get / listing_admin_help / listing_admin_delete in the My Boat Logs
    // database (migration 0010 there), with the same private key (MBL_ADMIN_KEY).
    // A help link is a second key for that one listing: the seller's own edit link keeps working.
    if (body.action === 'listingGet' || body.action === 'listingHelp' || body.action === 'listingDelete') {
      const key = process.env.MBL_ADMIN_KEY || ''
      const url = process.env.MBL_SUPABASE_URL || 'https://dnjdqndllwjyccrrraap.supabase.co'
      const anon = process.env.MBL_SUPABASE_ANON_KEY || 'sb_publishable_eZgmQzMast5XlMink-hd4A_kBtdF-k6'
      const site = process.env.MBL_LISTING_URL || 'https://www.myboatlisting.com'
      if (!key) return NextResponse.json({ error: 'MBL_ADMIN_KEY is not set on the BoatClosers server yet.' }, { status: 500 })
      const id = String(body.listingId || '')
      if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: 'Pick a listing first.' }, { status: 400 })
      const rpc = async (fn: string, args: Record<string, unknown>) => {
        const r = await fetch(`${url}/rest/v1/rpc/${fn}`, {
          method: 'POST', cache: 'no-store',
          headers: { 'Content-Type': 'application/json', apikey: anon, Authorization: `Bearer ${anon}` },
          body: JSON.stringify({ p_key: key, p_id: id, ...args }),
        })
        const j = await r.json().catch(() => null)
        if (r.status === 404) throw new Error('These tools are not set up in the database yet. Run migration 0010 in the My Boat Logs Supabase project.')
        if (!r.ok) throw new Error(j?.message || `My Boat Listing returned ${r.status}`)
        return j
      }
      try {
        if (body.action === 'listingGet') {
          const j = await rpc('listing_admin_get', {})
          if (!j) return NextResponse.json({ error: 'That listing no longer exists.' }, { status: 404 })
          return NextResponse.json({ ok: true, listing: j })
        }
        if (body.action === 'listingHelp') {
          const token = crypto.randomBytes(32).toString('base64url')
          const ok = await rpc('listing_admin_help', { p_token: token })
          if (!ok) return NextResponse.json({ error: 'That listing no longer exists.' }, { status: 404 })
          return NextResponse.json({ ok: true, link: `${site}/build?l=${id}&t=${token}` })
        }
        const ok = await rpc('listing_admin_delete', {})
        if (!ok) return NextResponse.json({ error: 'That listing was already gone.' }, { status: 404 })
        return NextResponse.json({ ok: true, done: 'Listing deleted.' })
      } catch (e: any) {
        return NextResponse.json({ error: e?.message || 'Could not reach My Boat Listing.' }, { status: 502 })
      }
    }

    // ── Recent emails (Resend): did the customer get our email? ──────────────
    // Read-only list of the latest emails sent from BoatClosers / My Boat Closing,
    // with Resend's last status (delivered, bounced, opened…). Uses RESEND_API_KEY.
    if (body.action === 'emailLog') {
      // RESEND_ADMIN_KEY: a separate Full access key just for reading this list, so the
      // sending key (RESEND_API_KEY) never has to change. Falls back to the sending key.
      const key = process.env.RESEND_ADMIN_KEY || process.env.RESEND_API_KEY || ''
      if (!key) return NextResponse.json({ error: 'No Resend key is set.' }, { status: 500 })
      try {
        const r = await fetch('https://api.resend.com/emails?limit=100', { cache: 'no-store', headers: { Authorization: `Bearer ${key}` } })
        const j: any = await r.json().catch(() => ({}))
        if (r.status === 401 || r.status === 403) return NextResponse.json({ error: 'Resend says this key can only send emails, not list them. To turn the list on: in Resend, make a new API key with Full access, then add it in Vercel (BoatClosers project, Settings, Environment Variables) as RESEND_ADMIN_KEY and redeploy.' }, { status: 502 })
        if (!r.ok) return NextResponse.json({ error: `Resend returned ${r.status}: ${j?.message || 'unknown'}` }, { status: 502 })
        const emails = (j.data || []).map((e: any) => ({
          id: e.id, to: Array.isArray(e.to) ? e.to.join(', ') : String(e.to || ''), from: e.from || '', subject: e.subject || '',
          status: e.last_event || '', at: e.created_at || '',
        }))
        return NextResponse.json({ ok: true, emails })
      } catch (e: any) {
        return NextResponse.json({ error: 'Could not reach Resend: ' + (e?.message || 'unknown') }, { status: 502 })
      }
    }

    // ── Payments and refunds (every product, one Stripe account) ──────────────
    // 'payments' lists recent charges with what they were for. 'refund' refunds
    // one charge, in full or in part. The page asks the owner to confirm the
    // amount first; this server re-checks the charge and never refunds more than
    // what's left on it. Every refund is tagged with who/why in Stripe metadata.
    if (body.action === 'payments' || body.action === 'refund') {
      const key = process.env.STRIPE_SECRET_KEY || ''
      if (!key) return NextResponse.json({ error: 'STRIPE_SECRET_KEY is not set.' }, { status: 500 })
      const stripe = async (path: string, form?: Record<string, string>) => {
        const r = await fetch(`https://api.stripe.com/v1/${path}`, {
          method: form ? 'POST' : 'GET',
          cache: 'no-store',
          headers: { Authorization: `Bearer ${key}`, ...(form ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}) },
          body: form ? new URLSearchParams(form).toString() : undefined,
        })
        const j: any = await r.json().catch(() => ({}))
        if (!r.ok) throw new Error(j?.error?.message || `Stripe returned ${r.status}`)
        return j
      }
      const productOf = (meta: any, ch: any) => {
        const m = meta || {}
        if (m.product) return String(m.product)
        if (m.boat_id) return 'My Boat Inspector'
        if (m.expressDealId) return 'My Boat Closing'
        if (m.dealId) return 'BoatClosers'
        if (ch?.invoice) return 'Subscription'
        return ch?.description || 'Other'
      }

      if (body.action === 'payments') {
        try {
          const [charges, sessions] = await Promise.all([
            stripe('charges?limit=100'),
            stripe('checkout/sessions?limit=100&status=complete'),
          ])
          const byPi: Record<string, any> = {}
          for (const s of sessions.data || []) if (s.payment_intent) byPi[String(s.payment_intent)] = s
          const rows = (charges.data || []).filter((c: any) => c.paid).map((c: any) => {
            const s = byPi[String(c.payment_intent || '')] || null
            const meta = { ...(c.metadata || {}), ...(s?.metadata || {}) }
            return {
              id: c.id,
              created: c.created * 1000,
              amount: c.amount,
              refunded: c.amount_refunded,
              email: c.billing_details?.email || s?.customer_details?.email || c.receipt_email || '',
              name: c.billing_details?.name || s?.customer_details?.name || '',
              product: productOf(meta, c),
              meta,
              livemode: c.livemode,
              disputed: !!c.disputed,
            }
          })
          return NextResponse.json({ ok: true, payments: rows })
        } catch (e: any) {
          return NextResponse.json({ error: 'Could not load payments: ' + (e?.message || 'unknown') }, { status: 502 })
        }
      }

      // refund
      const chargeId = String(body.chargeId || '')
      const reason = String(body.reason || '').slice(0, 300)
      if (!/^(ch|py)_[A-Za-z0-9]+$/.test(chargeId)) return NextResponse.json({ error: 'Pick a payment to refund.' }, { status: 400 })
      try {
        const ch = await stripe(`charges/${chargeId}`)
        const left = ch.amount - ch.amount_refunded
        const want = body.amountCents ? Math.round(Number(body.amountCents)) : left
        if (!Number.isFinite(want) || want <= 0) return NextResponse.json({ error: 'Enter an amount above $0.' }, { status: 400 })
        if (want > left) return NextResponse.json({ error: `Only $${(left / 100).toFixed(2)} is left to refund on this payment.` }, { status: 400 })
        const refund = await stripe('refunds', {
          charge: chargeId,
          amount: String(want),
          reason: 'requested_by_customer',
          'metadata[by]': 'owner dashboard',
          'metadata[note]': reason || 'No note',
        })
        // My Boat Inspector: a full refund locks the boat again.
        let note = ''
        let meta: any = ch.metadata || {}
        if (!meta.boat_id && ch.payment_intent) {
          const ss = await stripe(`checkout/sessions?payment_intent=${ch.payment_intent}&limit=1`).catch(() => null)
          meta = { ...meta, ...(ss?.data?.[0]?.metadata || {}) }
        }
        if (meta.boat_id && want === left && process.env.MBI_ADMIN_KEY) {
          const base = process.env.MBI_URL || 'https://myboatinspector.com'
          await fetch(`${base}/api/admin`, {
            method: 'POST', cache: 'no-store',
            headers: { 'Content-Type': 'application/json', 'x-admin-key': process.env.MBI_ADMIN_KEY },
            body: JSON.stringify({ action: 'refunded', boatId: meta.boat_id, amountCents: want, note: reason }),
          }).catch(() => null)
          note = ' The inspection was locked again.'
        }
        return NextResponse.json({ ok: true, done: `Refunded $${(want / 100).toFixed(2)}. Stripe status: ${refund.status}.${note} The money usually reaches their card in 5 to 10 business days.` })
      } catch (e: any) {
        return NextResponse.json({ error: 'Refund failed: ' + (e?.message || 'unknown') }, { status: 502 })
      }
    }

    // ── My Boat Inspector (separate app and database) ─────────────────────────
    // The owner's password is checked above; this server then calls My Boat
    // Inspector's private owner endpoint with a shared key (MBI_ADMIN_KEY, set in
    // both Vercel projects). No My Boat Inspector database keys live here.
    if (body.action === 'mbiList' || body.action === 'mbiTestUnlock' || body.action === 'mbiDelete' || body.action === 'mbiFreeCode') {
      const key = process.env.MBI_ADMIN_KEY || ''
      const base = process.env.MBI_URL || 'https://myboatinspector.com'
      if (!key) return NextResponse.json({ error: 'MBI_ADMIN_KEY is not set on the BoatClosers server.' }, { status: 500 })
      const action = body.action === 'mbiTestUnlock' ? 'testUnlock' : body.action === 'mbiDelete' ? 'delete' : body.action === 'mbiFreeCode' ? 'freeCode' : 'list'
      try {
        const r = await fetch(`${base}/api/admin`, {
          method: 'POST', cache: 'no-store',
          headers: { 'Content-Type': 'application/json', 'x-admin-key': key },
          body: JSON.stringify({ action, boatId: body.boatId || '' }),
        })
        const j = await r.json().catch(() => ({ error: `My Boat Inspector returned ${r.status}.` }))
        return NextResponse.json(j, { status: r.ok ? 200 : r.status })
      } catch (e: any) {
        return NextResponse.json({ error: 'Could not reach My Boat Inspector: ' + (e?.message || 'unknown') }, { status: 502 })
      }
    }

    // ── CONTROL ACTIONS ───────────────────────────────────────────────────────
    // Deliberate, single-purpose actions — never a free-form field editor. Each
    // requires the admin password (already checked above), targets one deal by id,
    // records what was done into negotiate.adminLog, and returns the updated deal.
    // These exist so the owner can fix the exact problems that came up in testing
    // (stuck role, stuck deposit, bad auto-join) without opening Supabase.
    if (body.action && String(body.action).startsWith('admin')) {
      if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
        return NextResponse.json({ error: 'Server is missing SUPABASE_SERVICE_ROLE_KEY.' }, { status: 500 })
      }
      const sb2 = admin()
      const dealId = String(body.dealId || '').trim()

      // My Boat Closing: delete a purchase (for tests and abandoned starts).
      if (body.action === 'adminExpressDelete') {
        const id = String(body.expressId || '')
        if (!id) return NextResponse.json({ error: 'Missing expressId.' }, { status: 400 })
        const { error } = await sb2.from('express_deals').delete().eq('id', id)
        if (error) return NextResponse.json({ error: error.message }, { status: 500 })
        return NextResponse.json({ ok: true, done: 'Express purchase deleted.' })
      }

      // My Boat Closing: unlock a purchase for free as a TEST. Marked in
      // progress.testDeal so it never counts toward revenue.
      if (body.action === 'adminExpressTestUnlock') {
        const id = String(body.expressId || '')
        if (!id) return NextResponse.json({ error: 'Missing expressId.' }, { status: 400 })
        const { data: ex, error: rErr } = await sb2.from('express_deals').select('id, status, progress').eq('id', id).single()
        if (rErr || !ex) return NextResponse.json({ error: 'Express purchase not found.' }, { status: 404 })
        if (ex.status === 'paid') return NextResponse.json({ ok: true, done: 'Already unlocked.' })
        const now = new Date().toISOString()
        const { error } = await sb2.from('express_deals')
          .update({ status: 'paid', paid_at: now, updated_at: now, progress: { ...(ex.progress || {}), testDeal: true } })
          .eq('id', id)
        if (error) return NextResponse.json({ error: error.message }, { status: 500 })
        return NextResponse.json({ ok: true, done: 'Unlocked as a test purchase (not counted as revenue).' })
      }

      // Delete a deal (test/spam cleanup). Hard delete — confirmed on the client.
      if (body.action === 'adminDeleteDeal') {
        if (!dealId) return NextResponse.json({ error: 'Missing dealId.' }, { status: 400 })
        const { error } = await sb2.from('deals').delete().eq('id', dealId)
        if (error) return NextResponse.json({ error: error.message }, { status: 500 })
        return NextResponse.json({ ok: true, deleted: dealId })
      }

      // For every other action we read the deal first, patch, and write back.
      if (!dealId) return NextResponse.json({ error: 'Missing dealId.' }, { status: 400 })
      const { data: row, error: readErr } = await sb2.from('deals').select('*').eq('id', dealId).single()
      if (readErr || !row) return NextResponse.json({ error: 'Deal not found.' }, { status: 404 })
      const neg = row.negotiate || {}
      const log = Array.isArray(neg.adminLog) ? neg.adminLog : []
      const stamp = (what: string) => ([...log, { what, at: Date.now() }])
      let patch: any = {}
      let negPatch: any = {}
      let done = ''

      if (body.action === 'adminAddNote') {
        const text = String(body.note || '').trim()
        if (!text) return NextResponse.json({ error: 'Empty note.' }, { status: 400 })
        const notes = Array.isArray(neg.adminNotes) ? neg.adminNotes : []
        negPatch.adminNotes = [...notes, { text, at: Date.now() }]
        done = 'Note added'
      }
      else if (body.action === 'adminResetRole') {
        // Fix an inverted buyer/seller — set initiator_role explicitly.
        const role = body.role === 'seller' ? 'seller' : 'buyer'
        patch.initiator_role = role
        patch.invite_role = role === 'buyer' ? 'seller' : 'buyer'
        done = `Initiator role set to ${role}`
      }
      else if (body.action === 'adminResetDeposit') {
        // Clear a stuck deposit so both parties can re-confirm cleanly.
        delete neg.depositBuyerConfirmed; delete neg.depositSellerConfirmed
        delete neg.depositProof; delete neg.depositVerification
        negPatch = { ...neg, depositEnded: false, depositTimerWaived: false }
        done = 'Deposit confirmations reset'
      }
      else if (body.action === 'adminReopenDeal') {
        // Undo a finalize / cancel so the deal can move again.
        delete neg.dealFinalized; delete neg.canceled; delete neg.depositEnded; delete neg.closeSign
        negPatch = { ...neg }
        patch.status = 'active'
        patch.finalized_at = null
        done = 'Deal reopened'
      }
      else if (body.action === 'adminMarkClosed') {
        // The owner confirms a deal closed (e.g. finished by phone or offline).
        // Same end state as a finalized deal; undo with Reopen deal.
        const now = new Date().toISOString()
        negPatch = { ...neg, dealFinalized: true, closedByOwner: now }
        patch.status = 'finalized'
        patch.finalized_at = row.finalized_at || now
        done = 'Marked closed by owner'
      }
      else if (body.action === 'adminClearJoin') {
        // Undo a bad auto-join (the party_b bug). Frees the invite slot.
        patch.other_party_id = null
        patch.invite_status = 'pending'
        done = 'Second party detached — invite slot reopened'
      }
      else if (body.action === 'adminTestUnlock') {
        // Open every step without the $249, for the owner's own test deals.
        // Marked testDeal so it never counts as paid revenue.
        negPatch = { ...neg, paid: true, testDeal: true }
        done = 'Unlocked as a test deal (not counted as revenue)'
      }
      else if (body.action === 'adminResendInvite') {
        // Re-arm the invite so the notice can be re-sent from the app.
        patch.invite_status = 'pending'
        patch.invite_sent_at = new Date().toISOString()
        done = 'Invite re-armed (pending)'
      }
      else {
        return NextResponse.json({ error: 'Unknown action.' }, { status: 400 })
      }

      // Always append to the admin log so there's a record of every change.
      const finalNeg = Object.keys(negPatch).length ? negPatch : neg
      finalNeg.adminLog = stamp(done)
      patch.negotiate = finalNeg

      const { error: upErr } = await sb2.from('deals').update(patch).eq('id', dealId)
      if (upErr) return NextResponse.json({ error: upErr.message }, { status: 500 })
      return NextResponse.json({ ok: true, done, dealId })
    }

    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ error: 'Server is missing SUPABASE_SERVICE_ROLE_KEY.' }, { status: 500 })
    }

    const sb = admin()
    // Note: invite_token is deliberately NOT selected — it would let anyone with
    // this page hijack a pending invite.
    const { data, error } = await sb
      .from('deals')
      .select('id, created_at, updated_at, finalized_at, status, vessel, parties, negotiate, dd_data, docs_data, initiator_id, other_party_id, party_b_user_id, initiator_role, invite_role, invite_email, invite_status, max_step')
      .order('updated_at', { ascending: false })
      .limit(500)

    if (error) {
      return NextResponse.json({ error: 'Could not read deals: ' + error.message }, { status: 500 })
    }

    // Last sign-in for everyone on a live deal, so a party who has gone missing
    // shows up before the closing date slips.
    const liveRows = (data || []).filter((d: any) => d.status !== 'finalized' && d.status !== 'canceled')
    const ids = Array.from(new Set(liveRows.flatMap((d: any) => [d.initiator_id, d.other_party_id]).filter(Boolean))) as string[]
    const lastSignIn: Record<string, string | null> = {}
    await Promise.all(ids.map(async (id) => {
      try {
        const { data: u } = await sb.auth.admin.getUserById(id)
        if (u?.user) lastSignIn[id] = u.user.last_sign_in_at || null
      } catch {}
    }))

    const rows = (data || []).map((d: any) => {
      const r: any = assess(d)
      r.ref = d?.docs_data?.dealRef || ''
      r.flags = problemFlags(d, lastSignIn, r.waitingOn)
      if (r.flags.length && !r.test) r.urgency = Math.max(r.urgency, 4)
      return r
    })

    // My Boat Closing purchases ($29.99, buyer only).
    const { data: ex } = await sb
      .from('express_deals')
      .select('id, access_token, buyer_name, buyer_email, seller_name, items, price_cents, status, paid_at, progress, created_at, updated_at, credit_used_deal_id')
      .order('updated_at', { ascending: false })
      .limit(500)
    const express = (ex || []).map(assessExpress)
    const DONE = ['Closed', 'Cancelled', 'Ended — no deposit', 'Vessel rejected']
    const live = rows.filter(r => !DONE.includes(r.state))
    const closed = rows.filter(r => r.state === 'Closed')

    return NextResponse.json({
      ok: true,
      generatedAt: new Date().toISOString(),
      totals: {
        all: rows.length,
        live: live.length,
        paid: rows.filter(r => r.paid && !r.test).length,
        revenue: rows.filter(r => r.paid && !r.test).length * 249,
        needsAttention: rows.filter(r => r.urgency >= 4).length,
        stale: live.filter(r => (r.idleDays ?? 0) >= 7).length,
        closed: closed.length,
        closedRevenue: closed.filter(r => r.paid && !r.test).length * 249,
        expressAll: express.length,
        expressPaid: express.filter(e => e.paid && !e.test).length,
        expressRevenue: Math.round(express.filter(e => e.paid && !e.test).length * 29.99 * 100) / 100,
      },
      deals: rows,
      express,
    })
  } catch (e: any) {
    return NextResponse.json({ error: 'SERVER ERROR: ' + (e?.message || 'unknown') }, { status: 500 })
  }
}
