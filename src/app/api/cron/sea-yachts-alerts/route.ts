import { NextResponse } from 'next/server'
import { sendEmail, emailLayout } from '@/lib/sendEmail'
import { morningEmail, newRequestEmail, type Counts } from '@/lib/seaYachtsAlerts'

// Owner alerts for the Sea Yachts closing service (a separate business on its own
// site). Runs at :05 every hour: a new request emails Garry right away, and the
// 8 AM Eastern run adds a reminder of dates and requests that need him.
// It only reads counts from closing_alerts() (db/closings.sql in the sea-yachts
// repo). The key below is Sea Yachts' public browser key, already on its site.

export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'

const OWNER = process.env.SUPPORT_EMAIL || 'chupurdy@gmail.com'
const URL = 'https://zpokavgizlkwukmonihj.supabase.co/rest/v1/rpc/closing_alerts'
const KEY = 'sb_publishable_MLFS-SAOVwE5asfMxpBL1Q_Ub7g5ly7'
const DESK = 'https://seayachts.net/admin'

const send = (subject: string, lines: string[]) =>
  sendEmail({
    to: OWNER, subject, essential: true, context: 'sea-yachts-alert',
    html: emailLayout(
      lines.map((l) => `<p style="color:#334155;font-size:15px;line-height:1.6;margin:0 0 10px;">${l}</p>`).join('') +
        `<p style="margin:20px 0 0;"><a href="${DESK}" style="background:#08152e;color:#fff;text-decoration:none;padding:11px 22px;font-size:14px;font-weight:700;display:inline-block;">Open Sea Yachts admin</a></p>`,
    ),
  })

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const hour = new Date().toLocaleString('en-US', { timeZone: 'America/New_York', hour: 'numeric', hourCycle: 'h23' })
  const morning = Number(hour) === 8

  let counts: Counts
  try {
    const r = await fetch(URL, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: '{}', cache: 'no-store', signal: AbortSignal.timeout(15000) })
    if (!r.ok) throw new Error(`status ${r.status}`)
    counts = await r.json()
  } catch (e) {
    console.warn('sea yachts alerts could not read counts', String(e))
    // Never fail silently: once a day, say the alerts aren't working.
    if (morning) await send('Sea Yachts alerts are NOT working', ['I can’t check Sea Yachts for closing requests or dates. Please check Inquiries yourself today.', 'If you haven’t run the setup file (db/closings.sql) in the Sea Yachts database yet, that is the fix.'])
    return NextResponse.json({ ok: false, reason: 'could not read counts' })
  }

  const mails = [newRequestEmail(counts), morning ? morningEmail(counts) : null].filter((m) => !!m)
  const sent = []
  for (const m of mails) sent.push(!!(await send(m!.subject, m!.lines))?.success)
  return NextResponse.json({ ok: sent.every(Boolean), sent: sent.length })
}
