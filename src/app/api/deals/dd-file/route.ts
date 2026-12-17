import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { partyOf } from '@/lib/dealAuth'
import { DD_BUCKET, DD_MAX_BYTES, ddContentType, ddPath, ensureDdBucket, isDdKind, latestDdFile, listDdFiles } from '@/lib/ddFiles'

export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'

const fail = (error: string, status: number) => NextResponse.json({ error }, { status })
const oops = (e: any) => {
  console.error('dd-file:', e?.message)
  return fail('Something went wrong on our side. Please try again.', 500)
}

// GET ?dealId=...            the signed-in person's own saved files on this deal
// GET ?dealId=...&kind=...   a short-lived link to open one of them
export async function GET(req: Request) {
  try {
    const u = new URL(req.url)
    const dealId = u.searchParams.get('dealId') || ''
    const kind = u.searchParams.get('kind')
    const uid = await partyOf(req, dealId)
    if (!uid) return fail('Please sign in again.', 401)

    if (kind) {
      if (!isDdKind(kind)) return fail('Unknown file.', 400)
      const f = await latestDdFile(dealId, uid, kind)
      if (!f) return fail('File not found.', 404)
      const { data, error } = await supabaseAdmin.storage.from(DD_BUCKET).createSignedUrl(f.path, 300)
      if (error || !data) throw new Error(error?.message || 'no signed url')
      return NextResponse.json({ url: data.signedUrl })
    }

    const files: Record<string, { name: string; size: number }> = {}
    for (const f of await listDdFiles(dealId, uid)) if (!files[f.kind]) files[f.kind] = { name: f.name, size: f.size }
    return NextResponse.json({ files })
  } catch (e) {
    return oops(e)
  }
}

// POST { dealId, kind, filename, size }: a one-time address the browser uploads the
// file to. It goes straight to storage because the web host refuses large requests.
export async function POST(req: Request) {
  try {
    const { dealId, kind, filename, size } = await req.json()
    const uid = await partyOf(req, String(dealId || ''))
    if (!uid) return fail('Please sign in again, then upload.', 401)
    if (!isDdKind(kind)) return fail('Unknown file.', 400)
    const contentType = ddContentType(String(filename || ''))
    if (!contentType) return fail('Please choose a PDF, Word, JPG or PNG file.', 400)
    if (!(Number(size) > 0)) return fail('That file is empty.', 400)
    if (Number(size) > DD_MAX_BYTES) return fail('That file is larger than 15MB.', 413)

    await ensureDdBucket()
    const { data, error } = await supabaseAdmin.storage.from(DD_BUCKET).createSignedUploadUrl(ddPath(String(dealId), uid, kind, String(filename)))
    if (error || !data) throw new Error(error?.message || 'no upload url')
    return NextResponse.json({ uploadUrl: data.signedUrl, contentType })
  } catch (e) {
    return oops(e)
  }
}

// DELETE ?dealId=...&kind=...
export async function DELETE(req: Request) {
  try {
    const u = new URL(req.url)
    const dealId = u.searchParams.get('dealId') || ''
    const kind = u.searchParams.get('kind')
    const uid = await partyOf(req, dealId)
    if (!uid) return fail('Please sign in again.', 401)
    if (!isDdKind(kind)) return fail('Unknown file.', 400)
    const paths = (await listDdFiles(dealId, uid)).filter((f) => f.kind === kind).map((f) => f.path)
    if (paths.length) {
      const { error } = await supabaseAdmin.storage.from(DD_BUCKET).remove(paths)
      if (error) throw new Error(error.message)
    }
    return NextResponse.json({ success: true })
  } catch (e) {
    return oops(e)
  }
}
