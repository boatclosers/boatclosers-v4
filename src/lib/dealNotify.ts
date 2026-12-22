// Every email a deal sends. Lives here, not in one route, because a deal also
// changes on the server: a card payment locks it and Escrow.com confirms the
// deposit. Those paths used to change the deal without telling anyone.
import { sendEmail, emailLayout } from '@/lib/sendEmail'
import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { buildPaPdfBase64 } from '@/lib/paPdf'
import { amendmentSigned } from '@/lib/purchaseAgreement'

const agreedOffer = (d: any) => {
  const list = d?.negotiate?.offers || []
  return list.find((o: any) => o?.status === 'accepted') || list.find((o: any) => o?.status === 'agreed') || null
}

function escHtml(v: any) {
  return String(v ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

function fmtMoney(n: number) {
  if (typeof n !== 'number') return ''
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
}



export async function notifyOnDealChange(previous: any, updated: any) {
  try {
    // Only notify about offer/counter/reject changes once BOTH parties have
    // joined (party_b has an account). Before that there's no real account to
    // sign in as, so a "Review the Offer" link would dead-end. The invite email
    // (sent from the invite route) is what brings the second party in first.
    if (!(updated?.other_party_id || updated?.party_b_user_id)) {
      // Not joined yet: a normal deal link would dead-end, but the invite link
      // works. An offer is the best reason to open it, so say the number.
      const had = previous?.negotiate?.offers || []
      const now = updated?.negotiate?.offers || []
      const to = String(updated?.invite_email || '')
      if (now.length > had.length && updated?.invite_token && /@/.test(to) && !/^link-share-/.test(to)) {
        const o = now[now.length - 1]
        const v = updated?.vessel || {}
        const boat = [v.year, v.make, v.model].filter(Boolean).join(' ') || v.name || 'the boat'
        const from = o?.from === 'seller' ? 'seller' : 'buyer'
        const who = escHtml(updated?.parties?.[from]?.name || `The ${from}`)
        const url = `${process.env.NEXT_PUBLIC_APP_URL || ''}/invite/${updated.invite_token}`
        await sendEmail({
          to,
          subject: `${boat} — you have an offer of ${fmtMoney(o?.amount)}`,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">You have an offer of ${fmtMoney(o?.amount)}</h2>
            <p style="color:#475569; font-size:14px; line-height:1.6;">${who} sent it for <strong>${escHtml(boat)}</strong>. Open it to see the full terms, then accept, counter or decline. It's free for you, and you don't need a password.</p>
            <p style="text-align:center; margin: 24px 0;">
              <a href="${url}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">See the Offer</a>
            </p>
          `)
        })
      }
      return
    }

    let buyerEmail = updated?.parties?.buyer?.email
    let sellerEmail = updated?.parties?.seller?.email
    // The invited party's address is known from the invite (invite_email) even if
    // they haven't re-typed it into the Parties form. Fall back to it so the
    // "email both parties" events are never one-sided — the .filter(Boolean)
    // below would otherwise silently drop whichever side the blob is missing.
    const inviteRole = updated?.invite_role
    const inviteEmail = updated?.invite_email
    if (inviteRole === 'buyer' && !buyerEmail) buyerEmail = inviteEmail
    if (inviteRole === 'seller' && !sellerEmail) sellerEmail = inviteEmail
    const esc = (s: any) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
    const vesselName = esc([updated?.vessel?.year, updated?.vessel?.make, updated?.vessel?.model].filter(Boolean).join(' ') || updated?.vessel?.name || updated?.vessel?.makeModel || 'the boat')
    // Subject-line label. Leading with the BOAT keeps every email distinct in the
    // inbox — generic subjects ("New offer on your BoatClosers deal") look alike
    // to Gmail, which threads them together so the newest collapses out of sight.
    const vv = updated?.vessel || {}
    const boat = [vv.year, vv.make, vv.model].filter(Boolean).join(' ') || vv.name || vv.makeModel || 'Your boat'

    // Build a deep-link that opens THIS deal on the page for the task, tied to
    // the RECIPIENT so the app makes them sign in as the right account instead
    // of showing the deal as whoever happens to be logged in on that browser.
    // step: 2 = Negotiate, 3 = Due Diligence, 4 = Documents, 5 = Closing.
    const base = process.env.NEXT_PUBLIC_APP_URL || ''
    const dealLink = (step: number, to?: string) => `${base}/?dealId=${updated?.id}&step=${step}${to ? `&to=${encodeURIComponent(to)}` : ''}`

    const prevOffers = previous?.negotiate?.offers || []
    const newOffers = updated?.negotiate?.offers || []

    if (newOffers.length > prevOffers.length) {
      const latest = newOffers[newOffers.length - 1]
      const recipientEmail = latest?.from === 'buyer' ? sellerEmail : buyerEmail
      const verb = latest?.from === 'buyer' ? 'sent an offer' : 'sent a counter-offer'

      if (recipientEmail) {
        await sendEmail({
          to: recipientEmail,
          subject: `${boat} — New offer to review`,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">You have a new offer</h2>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              The other party has ${verb} of <strong>${fmtMoney(latest?.amount)}</strong> on
              <strong>${vesselName}</strong>.
            </p>
            <p style="text-align:center; margin: 24px 0;">
              <a href="${dealLink(2, recipientEmail)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">
                Review the Offer
              </a>
            </p>
          `)
        })
      }
    }

    // Detect an offer that just changed to REJECTED or AGREED (status change, not a new offer).
    const statusById: any = {}
    for (const o of prevOffers) { if (o && o.id != null) statusById[o.id] = o.status }
    for (const o of newOffers) {
      if (!o || o.id == null) continue
      const before = statusById[o.id]
      if (before === o.status) continue
      // Notify the party who did NOT make this offer of the status change.
      const recipientEmail = o.from === 'buyer' ? buyerEmail : sellerEmail
      // (the maker hears the outcome of their own offer)
      if (o.status === 'rejected' && recipientEmail) {
        await sendEmail({
          to: recipientEmail,
          subject: `${boat} — Your offer was turned down`,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">Your offer was declined</h2>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              The other party rejected the <strong>${fmtMoney(o.amount)}</strong> offer on
              <strong>${vesselName}</strong>. You can send a new offer to keep the deal alive.
            </p>
            <p style="text-align:center; margin: 24px 0;">
              <a href="${dealLink(2, recipientEmail)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">
                Open the Deal Room
              </a>
            </p>
          `)
        })
      }
      if (o.status === 'agreed') {
        // The initiator needs to pay to lock — notify both, with the action link.
        const recips = [buyerEmail, sellerEmail].filter(Boolean)
        for (const email of recips) {
          await sendEmail({
            to: email,
            subject: `${boat} — ✓ Price agreed, time to sign`,
            html: emailLayout(`
              <h2 style="color:#08152e; font-size:18px;">Price agreed: ${fmtMoney(o.amount)}</h2>
              <p style="color:#475569; font-size:14px; line-height:1.5;">
                Both sides have agreed on the price for <strong>${vesselName}</strong>. Next, you each
                read and sign the Purchase Agreement. Signing is free. Once both of you have signed, the
                person who started the deal pays the one-time fee to make it binding.
              </p>
              <p style="text-align:center; margin: 24px 0;">
                <a href="${dealLink(2, email)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">
                  Read and Sign
                </a>
              </p>
            `)
          })
        }
      }
    }

    // ── NEW MESSAGE ─────────────────────────────────────────────────────────
    // The thread is only visible inside the deal, so a message sent to someone
    // who is not looking at the app reaches nobody. One email per message, to the
    // other party only, and never more than one every 30 minutes so a
    // back-and-forth does not turn into a stack of notifications.
    try {
      const prevMsgs: any[] = Array.isArray(previous?.negotiate?.messages) ? previous.negotiate.messages : []
      const newMsgs: any[] = Array.isArray(updated?.negotiate?.messages) ? updated.negotiate.messages : []
      if (newMsgs.length > prevMsgs.length) {
        const latest = newMsgs[newMsgs.length - 1]
        const fromRole = latest?.from === 'seller' ? 'seller' : 'buyer'
        const toEmail = fromRole === 'seller' ? buyerEmail : sellerEmail
        const lastSent = Number(updated?.negotiate?.msgNotifiedAt || 0)
        const quiet = Date.now() - lastSent < 30 * 60 * 1000
        // System notes are written into the thread too; those are covered by their
        // own emails and would otherwise double up.
        const noteText = String(latest?.text || '')
        // No /u flag and no \u{...} escapes: the project targets ES5, where both
        // are a compile error. Emoji above U+FFFF are surrogate pairs in ES5, so
        // the four-figure escapes below are their leading halves — which is all a
        // prefix check needs.
        const SYSTEM_PREFIXES = [
          '\u2713',        // check
          '\u2717',        // cross
          '\u270D',        // writing hand
          '\u26A0',        // warning
          '\uD83D',        // leading half of card, clipboard, lock
          'Counter:',
          'Asking price is',
          'Offer:',
          'Reopened the offer',
        ]
        const isSystemNote = SYSTEM_PREFIXES.some(pre => noteText.indexOf(pre) === 0)
        if (toEmail && !quiet && !isSystemNote && noteText) {
          const preview = noteText.slice(0, 180).replace(/[<>]/g, '')
          await sendEmail({
            to: toEmail,
            subject: `${boat} — new message from the ${fromRole}`,
            html: emailLayout(`
              <h2 style="margin:0 0 12px;color:#08152e;font-size:19px;">You have a new message</h2>
              <p style="color:#475569;font-size:14px;line-height:1.6;">The ${fromRole} has written to you about <strong>${boat}</strong>:</p>
              <div style="background:#f7f5f0;border-left:3px solid #b8863a;padding:12px 14px;margin:14px 0;color:#3d5166;font-size:14px;line-height:1.6;font-style:italic;">${escHtml(preview)}${noteText.length > 180 ? '&hellip;' : ''}</div>
              <p style="color:#475569;font-size:14px;line-height:1.6;">Open the deal to read it in full and reply. Everything you both write stays on the deal.</p>
              <p style="margin:18px 0;"><a href="${dealLink(typeof updated?.step === 'number' ? updated.step : 2, toEmail)}" style="background:#08152e;color:#fff;text-decoration:none;padding:11px 22px;border-radius:6px;font-size:14px;font-weight:700;display:inline-block;">Open the deal</a></p>
            `),
          }).catch(() => {})
          await supabaseAdmin.from('deals').update({
            negotiate: { ...(updated?.negotiate || {}), msgNotifiedAt: Date.now() },
          }).eq('id', updated.id).then(() => {}, () => {})
        }
      }
    } catch { /* a missed notification must never break the save */ }

    const prevSigned = previous?.docs_data?.signedDocs || {}
    const newSigned = updated?.docs_data?.signedDocs || {}
    const prevSignedIds = Object.keys(prevSigned)
    const newSignedIds = Object.keys(newSigned)

    // The Purchase Agreement is signed on the offer itself, before anyone pays.
    // This used to watch the Documents step instead, so nobody heard about a
    // signature until long after both had signed.
    const paNow: any = agreedOffer(updated)
    const paWas: any = prevOffers.find((o: any) => o && paNow && o.id === paNow.id) || {}
    const newBuyerSig = !!paNow?.paBuyerSig && !paWas.paBuyerSig
    const newSellerSig = !!paNow?.paSellerSig && !paWas.paSellerSig
    const paJustSigned = newBuyerSig || newSellerSig
    if (paJustSigned) {
      const recipients = [buyerEmail, sellerEmail].filter(Boolean)
      const paPdf = await buildPaPdfBase64(agreedOffer(updated), updated)
      const attachments = paPdf ? [{ filename: 'Purchase-Agreement.pdf', content: paPdf }] : undefined
      // One email, worded for the reader. The signer gets confirmation; the party
      // still to sign gets told plainly that the deal is frozen until they do —
      // this is the step where deals stall, and nothing moves until both sign.
      const bothHaveSigned = !!(paNow?.paBuyerSig && paNow?.paSellerSig)
      const signerRole = newSellerSig ? 'seller' : 'buyer'
      const payerEmail = updated?.initiator_role === 'seller' ? sellerEmail : buyerEmail
      const signerEmail = signerRole === 'seller' ? sellerEmail : buyerEmail
      for (const email of recipients) {
        const isSigner = !!email && email === signerEmail
        const waitingOnMe = !bothHaveSigned && !isSigner
        const payNext = bothHaveSigned && email === payerEmail
        await sendEmail({
          to: email,
          subject: bothHaveSigned
            ? (payNext ? `${boat} — both signed. Pay the $249 to lock the deal` : `${boat} — Purchase Agreement signed by both parties`)
            : waitingOnMe
              ? `${boat} — action needed: sign the Purchase Agreement`
              : `${boat} — your signature is recorded`,
          attachments,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">${
              bothHaveSigned ? 'Purchase Agreement signed by both parties'
              : waitingOnMe ? 'The deal is waiting on your signature'
              : 'Your signature is recorded'
            }</h2>
            ${bothHaveSigned ? `
              <p style="color:#475569; font-size:14px; line-height:1.6;">
                Both parties have now signed the Purchase &amp; Sale Agreement for <strong>${vesselName}</strong>. ${payNext ? 'One step is left: pay the one-time $249 fee. That makes the agreement binding and opens the inspection step.' : 'The other side pays the one-time BoatClosers fee next, and that makes it binding. There is nothing for you to pay.'}${paPdf ? ' A signed copy is attached as a PDF.' : ''}
              </p>` : waitingOnMe ? `
              <p style="color:#475569; font-size:14px; line-height:1.6;">
                The ${signerRole} has signed the Purchase &amp; Sale Agreement for <strong>${vesselName}</strong>. It needs your signature too.
              </p>
              <div style="background:#fffaf0;border-left:3px solid #b8863a;padding:12px 14px;margin:14px 0;color:#8a5a12;font-size:13.5px;line-height:1.6;">
                <strong>Nothing moves until you sign.</strong> The terms are not locked, the boat is not off the market, and due diligence cannot start. If you want a change before signing, say so in the deal rather than leaving it \u2014 the ${signerRole} is waiting either way.
              </div>` : `
              <p style="color:#475569; font-size:14px; line-height:1.6;">
                Your signature on the Purchase &amp; Sale Agreement for <strong>${vesselName}</strong> is recorded.${paPdf ? ' A copy is attached as a PDF.' : ''} We have asked the other party to sign, and you will hear the moment they do.
              </p>`}
            <p style="text-align:center; margin: 24px 0;">
              <a href="${dealLink(2, email)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">
                ${waitingOnMe ? 'Sign the Purchase Agreement' : payNext ? 'Pay and Lock the Deal' : 'View the Agreement'}
              </a>
            </p>
          `)
        })
      }
    }

    // Other documents. Each person hears only what they need to act on: one email
    // when the other side's first signature leaves something waiting for them (not
    // one per document), and one to both when everything is signed.
    {
      const earlier = ['purchase_agreement', 'acceptance', 'renegotiation'] // signed at an earlier step, with their own emails
      const req: any[] = (Array.isArray((updated?.docs_data as any)?.requiredList) ? (updated.docs_data as any).requiredList : [])
        .filter((r: any) => r?.id && !earlier.includes(r.id))
      const signerOf = (id: string) => req.find((r: any) => r.id === id)?.signer || 'both'
      const complete = (set: any, id: string) => !!set[id] && (signerOf(id) !== 'both' || !!set[id].bothSigned || !set[id].role)
      const waitingOn = (set: any, side: string) => Object.keys(set).filter((id) => !earlier.includes(id) && signerOf(id) === 'both' && set[id]?.role && !set[id].bothSigned && set[id].role !== side)
      const allDone = (set: any) => req.length > 0 && req.every((r: any) => complete(set, r.id))
      const docMail = (email: string, subject: string, head: string, text: string, step: number, button: string) => sendEmail({
        to: email,
        subject: `${boat} — ${subject}`,
        html: emailLayout(`
          <h2 style="color:#08152e; font-size:18px;">${head}</h2>
          <p style="color:#475569; font-size:14px; line-height:1.5;">${text}</p>
          <p style="text-align:center; margin: 24px 0;">
            <a href="${dealLink(step, email)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">${button}</a>
          </p>
        `),
      })
      if (allDone(newSigned) && !allDone(prevSigned)) {
        for (const email of [buyerEmail, sellerEmail].filter(Boolean)) {
          await docMail(email, '✓ All documents signed', 'All the documents are signed', `You have both signed everything your deal for <strong>${vesselName}</strong> needs in the app. Next is closing: the money, the boat, and the bill of sale at the handover.`, 5, 'Go to Closing')
        }
      } else if (newSignedIds.length > 0) {
        for (const side of ['buyer', 'seller']) {
          const email = side === 'buyer' ? buyerEmail : sellerEmail
          if (!email || waitingOn(prevSigned, side).length || !waitingOn(newSigned, side).length) continue
          await docMail(email, 'documents are waiting for your signature', 'Your signature is needed', `The ${side === 'buyer' ? 'seller' : 'buyer'} has started signing the documents for <strong>${vesselName}</strong>. Open each one, read it, and sign your line.`, 4, 'Read and Sign')
        }
      }
    }

    // Sea Yachts escrow & closing (off unless the option is enabled in the app):
    // tell the owner the first time an offer on this deal names Sea Yachts as
    // the escrow holder, so a real broker can reach out.
    const pickedSeaYachts = (list: any[]) => list.some((o: any) => o?.escrowPath === 'sea_yachts')
    if (pickedSeaYachts(newOffers) && !pickedSeaYachts(prevOffers)) {
      const o = newOffers.filter((x: any) => x?.escrowPath === 'sea_yachts').slice(-1)[0] || {}
      try {
        await sendEmail({
          to: process.env.SUPPORT_EMAIL || 'chupurdy@gmail.com',
          essential: true,
          subject: `Sea Yachts escrow requested — ${boat}`,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">A deal picked Sea Yachts escrow</h2>
            <p style="color:#475569; font-size:14px; line-height:1.6;">
              <strong>${vesselName}</strong> — offer of <strong>$${Number(o?.amount || 0).toLocaleString('en-US')}</strong> names Sea Yachts as the escrow holder.<br/>
              Buyer: ${esc(buyerEmail || '—')}<br/>Seller: ${esc(sellerEmail || '—')}<br/>Deal ID: ${esc(String(updated?.id || ''))}
            </p>
            <p style="color:#475569; font-size:13px; line-height:1.6;">Next: contact both parties and send the Sea Yachts escrow &amp; closing agreement before any money moves.</p>
          `),
          context: 'sea_yachts_escrow',
        })
      } catch (e) { console.error('sea yachts notify failed', e) }
    }

    const justCanceled = updated?.negotiate?.canceled && !previous?.negotiate?.canceled
    if (justCanceled) {
      const c = updated.negotiate.canceled
      const recipients = [buyerEmail, sellerEmail].filter(Boolean)
      for (const email of recipients) {
        await sendEmail({
          to: email,
          subject: `${boat} — Deal canceled`,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">Deal Canceled</h2>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              <strong>${esc(c?.byName || 'A party')}</strong> canceled the deal on <strong>${vesselName}</strong>${c?.reason ? ` — "${esc(c.reason)}"` : ''}. The deal is now closed for both parties.
            </p>
            <p style="color:#475569; font-size:13px; line-height:1.5;">
              If you'd both still like to move forward, reach out to the other party directly to agree on next steps — or start a new deal any time.
            </p>
            <p style="text-align:center; margin: 24px 0;">
              <a href="${dealLink(2, email)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">
                View the Deal
              </a>
            </p>
          `)
        })
      }
    }

    const justLocked = updated?.negotiate?.dealLocked && !previous?.negotiate?.dealLocked
    if (justLocked) {
      const recipients = [buyerEmail, sellerEmail].filter(Boolean)
      const paPdf = await buildPaPdfBase64(agreedOffer(updated), updated)
      const attachments = paPdf ? [{ filename: 'Purchase-Agreement.pdf', content: paPdf }] : undefined
      for (const email of recipients) {
        await sendEmail({
          to: email,
          subject: `${boat} — 🔒 Deal locked, terms are set`,
          attachments,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">Deal Locked</h2>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              Both parties have signed the Purchase Agreement for <strong>${vesselName}</strong>
              and the deal is now binding. Next is the deposit, if you agreed one, and then the buyer's inspection.${paPdf ? ' A signed copy of the Purchase Agreement is attached as a PDF.' : ''}
            </p>
            <p style="text-align:center; margin: 24px 0;">
              <a href="${dealLink(3, email)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">
                Go to Your Deal
              </a>
            </p>
          `)
        })
      }
    }

    // ── DUE DILIGENCE OUTCOME ── the buyer's vessel decision. Notify the seller
    // whenever the outcome changes (accept as-is, reject, or propose new price).
    // Nothing here fires on a button press. A choice is news only once it is signed.
    const prevAddendum: any = previous?.negotiate?.addendum || null
    const newAddendum: any = updated?.negotiate?.addendum || null
    const proposalSent = !!newAddendum?.buyerSig && (!prevAddendum?.buyerSig || prevAddendum.id !== newAddendum.id)
    {
      if (proposalSent && sellerEmail) {
        const reason = newAddendum.reason || ''
        await sendEmail({
          to: sellerEmail,
          subject: `${boat} — ⚠️ Action needed: buyer proposed a new price`,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">Buyer Proposed a Price Addendum</h2>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              Following due diligence on <strong>${vesselName}</strong>, the buyer has proposed a
              <strong>new final price of ${fmtMoney(Number(newAddendum.newPrice))}</strong> as an addendum to the
              signed Purchase Agreement. The original agreement stays intact${reason ? `. Reason given: "${escHtml(reason)}"` : ''}.
            </p>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              The buyer has signed it. Nothing changes unless you sign it too. Open the deal to <strong>sign or decline</strong>.
            </p>
            <p style="text-align:center; margin: 24px 0;">
              <a href="${dealLink(3, sellerEmail)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">
                Review &amp; Respond
              </a>
            </p>
          `)
        })
      }
    }

    // ── ADDENDUM RESOLUTION ── seller accepts or declines the buyer's price addendum.
    const addStatus = (a: any) => (a?.status === 'accepted' ? (amendmentSigned(a) ? 'accepted' : null) : a?.status || null)
    const prevAdd = prevAddendum?.id === newAddendum?.id ? addStatus(prevAddendum) : null
    const newAdd = addStatus(newAddendum)
    if (buyerEmail && newAdd && newAdd !== prevAdd && (newAdd === 'accepted' || newAdd === 'declined')) {
      const accepted = newAdd === 'accepted'
      await sendEmail({
        to: buyerEmail,
        subject: `${boat} — Seller ${accepted ? 'accepted' : 'declined'} your new price`,
        html: emailLayout(`
          <h2 style="color:#08152e; font-size:18px;">Addendum ${accepted ? 'Accepted' : 'Declined'}</h2>
          <p style="color:#475569; font-size:14px; line-height:1.5;">
            The seller has <strong>${accepted ? 'accepted' : 'declined'}</strong> your proposed price
            addendum on <strong>${vesselName}</strong>.
            ${accepted
              ? `You have both signed it, so the price is now <strong>${fmtMoney(Number(newAddendum?.newPrice))}</strong>. One step is left on your side: sign that you accept the boat.`
              : 'The original agreed price stands. You can accept the vessel as-is, or proceed per your due-diligence options.'}
          </p>
          <p style="text-align:center; margin: 24px 0;">
            <a href="${dealLink(3, buyerEmail)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">
              View the Deal
            </a>
          </p>
        `)
      })
    }
    // ── VESSEL REJECTED ── buyer formally rejected after due diligence → notify
    // BOTH parties with reasons / notes / proposed path, plus refund guidance.
    const newRej = updated?.negotiate?.vesselRejection
    const prevRej = previous?.negotiate?.vesselRejection
    if (newRej && !prevRej) {
      const REJECTION_LABELS: any = {
        survey_failed: 'Survey revealed unacceptable defects',
        engine_failed: 'Engine or mechanical failure',
        title_issue: 'Title or lien issue discovered',
        sea_trial_failed: 'Sea trial failed',
        price_disagreement: 'Could not agree on price adjustment',
        insurance_denied: 'Insurance could not be obtained',
        other: 'Other — see notes',
      }
      const reasonList = (newRej.reasons || []).map((id: string) => REJECTION_LABELS[id] || id)
      const reasonsHtml = reasonList.length
        ? `<ul style="margin:8px 0;padding-left:20px;color:#334155;font-size:13px;">${reasonList.map((r: string) => `<li>${escHtml(r)}</li>`).join('')}</ul>`
        : ''
      const rejRecips = [buyerEmail, sellerEmail].filter(Boolean)
      for (const email of rejRecips) {
        await sendEmail({
          to: email,
          subject: `${boat} — Deal ended, vessel rejected`,
          html: emailLayout(`
            <h2 style="color:#7a1c1c; font-size:18px;">Vessel Rejected — Deal Ended</h2>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              The buyer has formally rejected <strong>${vesselName}</strong> after due diligence. This ends the deal.
            </p>
            ${reasonsHtml ? `<p style="color:#334155;font-size:13px;margin-bottom:0;"><strong>Reasons given:</strong></p>${reasonsHtml}` : ''}
            ${newRej.notes ? `<p style="background:#f8fafc;border-left:3px solid #b8863a;padding:12px 14px;margin:12px 0;color:#334155;font-size:13px;"><strong>Notes:</strong> ${String(newRej.notes).replace(/</g, '&lt;')}</p>` : ''}
            ${newRej.solution ? `<p style="background:#eef4fb;border-left:3px solid #08152e;padding:12px 14px;margin:12px 0;color:#334155;font-size:13px;"><strong>Buyer's proposed path forward:</strong> ${String(newRej.solution).replace(/</g, '&lt;')}</p>` : ''}
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              If an earnest-money deposit was paid, it should be returned to the buyer. BoatClosers never holds or moves funds — please arrange the return directly (through your escrow provider, attorney, or the original payment method) and keep written confirmation. Open the deal for step-by-step guidance.
            </p>
            <p style="text-align:center; margin: 24px 0;">
              <a href="${dealLink(5, email)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">View the Rejection Notice</a>
            </p>
          `)
        })
      }
    }
    // ── GET READY TO FINALIZE ── due diligence cleared (vessel accepted, or the
    // price addendum accepted) → nudge BOTH parties to complete the closing docs.
    // Only once the acceptance is actually SIGNED. This used to fire the moment the
    // green button was pressed, which is a decision, not a completed step — and it
    // went to both parties saying the vessel had been accepted before anything was
    // signed. An amended-terms acceptance is a signature in its own right, so that
    // half still stands.
    const alreadyTold = !!updated?.negotiate?.ddClearedNotified
    const ddCleared = !alreadyTold && !!updated?.negotiate?.vesselAcceptance?.sig && !previous?.negotiate?.vesselAcceptance?.sig
    if (ddCleared) {
      // Record that we have told them, or every later save sends it again.
      try {
        await supabaseAdmin.from('deals').update({
          negotiate: { ...(updated?.negotiate || {}), ddClearedNotified: Date.now() },
        }).eq('id', updated.id)
      } catch { /* the email still goes; a missed marker is better than a missed email */ }
      const recips = [buyerEmail, sellerEmail].filter(Boolean)
      for (const email of recips) {
        await sendEmail({
          to: email,
          subject: `${boat} — ✓ The buyer accepted the boat, documents are next`,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">The buyer has accepted the boat</h2>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              Due diligence on <strong>${vesselName}</strong> is complete and the vessel has been
              accepted${newAdd === 'accepted' ? ' on the amended terms' : ''}. The next step is to complete and sign the closing documents.
            </p>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              Open your deal to see which documents need your signature.
            </p>
            <p style="text-align:center; margin: 24px 0;">
              <a href="${dealLink(4, email)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">
                Open the Documents
              </a>
            </p>
          `)
        })
      }
    }

    // ── DEPOSIT CHECKPOINT ── the earnest-money handoff, which is where private
    // deals most often stall: nobody says where the money goes, so nothing moves.
    const prevNeg = previous?.negotiate || {}
    const newNeg = updated?.negotiate || {}

    // 1. Seller posted WHERE to send the deposit → tell the buyer immediately.
    const instrJustPosted = !!newNeg?.depositInstructions?.details && !prevNeg?.depositInstructions?.details
    const instrJustChanged = !!newNeg?.depositInstrChangedAt && newNeg?.depositInstrChangedAt !== prevNeg?.depositInstrChangedAt
    if ((instrJustPosted || instrJustChanged) && buyerEmail) {
      await sendEmail({
        to: buyerEmail,
        subject: instrJustChanged
          ? `${boat} — ⚠️ Deposit instructions CHANGED, verify by phone`
          : `${boat} — Where to send your deposit`,
        html: emailLayout(`
          <h2 style="color:#08152e; font-size:18px;">${instrJustChanged ? 'The deposit instructions were changed' : 'The seller posted deposit instructions'}</h2>
          <p style="color:#475569; font-size:14px; line-height:1.5;">
            ${instrJustChanged
              ? `The deposit instructions for <strong>${vesselName}</strong> were changed after they were first posted. Your earlier commitment has been cancelled and you'll need to review the new details.`
              : `The seller has posted where to send the earnest-money deposit for <strong>${vesselName}</strong>. Open the deal to review the details and confirm.`}
          </p>
          <p style="background:#fdecec;border-left:3px solid #b91c1c;padding:12px 14px;margin:14px 0;color:#334155;font-size:13px;line-height:1.6;">
            <strong>Before you wire anything:</strong> call the escrow agent or attorney at a
            number you looked up yourself &mdash; not one from an email or text &mdash; and read
            the account details back to them. Never accept changed wire instructions by email
            or message. Wired money is very hard to recover.
          </p>
          <p style="text-align:center; margin: 24px 0;">
            <a href="${dealLink(3, buyerEmail)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">Review Deposit Instructions</a>
          </p>
        `)
      })
    }

    // 2. Buyer submitted proof → this does NOT secure the deal. It hands the claim
    //    to the seller to verify, and the deal HOLDS in between. The seller is the
    //    one who can actually see the money arrive, so they get an action email and
    //    the buyer gets a "you're done, waiting on them" email.
    const proofJustIn = !!newNeg?.depositProof?.ref && newNeg?.depositProof?.ref !== prevNeg?.depositProof?.ref
    const proofRef = String(newNeg?.depositProof?.ref || '').replace(/</g, '&lt;')
    const viaEscrowCom = agreedOffer(updated)?.escrowPath === 'escrow_com' || newNeg?.escrowPath === 'escrow_com'
    if (proofJustIn && viaEscrowCom) {
      // Escrow.com tells us itself when the money lands. Asking the seller to
      // verify it sent them to a screen with nothing to press.
      if (sellerEmail) {
        await sendEmail({
          to: sellerEmail,
          subject: `${boat} — the buyer set up the Escrow.com deposit`,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">The deposit is on its way through Escrow.com</h2>
            <p style="color:#475569; font-size:14px; line-height:1.6;">The buyer opened transaction <strong>${proofRef}</strong> for <strong>${vesselName}</strong>. If Escrow.com emails you to agree to the transaction, do that on escrow.com.</p>
            <p style="color:#475569; font-size:14px; line-height:1.6;">There is nothing to confirm in BoatClosers. We check with Escrow.com and email you both when the deposit is funded.</p>
          `)
        })
      }
    } else if (proofJustIn) {
      if (sellerEmail) {
        await sendEmail({
          to: sellerEmail,
          subject: `${boat} — ⚠️ Action needed: verify the buyer's deposit`,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">Has the deposit actually arrived?</h2>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              The buyer says they funded the earnest-money deposit on <strong>${vesselName}</strong>
              and gave reference <strong>${proofRef}</strong>. <strong>This deal is on hold until you verify it.</strong>
            </p>
            <p style="background:#fdecec;border-left:3px solid #b91c1c;padding:12px 14px;margin:14px 0;color:#334155;font-size:13px;line-height:1.6;">
              <strong>Before you confirm:</strong> check with your escrow agent, attorney, or bank
              that the funds are actually <strong>in the account</strong>. Don't rely on a screenshot,
              a receipt, or the buyer's word &mdash; a wire can be recalled, and a confirmation
              number is not proof the money landed. Only confirm what you can see.
            </p>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              If it hasn't landed yet, choose &ldquo;not received&rdquo; instead &mdash; the deal stays
              on hold and you can give the buyer more time or end it.
            </p>
            <p style="text-align:center; margin: 24px 0;">
              <a href="${dealLink(3, sellerEmail)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">Verify the Deposit</a>
            </p>
          `)
        })
      }
      if (buyerEmail) {
        await sendEmail({
          to: buyerEmail,
          subject: `${boat} — Deposit proof received, waiting on the seller`,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">Your proof is in &mdash; the clock has stopped</h2>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              We've recorded your deposit proof for <strong>${vesselName}</strong> (reference
              <strong>${proofRef}</strong>) and the deposit deadline no longer applies to you.
            </p>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              The seller is now confirming with their escrow agent that the funds arrived.
              <strong>The deal is secured once they confirm</strong> &mdash; we'll email you the moment
              they do. Wires often take 1&ndash;2 business days to show up, so a short wait is normal.
            </p>
          `)
        })
      }
    }

    // 2b. Seller's verdict on the deposit — this is the moment a deal is truly
    //     secured, or the moment it stalls and both people need to talk.
    const verdict = newNeg?.depositVerification?.status
    const verdictJustIn = !!verdict && verdict !== prevNeg?.depositVerification?.status
    if (verdictJustIn) {
      const note = String(newNeg?.depositVerification?.note || '').replace(/</g, '&lt;')
      if (verdict === 'confirmed') {
        for (const email of [buyerEmail, sellerEmail].filter(Boolean)) {
          await sendEmail({
            to: email,
            subject: `${boat} — ✓ Deposit verified, the deal is secured`,
            html: emailLayout(`
              <h2 style="color:#08152e; font-size:18px;">The deal is secured</h2>
              <p style="color:#475569; font-size:14px; line-height:1.5;">
                ${newNeg?.depositVerification?.auto ? 'Escrow.com' : 'The seller'} has confirmed the earnest-money deposit on <strong>${vesselName}</strong>
                arrived (reference <strong>${proofRef}</strong>).${note ? ` Seller's note: ${escHtml(note)}` : ''}
              </p>
              <p style="color:#475569; font-size:14px; line-height:1.5;">
                The boat is now held off the market while due diligence is completed. Both sides
                are protected: the buyer has the agreed time to inspect, and the seller has the
                buyer's committed deposit.
              </p>
              <p style="color:#94a3b8; font-size:12px; line-height:1.5;">
                BoatClosers records this confirmation &mdash; it does not hold or verify the funds.
                Confirm status directly with your escrow agent at any time.
              </p>
              <p style="text-align:center; margin: 24px 0;">
                <a href="${dealLink(3, email)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">Open Your Deal</a>
              </p>
            `)
          })
        }
      } else if (verdict === 'disputed') {
        if (buyerEmail) {
          await sendEmail({
            to: buyerEmail,
            subject: `${boat} — ⚠️ The seller could not verify your deposit`,
            html: emailLayout(`
              <h2 style="color:#08152e; font-size:18px;">Your deposit hasn't shown up yet</h2>
              <p style="color:#475569; font-size:14px; line-height:1.5;">
                The seller reports that the earnest-money deposit on <strong>${vesselName}</strong>
                has not arrived.${note ? ` Their note: ${escHtml(note)}` : ''} <strong>This deal is on hold</strong> until it's sorted out.
              </p>
              <p style="color:#475569; font-size:14px; line-height:1.5;">
                Check with your escrow agent or bank first &mdash; wires can take 1&ndash;2 business
                days to land, so this may simply be timing. Then submit corrected proof in the deal
                and use the message thread to tell the seller what you found.
              </p>
              <p style="text-align:center; margin: 24px 0;">
                <a href="${dealLink(3, buyerEmail)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">Open Your Deal</a>
              </p>
            `)
          })
        }
        if (sellerEmail) {
          await sendEmail({
            to: sellerEmail,
            subject: `${boat} — Deposit marked as not received, deal on hold`,
            html: emailLayout(`
              <h2 style="color:#08152e; font-size:18px;">You reported the deposit hasn't arrived</h2>
              <p style="color:#475569; font-size:14px; line-height:1.5;">
                The buyer has been notified and asked to check with their escrow agent or bank.
                Nothing moves forward on <strong>${vesselName}</strong> until this is resolved.
              </p>
              <p style="color:#475569; font-size:14px; line-height:1.5;">
                You can give the buyer more time, or end the deal, from the Due Diligence step.
              </p>
              <p style="text-align:center; margin: 24px 0;">
                <a href="${dealLink(3, sellerEmail)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">Open Your Deal</a>
              </p>
            `)
          })
        }
      }
    }

    // 3. Deposit window closed without proof → seller is FREED, buyer is told plainly.
    const depositJustEnded = !!newNeg?.depositEnded && !prevNeg?.depositEnded
    if (depositJustEnded) {
      if (sellerEmail) {
        await sendEmail({
          to: sellerEmail,
          subject: `${boat} — Deal ended, you're free to pursue other buyers`,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">You're free to move on</h2>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              The earnest-money deposit on <strong>${vesselName}</strong> was not funded in time,
              and the deal has been ended. You are free to pursue other buyers.
            </p>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              Nothing is lost &mdash; every offer, message, and document from this deal stays in
              your account. If a new buyer comes along, you can start a fresh deal and reuse the
              vessel details you already entered.
            </p>
            <p style="text-align:center; margin: 24px 0;">
              <a href="${dealLink(1, sellerEmail)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">Open Your Deal</a>
            </p>
          `)
        })
      }
      if (buyerEmail) {
        await sendEmail({
          to: buyerEmail,
          subject: `${boat} — Deal ended, deposit was not funded in time`,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">This deal has ended</h2>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              The earnest-money deposit on <strong>${vesselName}</strong> was not funded before the
              agreed deadline, so the seller has ended the deal and may now accept other offers.
            </p>
            <p style="color:#475569; font-size:14px; line-height:1.5;">
              If you still want this boat, contact the seller directly &mdash; they can restart the
              deal if it's still available. If you already sent funds, contact your escrow agent
              right away to confirm their status.
            </p>
          `)
        })
      }
    }

    // ── CLOSING ── both people sign that the sale is done, then it closes.
    const wasC = prevNeg?.closeSign || {}, isC = newNeg?.closeSign || {}
    const justClosed = !!newNeg?.dealFinalized && !prevNeg?.dealFinalized
    if (justClosed) {
      for (const email of [buyerEmail, sellerEmail].filter(Boolean)) {
        const isBuyer = email === buyerEmail
        await sendEmail({
          to: email,
          subject: `${boat} — ✓ Deal closed`,
          html: emailLayout(`
            <h2 style="color:#08152e; font-size:18px;">The sale is complete</h2>
            <p style="color:#475569; font-size:14px; line-height:1.6;">You have both signed that the sale of <strong>${vesselName}</strong> is done. The deal is now a permanent record.</p>
            <p style="color:#475569; font-size:14px; line-height:1.6;">Download your documents for your files.${isBuyer ? ' If you have not filed the title and registration in your name yet, do that next.' : ' If your state asks for a notice of sale, file it now.'}</p>
            <p style="text-align:center; margin: 24px 0;">
              <a href="${dealLink(4, email)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">Get Your Documents</a>
            </p>
          `)
        })
      }
    } else for (const role of ['buyer', 'seller']) {
      if (!isC?.[role]?.sig || wasC?.[role]?.sig) continue
      const to = role === 'buyer' ? sellerEmail : buyerEmail
      if (!to) continue
      await sendEmail({
        to,
        subject: `${boat} — action needed: confirm the sale is complete`,
        html: emailLayout(`
          <h2 style="color:#08152e; font-size:18px;">The ${role} signed that the sale is done</h2>
          <p style="color:#475569; font-size:14px; line-height:1.6;">If you agree that <strong>${vesselName}</strong> has been paid for and handed over, confirm your steps and sign too. The deal closes when you both have.</p>
          <p style="color:#475569; font-size:14px; line-height:1.6;">If something is not finished, don't sign yet. Message the ${role} in the deal.</p>
          <p style="text-align:center; margin: 24px 0;">
              <a href="${dealLink(5, to)}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">Review and Sign</a>
            </p>
        `)
      })
    }
  } catch (e) {
    console.error('notifyOnDealChange failed:', e)
  }
}

