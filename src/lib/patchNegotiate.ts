// Server-only: change a few fields of a deal's `negotiate` record without touching the rest.
//
// The reminder jobs, uploads and notifications used to read a deal, spend a few seconds sending an
// email or a file, then write the whole record back. Anything the buyer or seller saved in between
// (a message, an offer, a signature) was overwritten with the older copy. This reads the deal again
// right before writing and changes only the fields it's given.
import { supabaseAdmin } from '@/lib/supabaseAdmin'

type Patch = Record<string, any> | ((negotiate: any) => Record<string, any> | null)

/** Returns the saved deal, or null if there was nothing to change or it couldn't be saved. */
export async function patchNegotiate(dealId: string, patch: Patch): Promise<any | null> {
  const { data: fresh } = await supabaseAdmin.from('deals').select('negotiate').eq('id', dealId).maybeSingle()
  if (!fresh) return null
  const neg: any = fresh.negotiate || {}
  const change = typeof patch === 'function' ? patch(neg) : patch
  if (!change) return null
  const { data, error } = await supabaseAdmin.from('deals').update({ negotiate: { ...neg, ...change } }).eq('id', dealId).select().maybeSingle()
  if (error) {
    console.error('deal update failed', dealId, error.message)
    return null
  }
  return data
}
