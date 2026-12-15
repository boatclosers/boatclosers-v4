import { ImageResponse } from 'next/og'
import QRCode from 'qrcode'
import { supabaseAdmin } from '@/lib/supabaseAdmin'

// "Make an offer through BoatClosers" badge for a seller's offer link.
// A PNG the seller adds as a photo in their ad (Marketplace, Craigslist, Boat Trader),
// prints for a sign on the boat, or embeds on a website. It shows the boat, the short
// link and a QR code that opens the same /offer/<code> page.
//   /offer/ABC1234/badge                 square, 1080 x 1080 (listing photo or print)
//   /offer/ABC1234/badge?style=banner    wide, 1200 x 400 (websites, email signatures)

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const navy = '#0f1b2d'
const gold = '#c9962e'
const cream = '#f5f1e8'

async function getBoatTitle(code: string): Promise<string | null> {
  try {
    const { data: link } = await supabaseAdmin
      .from('offer_links')
      .select('source_deal_id, active')
      .eq('code', code)
      .maybeSingle()
    if (!link?.active) return null
    const { data: deal } = await supabaseAdmin.from('deals').select('vessel').eq('id', link.source_deal_id).maybeSingle()
    const v: any = deal?.vessel || {}
    const title = [v.year, v.make, v.model].filter(Boolean).join(' ')
    return title || null
  } catch {
    return null
  }
}

export async function GET(req: Request, props: { params: Promise<{ code: string }> }) {
  const { code: raw } = await props.params
  if (!/^[A-Za-z0-9]{5,12}$/.test(raw)) return new Response('Not found', { status: 404 })
  const code = raw.toUpperCase()
  const title = await getBoatTitle(code)
  if (!title) return new Response('This offer link is not active', { status: 404 })

  const base = process.env.NEXT_PUBLIC_APP_URL || 'https://www.boatclosers.com'
  const url = `${base}/offer/${code}`
  const shortUrl = `${base.replace(/^https?:\/\/(www\.)?/, '')}/offer/${code}`
  const qrSvg = await QRCode.toString(url, {
    type: 'svg',
    margin: 1,
    errorCorrectionLevel: 'M',
    color: { dark: navy, light: '#ffffff' },
  })
  const qrSrc = `data:image/svg+xml;base64,${Buffer.from(qrSvg).toString('base64')}`
  const banner = new URL(req.url).searchParams.get('style') === 'banner'
  const promise = 'Free for buyers · Deposit held in escrow'
  const headers = { 'Cache-Control': 'public, max-age=300, s-maxage=3600' }

  if (banner) {
    return new ImageResponse(
      (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', background: navy, border: `8px solid ${gold}`, padding: '0 40px', color: cream }}>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, paddingRight: 30 }}>
            <div style={{ color: gold, fontSize: 26, letterSpacing: 4, fontWeight: 700 }}>BOATCLOSERS</div>
            <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.1, marginTop: 10 }}>Make an offer through BoatClosers</div>
            <div style={{ fontSize: 26, marginTop: 14, opacity: 0.85 }}>{promise}</div>
            <div style={{ fontSize: 28, marginTop: 14, color: gold, fontWeight: 700 }}>{shortUrl}</div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={qrSrc} width={290} height={290} alt="" style={{ borderRadius: 10 }} />
        </div>
      ),
      { width: 1200, height: 400, headers },
    )
  }

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: navy, border: `14px solid ${gold}`, color: cream, padding: 50, textAlign: 'center' }}>
        <div style={{ color: gold, fontSize: 40, letterSpacing: 6, fontWeight: 700 }}>BOATCLOSERS</div>
        <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1.08, marginTop: 24, maxWidth: 900 }}>Make an offer through BoatClosers</div>
        <div style={{ fontSize: 36, marginTop: 18, opacity: 0.9, maxWidth: 900 }}>{title}</div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={qrSrc} width={380} height={380} alt="" style={{ marginTop: 34, borderRadius: 14 }} />
        <div style={{ fontSize: 30, marginTop: 18, opacity: 0.85 }}>Scan, or go to</div>
        <div style={{ fontSize: 40, marginTop: 6, color: gold, fontWeight: 700 }}>{shortUrl}</div>
        <div style={{ fontSize: 30, marginTop: 22, opacity: 0.85 }}>{promise}</div>
      </div>
    ),
    { width: 1080, height: 1080, headers },
  )
}
