// Server-only: the buyer's due diligence files (survey, insurance binder, oil and
// compression reports, title search). They sit in a PRIVATE bucket in a folder named
// for the deal AND the person who uploaded them, so the other party can't open them:
// the screen promises each side that the other won't see their checklist. Nothing is
// written to the deal itself, so a deal save can never overwrite or leak them.
import { supabaseAdmin } from '@/lib/supabaseAdmin'

export const DD_BUCKET = 'deal-dd-files'
export const DD_KINDS = ['survey', 'binder', 'oil', 'compression', 'title'] as const
export type DdKind = (typeof DD_KINDS)[number]
export const DD_MAX_BYTES = 15 * 1024 * 1024

const TYPES: Record<string, string> = {
  pdf: 'application/pdf',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}

export function isDdKind(k: unknown): k is DdKind {
  return DD_KINDS.includes(k as DdKind)
}

export function ddContentType(filename: string): string | null {
  return TYPES[String(filename).split('.').pop()?.toLowerCase() || ''] || null
}

export async function ensureDdBucket() {
  const { data } = await supabaseAdmin.storage.getBucket(DD_BUCKET)
  if (data) return
  // May already exist if two people upload at once; the upload itself reports real failures.
  await supabaseAdmin.storage.createBucket(DD_BUCKET, {
    public: false,
    fileSizeLimit: DD_MAX_BYTES,
    allowedMimeTypes: Array.from(new Set(Object.values(TYPES))),
  })
}

const folder = (dealId: string, uid: string) => `${dealId.toLowerCase()}/${uid}`

// Stored as <kind>__<time>__<file name>.
export function ddPath(dealId: string, uid: string, kind: DdKind, filename: string) {
  const safe = String(filename).replace(/[^a-zA-Z0-9._-]/g, '_').slice(-100)
  return `${folder(dealId, uid)}/${kind}__${Date.now()}__${safe}`
}

export type DdFile = { kind: DdKind; name: string; size: number; at: number; path: string }

export async function listDdFiles(dealId: string, uid: string): Promise<DdFile[]> {
  // No bucket yet just means nobody has uploaded anything.
  const { data: bucket } = await supabaseAdmin.storage.getBucket(DD_BUCKET)
  if (!bucket) return []
  const { data, error } = await supabaseAdmin.storage.from(DD_BUCKET).list(folder(dealId, uid), { limit: 1000 })
  if (error) throw new Error(error.message)
  const files: DdFile[] = []
  for (const o of data || []) {
    const m = /^([a-z]+)__(\d+)__(.+)$/.exec(o.name)
    if (!m || !isDdKind(m[1])) continue
    files.push({ kind: m[1], name: m[3], size: Number(o.metadata?.size) || 0, at: Number(m[2]), path: `${folder(dealId, uid)}/${o.name}` })
  }
  return files.sort((a, b) => b.at - a.at)
}

// The newest file of one kind, or null.
export async function latestDdFile(dealId: string, uid: string, kind: DdKind) {
  return (await listDdFiles(dealId, uid)).find((f) => f.kind === kind) || null
}
