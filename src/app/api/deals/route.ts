import { NEG_OWN_RULES, same } from '@/lib/dealSync'
import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { sendEmail, emailLayout } from '@/lib/sendEmail'
import { notifyOnDealChange } from '@/lib/dealNotify'
import { buildPaTerms, easternToday, closingStepsLeft, partyAddress, amendmentSigned, CLOSING_STEPS } from '@/lib/purchaseAgreement'

// Always run live: never let Next.js cache this route or its Stripe/database fetches.
export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'

const SUPABASE_URL = 'https://xoihnmkgncuocxiknvgs.supabase.co'

function admin() {
  return createClient(SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY || '', {
    auth: { autoRefreshToken: false, persistSession: false }
  })
}

async function getUserId(req: Request): Promise<string | null> {
  const header = req.headers.get('authorization') || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''
  if (!token) return null
  try {
    const { data, error } = await admin().auth.getUser(token)
    if (error || !data?.user) return null
    return data.user.id
  } catch {
    return null
  }
}

// Who may still see a deal, and for how long.
//   • The initiator paid for it, so it stays theirs permanently.
//   • The invited party is out the moment it is CANCELLED — the deal was not
//     theirs and they must not piggy-back on someone else's fee.
//   • After a FINALIZED deal they keep 60 days to download their documents,
//     then it closes to them too.
// An active deal is untouched by any of this.
const GUEST_DAYS_AFTER_FINALIZE = 60
function guestAccess(row: any, userId: string) {
  const isInitiator = row?.initiator_id === userId || row?.party_a_user_id === userId
  if (isInitiator) return { allowed: true, isInitiator: true, reason: '' }
  const n = row?.negotiate || {}
  const canceled = row?.status === 'canceled' || !!n.canceled
  if (canceled) return { allowed: false, isInitiator: false, reason: 'canceled' }
  const finalized = row?.status === 'finalized' || !!n.dealFinalized
  if (finalized) {
    const at = Date.parse(row?.finalized_at || n.finalizedAt || '') || 0
    // No timestamp means we cannot prove the window has passed, so let them in.
    if (!at) return { allowed: true, isInitiator: false, reason: '' }
    const endsAt = at + GUEST_DAYS_AFTER_FINALIZE * 86400000
    if (Date.now() > endsAt) return { allowed: false, isInitiator: false, reason: 'window_closed' }
    return { allowed: true, isInitiator: false, reason: '', endsAt }
  }
  return { allowed: true, isInitiator: false, reason: '' }
}

export async function GET(req: Request) {
  const userId = await getUserId(req)
  if (!userId) {
    // A sign-in token was sent but it is expired or invalid. Say so with a 401,
    // so the app can refresh the session or ask them to sign in again. Answering
    // "no deal" here made a returning invited buyer look like a brand-new user:
    // the app showed a blank new deal and My Deals said "No deals yet".
    const hasToken = (req.headers.get('authorization') || '').startsWith('Bearer ')
    if (hasToken) return NextResponse.json({ deal: null, sessionExpired: true }, { status: 401 })
    return NextResponse.json({ deal: null })
  }
  try {
    // If a specific dealId is requested (invited guest arriving from the join
    // flow), load THAT deal directly and make sure this user is attached to it.
    const url = new URL(req.url)

    if (url.searchParams.get('list')) {
      const { data: rows } = await admin()
        .from('deals')
        .select('id,status,paid,created_at,updated_at,finalized_at,vessel,negotiate,initiator_id,other_party_id,party_a_user_id,party_b_user_id')
        .or(`initiator_id.eq.${userId},other_party_id.eq.${userId},party_a_user_id.eq.${userId},party_b_user_id.eq.${userId}`)
        .order('updated_at', { ascending: false })
        .limit(50)
      // My deals must honour the same rule, or a guest sees a cancelled deal
      // listed and gets an error when they tap it.
      const deals = (rows || []).filter((r: any) => guestAccess(r, userId).allowed).map((r: any) => {
        const v = r.vessel || {}
        const n = r.negotiate || {}
        const offers: any[] = Array.isArray(n.offers) ? n.offers : []
        const settled = offers.find((o: any) => o && (o.status === 'accepted' || o.status === 'agreed'))
        return {
          id: r.id,
          status: n.dealFinalized ? 'finalized' : (n.canceled ? 'canceled' : (r.status || 'active')),
          boat: [v.year, v.make, v.model].filter(Boolean).join(' '),
          vesselName: v.name || '',
          price: settled?.amount ?? v.askingPrice ?? null,
          agreed: !!settled,
          paid: !!(r.paid || n.paid),
          role: (r.initiator_id === userId || r.party_a_user_id === userId) ? 'initiator' : 'other',
          createdAt: r.created_at,
          updatedAt: r.updated_at,
          finalizedAt: r.finalized_at || null,
        }
      })
      return NextResponse.json({ deals })
    }

    const dealId = url.searchParams.get('dealId')
    if (dealId) {
      const { data: row } = await admin()
        .from('deals').select('*').eq('id', dealId).single()
      if (row) {
        const isInitiator = row.initiator_id === userId || row.party_a_user_id === userId
        const isPartyB = (row.other_party_id || row.party_b_user_id) === userId
        // Already a member → return it, subject to the access rule. The initiator
        // always gets theirs; a guest loses a cancelled deal at once and a
        // finalized one after their window.
        if (isInitiator || isPartyB) {
          const acc = guestAccess(row, userId)
          if (!acc.allowed) {
            return NextResponse.json({ deal: null, accessEnded: acc.reason })
          }
          return NextResponse.json({ deal: row, guestUntil: acc.endsAt || null })
        }
        // Not a member, and the party-B slot is open. Only attach this user as
        // party B if they were ACTUALLY INVITED — i.e. there's a pending invite on
        // the deal addressed to their email. Merely opening a ?dealId= link must
        // NOT auto-join them; that was silently filling party_b and making deals
        // show "both parties joined" with no invite ever sent, hiding the invite box.
        const slotOpen = !(row.other_party_id || row.party_b_user_id)
        if (slotOpen && row.invite_status === 'pending' && row.invite_email) {
          // Match the invite to this user by email (from their auth profile).
          let myEmail = ''
          try {
            const { data: prof } = await admin().auth.admin.getUserById(userId)
            myEmail = (prof?.user?.email || '').trim().toLowerCase()
          } catch {}
          const invitedEmail = String(row.invite_email).trim().toLowerCase()
          const isLinkShare = invitedEmail.startsWith('link-share-')
          // Attach if this user's email matches the invite, OR the invite was a
          // shareable link (no specific email — first accepter joins by design).
          if (isLinkShare || (myEmail && myEmail === invitedEmail)) {
            const { data: attached } = await admin()
              .from('deals')
              .update({ other_party_id: userId, invite_status: 'accepted', invite_accepted_at: new Date().toISOString() })
              .eq('id', dealId).select().single()

            // A shareable-link invite sends no email, because at the time it is
            // created nobody knows the address. Two things are lost as a result:
            // the request to arrange a viewing, and — more importantly — any way
            // back into the deal once they sign out and lose the link. Now that
            // they have signed in we know their address, so send it here.
            if (isLinkShare && myEmail) {
              try {
                const v: any = row.vessel || {}
                const boat = [v.year, v.make, v.model].filter(Boolean).join(' ') || 'the vessel'
                const p: any = row.parties || {}
                const inviterRole = row.initiator_role === 'seller' ? 'seller' : 'buyer'
                const inviter = (inviterRole === 'seller' ? p.seller?.name : p.buyer?.name) || `the ${inviterRole}`
                const theirRole = inviterRole === 'seller' ? 'buyer' : 'seller'
                const viewingRequest = !!p.viewingRequested
                const base = (process.env.NEXT_PUBLIC_APP_URL || 'https://boatclosers.com').replace(/\/$/, '')
                const link = `${base}/?dealId=${encodeURIComponent(String(dealId))}`

                await sendEmail({
                  to: myEmail,
                  subject: viewingRequest
                    ? `${boat} \u2014 you're in, and ${inviter} would like to arrange a viewing`
                    : `${boat} \u2014 you've joined this deal on BoatClosers`,
                  html: emailLayout(`
                    <h2 style="margin:0 0 12px;color:#08152e;font-size:19px;">You've joined this deal</h2>
                    <p style="color:#475569;font-size:14px;line-height:1.6;">You have joined the deal for <strong>${boat}</strong> with <strong>${inviter}</strong>, where you are the <strong>${theirRole}</strong>.</p>
                    ${viewingRequest ? `<p style="color:#475569;font-size:14px;line-height:1.6;">You and <strong>${inviter}</strong> still need to agree a time to see the boat. Open the deal and message each other to sort out a day and place \u2014 BoatClosers passes the message along, the two of you arrange the details.</p>` : ''}
                    <p style="color:#475569;font-size:14px;line-height:1.6;"><strong>Keep this email.</strong> It is your way back into the deal if you sign out or change device.</p>
                    <p style="margin:18px 0;"><a href="${link}" style="background:#08152e;color:#fff;text-decoration:none;padding:11px 22px;border-radius:6px;font-size:14px;font-weight:700;display:inline-block;">Open the deal</a></p>
                    <p style="color:#64748b;font-size:12px;line-height:1.6;">Sign in with this email address to reach it at any time.</p>
                  `),
                })
              } catch { /* the join has already succeeded; a failed email must not undo it */ }
            }

            return NextResponse.json({ deal: attached || row })
          }
        }
        // Otherwise: not a member and not a valid invitee. Return read-only context
        // without exposing it as theirs and without attaching them.
        return NextResponse.json({ deal: null, notAMember: true })
      }
      // dealId was requested but no such row — fall through to the member lookup
      // below rather than returning a confusing blank.
    }

    const { data } = await admin()
      .from('deals')
      .select('*')
      .or(`initiator_id.eq.${userId},other_party_id.eq.${userId}`)
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(1)
    const found = data && data.length ? data[0] : null
    if (found) {
      const acc = guestAccess(found, userId)
      if (!acc.allowed) return NextResponse.json({ deal: null, accessEnded: acc.reason })
    }
    return NextResponse.json({ deal: found })
  } catch {
    return NextResponse.json({ deal: null })
  }
}

export async function POST(req: Request) {
  const userId = await getUserId(req)
  if (!userId) return NextResponse.json({ error: 'Could not verify your session.' }, { status: 401 })

  try {
    const body = await req.json()
    const { dealId, vessel, parties, negotiate, dd_data, docs_data, step, max_step, vessel_base, negotiate_base } = body

    // SECURITY: strip payment/lock state from the client's negotiate up front. These
    // are set ONLY by the verified Stripe webhook/redirect. This protects EVERY save
    // path below (merge-update, plain-update, and insert) from a forged unlock.
    const _clientNeg = { ...(negotiate || {}) }
    delete _clientNeg.paid
    delete _clientNeg.dealLocked
    delete _clientNeg.paidInitiator
    delete _clientNeg.paidOther
    const payload: any = {
      vessel: vessel || {},
      parties: parties || {},
      negotiate: _clientNeg,
      dd_data: dd_data || {},
      docs_data: docs_data || {},
      step: typeof step === 'number' ? step : 0,
      max_step: typeof max_step === 'number' ? max_step : 0
    }

    if (dealId) {
      // Load the current row first so we can confirm this user belongs on the
      // deal and merge instead of blindly overwriting the other side.
      const { data: existingRow } = await admin()
        .from('deals').select('*').eq('id', dealId).single()

      if (!existingRow) {
        return NextResponse.json({ error: 'Deal not found.' }, { status: 404 })
      }

      const isInitiator = existingRow.initiator_id === userId || existingRow.party_a_user_id === userId
      const isPartyBmember = (existingRow.other_party_id || existingRow.party_b_user_id) === userId
      const isMember = isInitiator || isPartyBmember
      if (!isMember) {
        return NextResponse.json({ error: 'You are not a party on this deal.' }, { status: 403 })
      }

      // ── FINALIZE FREEZE (immutability) ───────────────────────────────────────
      // Once a deal is finalized & closed, it is a permanent record. NO party may
      // change, add, or delete anything — the server rejects every write. Members
      // can still READ it (the GET path is untouched), so the initiator can sign in
      // and retrieve it as a resource, but it can never be modified again. This is
      // the real lock; the client read-only UI is convenience on top of this.
      const existingNegForLock = existingRow.negotiate || {}
      if (existingNegForLock.dealFinalized) {
        return NextResponse.json({ error: 'This deal is finalized and closed. It is a permanent record and can no longer be changed.', finalized: true }, { status: 423 })
      }

      // Determine which side this user owns. initiator_role tells us party A's
      // side; the other side belongs to party B.
      const initiatorRole = existingRow.initiator_role || 'buyer'
      const otherRole = initiatorRole === 'buyer' ? 'seller' : 'buyer'
      const mySide = isInitiator ? initiatorRole : otherRole
      const theirSide = mySide === 'buyer' ? 'seller' : 'buyer'

      // Once the second party has joined, each side may only write its OWN
      // contact sub-object — the other side is preserved untouched. Before the
      // second party joins, the initiator may still pre-fill both sides.
      const bothPresent = !!(existingRow.other_party_id || existingRow.party_b_user_id)
      const existingParties = existingRow.parties || {}
      const incomingParties = parties || {}
      let mergedParties
      if (bothPresent) {
        mergedParties = {
          ...existingParties,
          [mySide]: { ...(existingParties[mySide] || {}), ...(incomingParties[mySide] || {}) },
          [theirSide]: { ...(existingParties[theirSide] || {}) } // locked: keep as-is
        }
      } else {
        // Pre-join: initiator can fill either side.
        mergedParties = {
          ...existingParties,
          ...incomingParties,
          buyer: { ...(existingParties.buyer || {}), ...(incomingParties.buyer || {}) },
          seller: { ...(existingParties.seller || {}), ...(incomingParties.seller || {}) }
        }
      }
      const mergedPayload = { ...payload, parties: mergedParties }

      // Both people can correct the boat. The browser sends the copy it started
      // from, so only what THIS person changed is saved. Without that, one side's
      // older screen put back details the other had just fixed.
      if (vessel_base && typeof vessel_base === 'object') {
        const outV: any = { ...(existingRow.vessel || {}) }
        for (const k of Object.keys(payload.vessel)) {
          if (JSON.stringify(payload.vessel[k] ?? '') !== JSON.stringify((vessel_base as any)[k] ?? '')) outV[k] = payload.vessel[k]
        }
        mergedPayload.vessel = outV
      }

      // The inspection notes and decision are the buyer's; the prep list is the
      // seller's. Each save used to replace the lot, so the seller's screen wiped
      // the buyer's survey and decision.
      if (bothPresent) {
        const exDd: any = existingRow.dd_data || {}
        const inDd: any = payload.dd_data || {}
        mergedPayload.dd_data = mySide === 'seller'
          ? { ...exDd, sellerPrep: { ...(exDd.sellerPrep || {}), ...(inDd.sellerPrep || {}) } }
          : { ...exDd, ...inDd, sellerPrep: exDd.sellerPrep || {} }
      }

      // docs_data was passed through whole, so a save from one side replaced the
      // other side's signatures and required list outright. Both parties write to
      // this object now — signatures, attested government forms, and the shared
      // required-document set — so it is merged the same way parties and offers are.
      {
        const exDocs: any = existingRow.docs_data || {}
        const inDocs: any = payload.docs_data || {}
        const merged: any = { ...exDocs, ...inDocs }

        // Signatures only ever accumulate. A both-sign document already signed by
        // the other party keeps that fact when this party signs it too.
        const exSigned: any = exDocs.signedDocs || {}
        const inSigned: any = inDocs.signedDocs || {}
        const outSigned: any = { ...exSigned }
        for (const k of Object.keys(inSigned)) {
          const a = exSigned[k]
          const b = inSigned[k]
          // Nobody signs for the other side: a new signature must carry the role
          // of the person saving it (records copied from an earlier step have none).
          if (b?.role && b.role !== mySide && !b.bothSigned && a?.role !== b.role) { if (a) outSigned[k] = a; else delete outSigned[k]; continue }
          if (!a) { outSigned[k] = b; continue }
          // Keep whichever record shows both parties signed.
          if (b?.bothSigned && !a?.bothSigned) { outSigned[k] = b; continue }
          if (a?.bothSigned) { outSigned[k] = a; continue }
          // Neither says both — but if they are from DIFFERENT parties, then between
          // them both have now signed. Whichever browser was out of date, the record
          // that reaches the database is complete.
          if (a?.role && b?.role && a.role !== b.role) {
            const first = Number(a.at || 0) <= Number(b.at || 0) ? a : b
            const second = first === a ? b : a
            outSigned[k] = {
              ...second,
              name: `${first.name} & ${second.name}`,
              bothSigned: true,
              firstRole: first.role,
            }
            continue
          }
          outSigned[k] = b
        }
        merged.signedDocs = outSigned

        // Typed blanks and the handover ticks belong to whoever filled them in.
        const exF: any = exDocs.docFields || {}, inF: any = inDocs.docFields || {}
        merged.docFields = { ...exF }
        for (const k of Object.keys(inF)) merged.docFields[k] = { ...(exF[k] || {}), ...(inF[k] || {}) }
        const theirTick = mySide === 'seller' ? 'buyerGot' : 'sellerSent'
        if (bothPresent && exDocs.handover && inDocs.handover && theirTick in exDocs.handover) {
          merged.handover = { ...inDocs.handover, [theirTick]: exDocs.handover[theirTick] }
        }

        // The required set is the union of what each side's answers produced.
        const exReq: any[] = Array.isArray(exDocs.requiredList) ? exDocs.requiredList : []
        const inReq: any[] = Array.isArray(inDocs.requiredList) ? inDocs.requiredList : []
        const byId = new Map<string, any>()
        for (const r of exReq) if (r?.id) byId.set(r.id, r)
        for (const r of inReq) if (r?.id && !byId.has(r.id)) byId.set(r.id, r)
        if (byId.size) merged.requiredList = Array.from(byId.values())

        mergedPayload.docs_data = merged
      }

      // Protect the negotiation offers the same way we protect parties: a save
      // coming from one side must never wipe offers the other side already made.
      // Offers only ever GROW during a negotiation, so keep whichever side has
      // the most complete list and never let an incoming save shrink it.
      const existingNeg = existingRow.negotiate || {}
      const incomingNeg = negotiate || {}
      const existingOffers = Array.isArray(existingNeg.offers) ? existingNeg.offers : []
      const incomingOffers = Array.isArray(incomingNeg.offers) ? incomingNeg.offers : []
      // Build a union of offers by id so neither side loses one, newest status wins.
      const offerById: any = {}
      for (const o of existingOffers) { if (o && o.id != null) offerById[o.id] = o }
      for (const o of incomingOffers) {
        if (o && o.id != null) {
          // Incoming wins for an existing id (captures status changes like accept/counter),
          // but we never drop an id that only exists on the server side.
          const ex = offerById[o.id] || {}
          const merged: any = { ...ex, ...o }
          // PA signatures are sticky: once a party has signed their own line, a
          // later save from the OTHER party (whose copy may not have that
          // signature yet) must never erase it.
          // Signatures are never erased by a stale save — except by a genuine
          // revision, which must clear them so nobody is bound to terms that have
          // since changed. (Guarded below: a revision requires that neither party
          // had signed, so nothing real is lost here.)
          const clearingForRevision = ex.status === 'agreed' && merged.status === 'countered' && !ex.paBuyerSig && !ex.paSellerSig
          // A party may withdraw their OWN signature while the other has not signed
          // and no money has moved — otherwise the second signer is left choosing
          // between signing terms they disagree with and killing the deal. The
          // marker has to be explicit so an ordinary stale save can never wipe a
          // signature by accident, and it only ever clears that party's own lines.
          const bothAlreadySigned = !!(ex.paBuyerSig && ex.paSellerSig)
          // A signature only counts from the person it belongs to.
          const otherSig = mySide === 'buyer'
            ? ['paSellerSig', 'paSellerDisc', 'paSellerDate', 'paSellerAt', 'paSellerWhen']
            : ['paBuyerSig', 'paBuyerDisc', 'paBuyerDate', 'paBuyerAt', 'paBuyerWhen']
          for (const k of otherSig) { if (ex[k]) merged[k] = ex[k]; else delete merged[k] }
          delete merged.paTerms
          const paidNow = !!(existingRow.paid || existingNeg.paid || existingNeg.dealLocked)
          const withdrawing = (merged.withdrawnBy === 'buyer' || merged.withdrawnBy === 'seller')
            && !bothAlreadySigned && !paidNow
          const mine = merged.withdrawnBy === 'buyer'
            ? ['paBuyerSig','paBuyerDisc','paBuyerDate']
            : ['paSellerSig','paSellerDisc','paSellerDate']
          if (withdrawing) {
            for (const k of mine) merged[k] = null
          }
          // Once someone has signed, the terms they signed stop moving.
          const signedBefore = !!(ex.paBuyerSig || ex.paSellerSig)
          if (signedBefore && !clearingForRevision && !withdrawing) {
            for (const k of ['amount', 'origAmount', 'deposit', 'escrowPct', 'escrowPath', 'contingencies', 'ddDays', 'ddStart', 'closingDate', 'paymentType', 'depositRule', 'depositRuleCustom', 'depositHours', 'note', 'ddExtension', 'ddExtDays', 'ddExtDepositRule']) {
              if (ex[k] === undefined) delete merged[k]; else merged[k] = ex[k]
            }
            if (ex.paTerms) merged.paTerms = ex.paTerms
          }
          if (!clearingForRevision) {
            for (const k of ['paBuyerSig','paBuyerDisc','paBuyerDate','paSellerSig','paSellerDisc','paSellerDate']) {
              if (withdrawing && mine.includes(k)) continue   // deliberately cleared above
              if (!merged[k] && ex[k]) merged[k] = ex[k]
            }
          }
          // Status only advances (pending → agreed → accepted). A stale save from
          // the other party must never knock an offer back from accepted to agreed.
          //
          // ONE deliberate exception: "Revise offer" moves an agreed offer back to
          // countered so the terms can be edited before anyone signs. "countered"
          // was not in this table, so it scored zero, lost to "agreed", and the
          // server quietly restored the agreement — the button appeared to do
          // nothing but post a message. Revising is only allowed while the deal is
          // unpaid and neither party has signed the Purchase Agreement.
          const rank: any = { pending: 1, rejected: 1, countered: 1, expired: 1, agreed: 2, accepted: 3 }
          const dealPaidAlready = !!(existingRow.paid || existingNeg.paid || existingNeg.dealLocked)
          const nobodySigned = !ex.paBuyerSig && !ex.paSellerSig
          const isRevision = ex.status === 'agreed' && merged.status === 'countered' && !dealPaidAlready && nobodySigned
          if (!isRevision && (rank[ex.status] || 0) > (rank[merged.status] || 0)) merged.status = ex.status
          // The other side of a revision: once an agreed offer has been reopened,
          // an older copy from the other party's browser (which still says
          // "agreed" and has no revision mark) must not put the agreement back.
          // Before this, the revise button worked for a moment and then the deal
          // flipped back to "Price agreed — awaiting lock".
          if (ex.status === 'countered' && ex.revisedAt && merged.status === 'agreed'
              && Number(o.revisedAt || 0) < Number(ex.revisedAt)) {
            merged.status = 'countered'
            merged.revisedAt = ex.revisedAt
            for (const k of ['paBuyerSig','paBuyerDisc','paBuyerDate','paSellerSig','paSellerDisc','paSellerDate']) merged[k] = null
          }
          // An expiry that only lives in the browser is not an expiry. The seller is
          // released when an offer lapses, so a stale client must not be able to
          // accept one afterwards.
          const exp = Number(ex.expiresAt || merged.expiresAt || 0)
          if (exp && Date.now() > exp && merged.status !== 'expired'
              && ex.status !== 'accepted' && ex.status !== 'agreed') {
            merged.status = 'expired'
          }

          // SECURITY: "accepted" is what unlocks the paid half of the app. Only a
          // deal the server knows is paid may hold an accepted offer.
          const dealIsPaid = !!(existingRow.paid || existingNeg.paid || existingNeg.dealLocked)
          if (merged.status === 'accepted' && ex.status !== 'accepted' && !dealIsPaid) {
            merged.status = ex.status || 'agreed'
          }
          // First signature: freeze the agreement exactly as it reads now. The
          // second person signs that same text, adding only their own address.
          if (merged.status === 'agreed' && (merged.paBuyerSig || merged.paSellerSig)) {
            if (!merged.paTerms) {
              merged.paTerms = buildPaTerms(merged, mergedPayload.vessel, mergedParties, merged.paBuyerDate || merged.paSellerDate || easternToday())
              const start = String(merged.ddStart || ''), signed = String(merged.paBuyerDate || merged.paSellerDate || '')
              if (signed && signed > start) merged.ddStart = signed
            }
            for (const side of ['buyer', 'seller']) {
              const hasSig = side === 'buyer' ? merged.paBuyerSig : merged.paSellerSig
              if (!hasSig) continue
              const person: any = mergedParties[side] || {}
              merged.paTerms = {
                ...merged.paTerms,
                [`${side}Name`]: merged.paTerms[`${side}Name`] || person.name || hasSig,
                [`${side}Address`]: merged.paTerms[`${side}Address`] || partyAddress(person),
                [`${side}Citizen`]: merged.paTerms[`${side}Citizen`] || person.citizen || '',
              }
            }
          }
          offerById[o.id] = merged
        }
      }
      const mergedOffers = Object.values(offerById).sort((a: any, b: any) => Number(a.id) - Number(b.id))
      // Same protection for the message thread.
      const existingMsgs = Array.isArray(existingNeg.messages) ? existingNeg.messages : []
      const incomingMsgs = Array.isArray(incomingNeg.messages) ? incomingNeg.messages : []
      // Keep every message from both sides. Before, whichever list was longer won,
      // so when the buyer and seller each wrote at about the same time, one of
      // the two messages silently disappeared.
      const msgKey = (m: any) => m ? `${m.from || ''}|${m.time || ''}|${m.text || ''}` : ''
      const seenMsgs = new Set(existingMsgs.map(msgKey))
      const mergedMsgs = [...existingMsgs]
      for (const m of incomingMsgs) {
        const k = msgKey(m)
        if (!m || seenMsgs.has(k)) continue
        seenMsgs.add(k)
        mergedMsgs.push(m)
      }
      // Only what this person changed since their screen last heard from us counts;
      // everything else stays as saved, so an older screen can't undo newer work.
      const changedNeg: any = { ...incomingNeg }
      if (negotiate_base && typeof negotiate_base === 'object') {
        for (const k of Object.keys(changedNeg)) {
          if (!NEG_OWN_RULES.includes(k) && same((negotiate_base as any)[k], changedNeg[k])) delete changedNeg[k]
        }
      }
      // Once the agreement is accepted its terms are the contract. They change only
      // through a price change both people sign.
      if (existingOffers.some((o: any) => o?.status === 'accepted')) {
        for (const k of ['deposit', 'escrowPct', 'escrowPath', 'dueDiligenceDays', 'ddStartDate', 'closingDate', 'paymentType', 'depositRule', 'depositRuleCustom', 'selectedContingencies']) {
          if (existingNeg[k] !== undefined) delete changedNeg[k]
        }
      }
      mergedPayload.negotiate = {
        ...existingNeg,
        ...changedNeg,
        offers: mergedOffers,
        messages: mergedMsgs
      }
      // An older save can still say "price agreed" after the offer was reopened.
      // Follow the offers themselves: no agreed or accepted offer means no agreement.
      if (!mergedOffers.some((o: any) => o && (o.status === 'agreed' || o.status === 'accepted'))) {
        mergedPayload.negotiate.priceAgreed = false
        mergedPayload.negotiate.agreedOfferId = null
      }
      // Deposit proof and the "ended" flag are sticky once set, and the deadline
      // only ever moves later (a seller extension), so one party's stale save
      // can't undo the other's deposit action.
      if (!mergedPayload.negotiate.depositProof && existingNeg.depositProof) mergedPayload.negotiate.depositProof = existingNeg.depositProof
      if (!mergedPayload.negotiate.depositEnded && existingNeg.depositEnded) mergedPayload.negotiate.depositEnded = existingNeg.depositEnded
      // "I sent it" is the buyer's to say and "it arrived" is the seller's (or
      // Escrow.com's, recorded by the server). Neither can answer for the other.
      for (const k of ['depositVerification', 'depositSellerConfirmed']) {
        if (mySide === 'seller') { if (existingNeg.depositVerification?.auto) mergedPayload.negotiate[k] = existingNeg[k]; continue }
        const clearsDispute = k === 'depositVerification' && existingNeg[k]?.status === 'disputed' && incomingNeg[k] === null
        if (clearsDispute) continue
        if (existingNeg[k]) mergedPayload.negotiate[k] = existingNeg[k]; else delete mergedPayload.negotiate[k]
      }
      if (mySide === 'seller') {
        for (const k of ['depositProof', 'depositBuyerConfirmed']) {
          if (existingNeg[k]) mergedPayload.negotiate[k] = existingNeg[k]; else delete mergedPayload.negotiate[k]
        }
      }
      // The boat decision is the buyer's signature. Nobody else can record it, and
      // a stale screen can't take it back.
      for (const k of ['vesselAcceptance', 'vesselRejection']) {
        if (existingNeg[k]) mergedPayload.negotiate[k] = existingNeg[k]
        else if (mySide !== 'buyer' || !mergedPayload.negotiate[k]?.sig) delete mergedPayload.negotiate[k]
      }
      // Closing: each person ticks their own steps and signs their own line.
      {
        const exS: any = existingNeg.closingSteps || {}, inS: any = incomingNeg.closingSteps || {}
        const outS: any = { ...exS }
        for (const st of CLOSING_STEPS) if (st.owner === mySide && st.id in inS) outS[st.id] = inS[st.id]
        mergedPayload.negotiate.closingSteps = outS
        const exC: any = existingNeg.closeSign || {}, mineC = incomingNeg.closeSign?.[mySide]
        const outC: any = { ...exC }
        // Undoing a step takes your signature back too.
        const myStepsDone = !closingStepsLeft({ ...existingNeg, offers: mergedOffers, closingSteps: outS }).some((x: any) => x.owner === mySide)
        const accepted = !!(existingNeg.vesselAcceptance || (existingRow.docs_data as any)?.signedDocs?.acceptance)
        if (mineC?.sig && myStepsDone && accepted) outC[mySide] = exC[mySide] || mineC
        else if (mineC === null || !myStepsDone) delete outC[mySide]
        mergedPayload.negotiate.closeSign = outC
        delete mergedPayload.negotiate.dealFinalized
        if (outC.buyer?.sig && outC.seller?.sig && !closingStepsLeft(mergedPayload.negotiate).length && (existingNeg.dealLocked || existingNeg.paid)) {
          mergedPayload.negotiate.dealFinalized = { at: Date.now(), by: 'both' }
        } else if (existingNeg.vesselRejection && isInitiator && incomingNeg.dealFinalized) {
          // A rejected boat has no sale to confirm: the buyer's signed rejection
          // ended it, and the person who started the deal files it away.
          mergedPayload.negotiate.dealFinalized = { at: Date.now(), by: mySide }
        }
      }
      // Uploads are written by the server's upload route only; a browser save can add
      // nothing and change nothing here (the stored file key and path are server-made).
      mergedPayload.negotiate.uploads = { ...(existingNeg.uploads || {}) }
      // A price change is signed by both people, each on their own line. The buyer
      // writes it; the seller can only sign or decline what the buyer signed.
      {
        const ex: any = existingNeg.addendum || null, inc: any = incomingNeg.addendum || null
        let out: any = ex
        const open = !ex || ex.status === 'declined' || !ex.buyerSig
        if (mySide === 'buyer' && open && inc?.buyerSig && Number(inc.newPrice) > 0 && inc.id !== ex?.id) {
          const base: any = mergedOffers.find((o: any) => o?.status === 'accepted') || {}
          out = { ...inc, origPrice: Number(base.amount) || 0, status: null, sellerSig: null, sellerDate: null, sellerAt: null }
        } else if (mySide === 'seller' && ex?.buyerSig && !ex.status && inc && inc.id === ex.id) {
          if (inc.sellerSig) out = { ...ex, sellerSig: inc.sellerSig, sellerDate: inc.sellerDate, sellerAt: inc.sellerAt, status: 'accepted' }
          else if (inc.status === 'declined') out = { ...ex, status: 'declined' }
        }
        if (out) mergedPayload.negotiate.addendum = out; else delete mergedPayload.negotiate.addendum
      }
      // Once a price addendum is accepted, the bound offer's price IS the amended
      // price — enforce it server-side so a stale save can't revert to the old number.
      if (amendmentSigned(mergedPayload.negotiate.addendum) && Number(mergedPayload.negotiate.addendum?.newPrice) && Array.isArray(mergedPayload.negotiate.offers)) {
        const amt = Number(mergedPayload.negotiate.addendum.newPrice)
        mergedPayload.negotiate.agreedPrice = amt
        mergedPayload.negotiate.offers = mergedPayload.negotiate.offers.map((o: any) =>
          (o && (o.status === 'accepted' || o.status === 'agreed')) ? { ...o, origAmount: (o.origAmount ?? o.amount), amount: amt } : o)
      }
      // ── PAYMENT-STATE LOCKDOWN (security) ────────────────────────────────────
      // A client save can NEVER set these — they are set only by the verified
      // Stripe webhook/redirect. Force each to the server's existing value,
      // discarding whatever the client sent. Without this, a member could POST
      // negotiate.paid=true and unlock the $249 paywall without paying.
      mergedPayload.negotiate.paid = !!existingNeg.paid
      mergedPayload.negotiate.dealLocked = !!existingNeg.dealLocked
      mergedPayload.negotiate.paidInitiator = !!existingNeg.paidInitiator
      mergedPayload.negotiate.paidOther = !!existingNeg.paidOther
      // The 60-day credit is the server's record too: a browser can't grant or renew it.
      for (const k of ['creditFrom', 'creditUntil', 'creditUsed', 'creditUsedAt', 'creditRedeemedFrom']) {
        if (existingNeg[k] === undefined) delete mergedPayload.negotiate[k]; else mergedPayload.negotiate[k] = existingNeg[k]
      }
      if ((Number(existingNeg.depositDeadline)||0) > (Number(mergedPayload.negotiate.depositDeadline)||0)) mergedPayload.negotiate.depositDeadline = existingNeg.depositDeadline

      // Update by id ALONE — authorization already checked. The old .or() filter
      // on the update was failing to match for the joined party, so their saves
      // silently wrote nothing. This is the fix for "joiner's data doesn't save."
      const wasFinal = !!existingNegForLock.dealFinalized
      const nowFinal = !!mergedPayload.negotiate?.dealFinalized
      const wasCanceled = !!existingNeg.canceled
      const nowCanceled = !!mergedPayload.negotiate?.canceled
      if (nowFinal && !wasFinal) {
        mergedPayload.status = 'finalized'
        mergedPayload.finalized_at = new Date().toISOString()
      } else if (nowCanceled && !wasCanceled) {
        // A cancelled deal that was paid for earns a 60-day credit toward the next
        // one. Recorded here so the credit is the server's fact, not the client's.
        mergedPayload.status = 'canceled'
      }
      // The screens promise the same credit when the buyer turns the boat down or the
      // deposit never arrives. It used to exist only for a cancelled deal. Granted
      // once per paid deal, whichever of these comes first.
      const fellThrough = (n: any) => !!(n?.canceled || n?.vesselRejection || n?.depositEnded)
      if (fellThrough(mergedPayload.negotiate) && !existingNeg.creditUntil && (existingRow.paid || existingNeg.paid)) {
        mergedPayload.negotiate = {
          ...mergedPayload.negotiate,
          creditFrom: existingRow.id,
          creditUntil: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
          creditUsed: false,
        }
      }

      const { data, error } = await admin()
        .from('deals').update(mergedPayload).eq('id', dealId)
        .select().single()
      if (error) return NextResponse.json({ error: error.message }, { status: 400 })

      await notifyOnDealChange(existingRow, data)
      return NextResponse.json({ deal: data })
    }

    // No deal id means a new deal. The one thing it may reuse is this person's own
    // untouched draft. It used to overwrite whatever deal they had open, including
    // one the other side had already joined, signed or paid for.
    const { data: mine } = await admin()
      .from('deals').select('*')
      .eq('initiator_id', userId)
      .eq('status', 'active')
      .order('created_at', { ascending: false }).limit(5)
    const draft = (mine || []).find((d: any) => {
      const n = d.negotiate || {}
      return !d.other_party_id && !d.party_b_user_id && !d.invite_email && (!d.invite_status || d.invite_status === 'none')
        && !(Array.isArray(n.offers) && n.offers.length) && (!(d.paid || n.paid) || n.creditRedeemedFrom)
    })
    if (draft) {
      const dn = draft.negotiate || {}
      const { data, error } = await admin()
        .from('deals').update({
          ...payload,
          ...(body.role === 'seller' || body.role === 'buyer' ? { initiator_role: body.role } : {}),
          negotiate: { ...payload.negotiate, ...(dn.paid ? { paid: true, creditRedeemedFrom: dn.creditRedeemedFrom } : {}) },
        }).eq('id', draft.id).select().single()
      if (error) return NextResponse.json({ error: error.message }, { status: 400 })
      return NextResponse.json({ deal: data })
    }

    // ── 60-DAY CREDIT ────────────────────────────────────────────────────────
    // A paid deal that was cancelled entitles this user to ONE replacement within
    // 60 days without paying again. Everything else starts unpaid.
    let bornPaid = false
    let creditRowId: string | null = null
    try {
      // The credit belongs to whoever paid the fee, which is always the initiator.
      // Including other_party_id here handed the invited party — who paid nothing —
      // a free deal off the back of someone else's cancelled one.
      const { data: cancelled } = await admin()
        .from('deals').select('*')
        .eq('initiator_id', userId)
        .in('status', ['canceled', 'finalized', 'active'])
        .order('created_at', { ascending: false }).limit(10)
      for (const row of (cancelled || [])) {
        const n = row.negotiate || {}
        const wasPaid = !!(row.paid || n.paid)
        const until = n.creditUntil ? Date.parse(n.creditUntil) : 0
        if (wasPaid && !n.creditUsed && until && Date.now() < until) {
          bornPaid = true
          creditRowId = row.id
          break
        }
      }
    } catch { /* no credit found — the new deal simply starts unpaid */ }

    // Use the initiator's OWN chosen role (from signup), not a guess based on
    // which name field happens to be filled. Guessing produced inverted roles.
    const role = (body.role === 'seller' || body.role === 'buyer')
      ? body.role
      : ((parties && parties.seller && parties.seller.name && !(parties.buyer && parties.buyer.name)) ? 'seller' : 'buyer')
    const { data, error } = await admin()
      .from('deals')
      .insert({
        ...payload,
        initiator_id: userId,
        initiator_role: role,
        status: 'active',
        // paid comes last so a forged payload can never set it.
        paid: bornPaid,
        negotiate: bornPaid
          ? { ...(payload.negotiate || {}), paid: true, creditRedeemedFrom: creditRowId }
          : (payload.negotiate || {}),
      })
      .select().single()
    if (error) return NextResponse.json({ error: error.message }, { status: 400 })

    // Burn the credit so it can only ever be used once.
    if (bornPaid && creditRowId) {
      try {
        const { data: src } = await admin().from('deals').select('negotiate').eq('id', creditRowId).single()
        await admin().from('deals')
          .update({ negotiate: { ...((src && src.negotiate) || {}), creditUsed: true, creditUsedAt: new Date().toISOString() } })
          .eq('id', creditRowId)
      } catch { /* the new deal is already created; a failure here is not fatal */ }
    }
    return NextResponse.json({ deal: data })
  } catch (e: any) {
    return NextResponse.json({ error: 'SERVER ERROR: ' + (e?.message || 'unknown') }, { status: 500 })
  }
}
