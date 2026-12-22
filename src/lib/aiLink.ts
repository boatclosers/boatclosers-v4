// Private links that let a customer's own AI (ChatGPT, Claude and others) read their deals.
// The link holds a long random secret; only its hash is stored, so a database leak can't be used to connect.
// Each link can carry limits (Deal Agent, phase 1): one deal only, a price limit, an end date.
import { createHash, randomBytes } from 'crypto'
import { supabaseAdmin } from '@/lib/supabaseAdmin'

export const siteUrl = () => (process.env.NEXT_PUBLIC_APP_URL || 'https://boatclosers.com').replace(/\/$/, '')
export const newToken = () => randomBytes(32).toString('base64url')
export const hashToken = (t: string) => createHash('sha256').update(t).digest('hex')
export const connectorUrl = (t: string) => `${siteUrl()}/api/mcp/${t}`

export type LinkCtx = {
  userId: string
  linkId: string
  /** Only this deal, or null for all of the person's deals. */
  dealId: string | null
  /** Buyer's top price or seller's lowest price, set by the person. */
  priceLimit: number | null
  expiresAt: string | null
  /** Phase 2 actions. Always false for now: the AI can read and explain only. */
  canAct: boolean
}

/** The link's owner and limits, or null if unknown, turned off or past its end date. */
export async function userForToken(token: string): Promise<LinkCtx | null> {
  if (!/^[A-Za-z0-9_-]{40,60}$/.test(token)) return null
  const { data } = await supabaseAdmin
    .from('ai_links')
    .select('id, user_id, revoked_at, last_used_at, deal_id, price_limit, expires_at, can_act')
    .eq('token_hash', hashToken(token))
    .maybeSingle()
  if (!data || data.revoked_at) return null
  if (data.expires_at && Date.parse(data.expires_at) <= Date.now()) return null
  if (!data.last_used_at || Date.now() - Date.parse(data.last_used_at) > 3600_000) {
    await supabaseAdmin.from('ai_links').update({ last_used_at: new Date().toISOString() }).eq('id', data.id)
  }
  return {
    userId: data.user_id as string,
    linkId: data.id as string,
    dealId: (data.deal_id as string) || null,
    priceLimit: data.price_limit == null ? null : Number(data.price_limit),
    expiresAt: (data.expires_at as string) || null,
    canAct: false, // phase 2 turns this on; until then the connector stays read-only
  }
}

/** Saves one thing a connected AI did. Never blocks or breaks the AI's request. */
export async function logAgentAction(ctx: LinkCtx, tool: string, ok: boolean, dealId?: string | null, detail?: string) {
  try {
    await supabaseAdmin.from('agent_actions').insert({
      user_id: ctx.userId,
      link_id: ctx.linkId,
      deal_id: dealId ?? ctx.dealId ?? null,
      tool: tool.slice(0, 60),
      ok,
      detail: detail ? detail.slice(0, 500) : null,
    })
  } catch (e) {
    console.error('agent action log failed', e)
  }
}
