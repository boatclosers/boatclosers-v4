// The signed Purchase Agreement as a PDF. The words come from the same place the
// customer read them on screen (purchaseAgreement.js), so the attachment is the
// agreement they signed, not a separate version of it.
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import { purchaseAgreementHtml } from '@/lib/purchaseAgreement'

const ENT: any = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ', ldquo: '\u201c', rdquo: '\u201d', rsquo: '\u2019', lsquo: '\u2018', mdash: '\u2014', ndash: '\u2013' }
const plain = (h: string) => h.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&(#39|\w+);/g, (m, k) => ENT[k] ?? m).replace(/\u2591MISSING\u2591/g, '____________').replace(/[ \t\r]+/g, ' ').trim()

export async function buildPaPdfBase64(offer: any, deal: any): Promise<string | null> {
  try {
    if (!offer) return null
    const html = purchaseAgreementHtml(offer, deal?.vessel, deal?.parties)
    const sigAt = html.lastIndexOf('<div class="sig">')
    const main = sigAt >= 0 ? html.slice(0, sigAt) : html

    const pdf = await PDFDocument.create()
    const font = await pdf.embedFont(StandardFonts.Helvetica)
    const bold = await pdf.embedFont(StandardFonts.HelveticaBold)
    const navy = rgb(0.031, 0.082, 0.18), brass = rgb(0.6, 0.43, 0.17), ink = rgb(0.13, 0.16, 0.22), grey = rgb(0.4, 0.45, 0.52)
    const W = 612, H = 792, M = 56
    let page = pdf.addPage([W, H]), y = H - M
    // The built-in PDF fonts can't draw every character (an accented letter from
    // another alphabet would stop the whole file), so swap out the ones they lack.
    const safe = (s: string) => Array.from(s).map((c) => { try { font.encodeText(c); return c } catch { return '?' } }).join('')
    const text = (s: string, o: { size?: number; f?: any; color?: any; after?: number; indent?: number } = {}) => {
      const size = o.size ?? 10, f = o.f ?? font, indent = o.indent ?? 0
      for (const para of String(s).split('\n')) {
        let cur = ''
        const flush = () => {
          if (y < M + size + 6) { page = pdf.addPage([W, H]); y = H - M }
          page.drawText(cur, { x: M + indent, y, size, font: f, color: o.color ?? ink }); y -= size + 4; cur = ''
        }
        for (const w of safe(para).split(/\s+/).filter(Boolean)) {
          const next = cur ? cur + ' ' + w : w
          if (cur && f.widthOfTextAtSize(next, size) > W - M * 2 - indent) { flush(); cur = w } else cur = next
        }
        if (cur) flush()
      }
      y -= o.after ?? 5
    }

    text('BOATCLOSERS.COM', { size: 9, f: bold, color: brass, after: 1 })
    text('Vessel Purchase & Sale Agreement', { size: 17, f: bold, color: navy, after: 10 })

    const re = /<h3>([\s\S]*?)<\/h3>|<div class="field">\s*<span class="k">([\s\S]*?)<\/span>\s*<span class="v">([\s\S]*?)<\/span>\s*<\/div>|<p[^>]*>([\s\S]*?)<\/p>|<li>([\s\S]*?)<\/li>/g
    let m: RegExpExecArray | null, li = 0
    while ((m = re.exec(main))) {
      if (m[1] != null) { li = 0; if (y < M + 60) { page = pdf.addPage([W, H]); y = H - M } y -= 4; text(plain(m[1]), { size: 11, f: bold, color: navy, after: 3 }) }
      else if (m[2] != null) text(`${plain(m[2])}: ${plain(m[3])}`, { after: 1, indent: 10 })
      else if (m[5] != null) text(`${++li}. ${plain(m[5])}`, { indent: 14, after: 3 })
      else if (m[4] != null && plain(m[4])) text(plain(m[4]))
    }

    if (y < M + 130) { page = pdf.addPage([W, H]); y = H - M }
    y -= 8
    text('Signatures', { size: 11, f: bold, color: navy, after: 6 })
    for (const [who, sig, when, day] of [['Seller', offer.paSellerSig, offer.paSellerWhen, offer.paSellerDate], ['Buyer', offer.paBuyerSig, offer.paBuyerWhen, offer.paBuyerDate]]) {
      text(`${who}: ${sig || '________________________'}`, { f: bold, after: 0 })
      text(sig ? `Signed electronically ${when || day || ''}` : 'Not signed yet', { size: 9, color: grey, after: 8 })
    }
    if (offer.origAmount) text('The price was later changed by a separate amendment signed by both Parties. See the Documents step of your deal.', { size: 9, color: grey })
    text('Made in BoatClosers from the terms both Parties signed. BoatClosers is not a party to this Agreement.', { size: 8.5, color: grey })
    return Buffer.from(await pdf.save()).toString('base64')
  } catch (e) {
    console.error('buildPaPdfBase64 failed:', e)
    return null
  }
}
