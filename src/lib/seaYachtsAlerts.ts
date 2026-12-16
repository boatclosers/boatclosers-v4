// Turns Sea Yachts' hourly counts into an email for the owner. Counts only: no
// customer's name, boat or deal ever comes into this app.
export type Counts = {
  new_closing: number; new_other: number; waiting_closing: number; waiting_other: number
  survey_soon: number; accept_soon: number; closing_soon: number; overdue: number; stalled: number
}

const n = (x: unknown) => (Number.isFinite(Number(x)) ? Number(x) : 0)
const many = (k: number, one: string, more: string) => `${k} ${k === 1 ? one : more}`

// Right away: something new came in during the last full hour.
export function newRequestEmail(c: Counts) {
  const a = n(c.new_closing), b = n(c.new_other)
  if (!a && !b) return null
  const lines = [
    a ? `${many(a, 'person wants', 'people want')} you to close a sale.` : '',
    b ? `${many(b, 'other Sea Yachts request', 'other Sea Yachts requests')} came in.` : '',
  ].filter(Boolean)
  return {
    subject: a ? `CLOSING REQUEST: ${many(a, 'new one', 'new ones')} on Sea Yachts` : `Sea Yachts: ${many(b, 'new request', 'new requests')}`,
    lines: [...lines, 'Your site promises a reply within one business day.'],
  }
}

// Once each morning: anything that needs attention today.
export function morningEmail(c: Counts) {
  const lines = [
    n(c.overdue) ? `OVERDUE: ${many(n(c.overdue), 'closing has', 'closings have')} a date that already passed.` : '',
    n(c.closing_soon) ? `${many(n(c.closing_soon), 'closing is', 'closings are')} due to close within 3 days.` : '',
    n(c.accept_soon) ? `${many(n(c.accept_soon), 'buyer has', 'buyers have')} to accept or reject a boat within 2 days.` : '',
    n(c.survey_soon) ? `${many(n(c.survey_soon), 'survey is', 'surveys are')} due within 2 days.` : '',
    n(c.waiting_closing) ? `${many(n(c.waiting_closing), 'closing request is', 'closing requests are')} still marked New.` : '',
    n(c.waiting_other) ? `${many(n(c.waiting_other), 'other request is', 'other requests are')} still marked New.` : '',
    n(c.stalled) ? `${many(n(c.stalled), 'open closing hasn’t', 'open closings haven’t')} been updated in a week.` : '',
  ].filter(Boolean)
  if (!lines.length) return null
  return { subject: `${n(c.overdue) ? 'OVERDUE: ' : ''}Sea Yachts closings need you today`, lines }
}
