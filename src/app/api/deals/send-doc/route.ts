import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { sendEmail, emailLayout } from '@/lib/sendEmail';
import { partyOf } from '@/lib/dealAuth';
import { DD_BUCKET, isDdKind, latestDdFile } from '@/lib/ddFiles';

export const dynamic = 'force-dynamic';

// Sends a single closing document to a recipient by email, with an optional note
// and a deep-link back into the deal's Documents step so they can review, fill,
// and sign it in the app. Mirrors the lightweight pattern of the conflict route:
// looks the deal up by id for vessel context, then sends via the Resend wrapper.
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { dealId, to, docName, note, fromName, ddFile } = body;
    let attachment = body.attachment;
    if (!dealId || !to) {
      return NextResponse.json({ error: 'Missing dealId or recipient email.' }, { status: 400 });
    }
    // Only a signed-in party to this deal can send its documents from our address.
    const uid = await partyOf(req, dealId);
    if (!uid) {
      return NextResponse.json({ error: 'Please sign in again, then send.' }, { status: 401 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(to))) {
      return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
    }

    const { data: deal, error } = await supabaseAdmin
      .from('deals')
      .select('id, parties, vessel')
      .eq('id', dealId)
      .single();

    if (error || !deal) {
      return NextResponse.json({ error: 'Deal not found.' }, { status: 404 });
    }

    // A saved due diligence file (survey, binder): attach the sender's own copy from
    // storage, so large files don't have to travel through the browser again.
    if (ddFile) {
      if (!isDdKind(ddFile)) return NextResponse.json({ error: 'Unknown file.' }, { status: 400 });
      const f = await latestDdFile(dealId, uid, ddFile);
      const dl = f ? await supabaseAdmin.storage.from(DD_BUCKET).download(f.path) : null;
      if (!f || !dl?.data) {
        return NextResponse.json({ error: 'We could not find that file. Please choose it again.' }, { status: 404 });
      }
      attachment = { filename: f.name, content: Buffer.from(await dl.data.arrayBuffer()).toString('base64') };
    }

    const v: any = deal?.vessel || {};
    const vesselName = v?.name || [v?.year, v?.make, v?.model].filter(Boolean).join(' ') || 'the vessel';
    const base = process.env.NEXT_PUBLIC_APP_URL || '';
    const link = `${base}/?dealId=${deal.id}&step=4&to=${encodeURIComponent(to)}`;
    // Documents often go to people outside the deal (a surveyor, lender, insurer,
    // attorney). They can't open the deal, so a "sign in to the deal" button only
    // led them to a sign-in screen they could never get past. Only the buyer and
    // seller get the button; everyone else gets the attached copy.
    const p: any = deal?.parties || {};
    const lc = (x: any) => String(x || '').trim().toLowerCase();
    const isParty = [p?.buyer?.email, p?.seller?.email].map(lc).includes(lc(to));
    const hasFile = !!(attachment && attachment.content);
    const safeNote = String(note || '').replace(/</g, '&lt;');
    const safeDoc = String(docName || 'Document').replace(/</g, '&lt;');

    const result = await sendEmail({
      to,
      subject: `Document to review: ${safeDoc} (${vesselName})`,
      attachments: attachment && attachment.content ? [{ filename: attachment.filename || `${safeDoc}.pdf`, content: attachment.content }] : undefined,
      html: emailLayout(`
        <h2 style="color:#08152e; font-size:18px;">A document was shared with you</h2>
        <p style="color:#475569; font-size:14px; line-height:1.5;">
          ${fromName ? String(fromName).replace(/</g, '&lt;') + ' has' : 'Someone has'} shared a document with you on the BoatClosers deal for <strong>${vesselName}</strong>: <strong>${safeDoc}</strong>.${attachment && attachment.content ? ' The file is attached to this email.' : ''}
        </p>
        ${safeNote ? `<p style="background:#f8fafc;border-left:3px solid #b8863a;padding:12px 14px;margin:16px 0;color:#334155;font-size:13px;">${safeNote}</p>` : ''}
        ${/wire|payment instruction/i.test(safeDoc) ? `
        <p style="background:#fffaf0;border:1.5px solid #b8863a;border-radius:6px;padding:13px 15px;margin:16px 0;color:#8a5a12;font-size:13px;line-height:1.6;">
          <strong>Do not act on these details from this email alone.</strong> Telephone the other party on a number you already had and have them read the account details back to you before sending anything. BoatClosers never sends payment instructions of its own and will never ask you to redirect funds. If you receive any message changing these details, it is fraud until proven otherwise by a phone call.
        </p>` : ''}
        ${isParty ? `
        <p style="color:#475569; font-size:14px; line-height:1.5;">Open the deal to review, fill in, and sign the document right in the app.</p>
        <p style="text-align:center; margin: 24px 0;">
          <a href="${link}" style="background:#b8863a; color:#08152e; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:700; font-size:14px;">Open the Documents</a>
        </p>` : `
        <p style="color:#475569; font-size:14px; line-height:1.5;">${hasFile ? 'Open the attached file to view or print it.' : 'If you need a copy, contact the person who sent this.'} You don&rsquo;t need a BoatClosers account.</p>`}
      `)
    });

    if (!result?.success) {
      return NextResponse.json({ error: 'Email failed: ' + (result?.error || 'unknown') }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ error: 'SERVER ERROR: ' + (e?.message || 'unknown') }, { status: 500 });
  }
}
