// What a deal looks like once the fee is paid. Used by both the Stripe redirect
// and the webhook, so a deal locks the same way whichever arrives first.
import { easternToday } from '@/lib/purchaseAgreement'

export function lockedNegotiate(neg: any, who: string): { next: any; complete: boolean; agreed: any } {
  const offers: any[] = Array.isArray(neg?.offers) ? neg.offers : []
  const agreed =
    offers.find((o: any) => o && (o.status === 'agreed' || o.status === 'accepted')) ||
    offers.find((o: any) => o && o.paBuyerSig && o.paSellerSig) ||
    [...offers].reverse().find((o: any) => o && o.status !== 'rejected' && o.status !== 'countered' && o.status !== 'expired')
  const plan = neg?.payPlan || agreed?.feePayer || 'full'
  const paidInitiator = who === 'initiator' ? true : !!neg?.paidInitiator
  const paidOther = who === 'other' ? true : !!neg?.paidOther
  const complete = plan === 'split' ? (paidInitiator && paidOther) : plan === 'other' ? paidOther : paidInitiator
  let next: any = { ...neg, paidInitiator, paidOther, payPlan: plan }
  if (complete) {
    const today = easternToday()
    next = {
      ...next,
      offers: agreed ? offers.map((o: any) => o && o.id === agreed.id ? { ...o, status: 'accepted', paDate: o.paDate || today } : o) : offers,
      paid: true, dealLocked: true, dealStatus: 'locked',
      ...(agreed ? {
        agreedPrice: agreed.amount, escrowPct: agreed.escrowPct, escrowPath: agreed.escrowPath,
        deposit: agreed.deposit, selectedContingencies: agreed.contingencies || neg?.selectedContingencies || [],
        dueDiligenceDays: agreed.ddDays || neg?.dueDiligenceDays,
        // These were never copied over, which is why a locked deal showed
        // "Ends: TBD" and the deposit clock never started.
        ddStartDate: agreed.ddStart || neg?.ddStartDate || today,
        closingDate: agreed.closingDate || neg?.closingDate || '',
        paymentType: agreed.paymentType || neg?.paymentType || '',
        depositHours: Number(agreed.depositHours) || 24,
        ...(Number(agreed.deposit) > 0 && !neg?.depositDeadline
          ? { depositDeadline: Date.now() + (Number(agreed.depositHours) || 24) * 3600000 } : {}),
      } : {}),
    }
  }
  return { next, complete, agreed }
}
