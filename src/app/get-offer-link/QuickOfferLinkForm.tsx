'use client'

import { useState } from 'react'

const navy = '#0f1b2d'
const gold = '#c9962e'

const input = {
  width: '100%',
  boxSizing: 'border-box' as const,
  padding: '13px 14px',
  fontSize: 16,
  borderRadius: 4,
  border: '1px solid #c9b78f',
  background: '#fff',
  color: navy,
  marginBottom: 12,
}

const button = {
  width: '100%',
  background: gold,
  color: navy,
  border: 'none',
  padding: '15px 20px',
  borderRadius: 4,
  fontWeight: 700,
  fontSize: 17,
  cursor: 'pointer',
}

export default function QuickOfferLinkForm() {
  const [f, setF] = useState({ year: '', make: '', model: '', askingPrice: '', name: '', email: '', phone: '', website: '' })
  const [smsOk, setSmsOk] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState<null | { url?: string; emailed?: boolean; texted?: boolean; session?: any }>(null)
  const [copied, setCopied] = useState('')

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value })

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/offer-link/quick', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, smsOk }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
      try {
        ;(window as any).gtag?.('event', 'seller_offer_link_created')
        ;(window as any).fbq?.('track', 'Lead', { content_name: 'seller_offer_link' })
      } catch {}
      if (data.session) {
        // Same session the main app reads, so "Open my deal room" goes straight in.
        try { localStorage.setItem('bc_session', JSON.stringify(data.session)) } catch {}
      }
      setDone(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
    setBusy(false)
  }

  const copy = (what: string, text: string) => {
    try { navigator.clipboard?.writeText(text) } catch {}
    setCopied(what)
    setTimeout(() => setCopied(''), 2500)
  }

  if (done?.emailed) {
    return (
      <div style={{ fontSize: 16, lineHeight: 1.6 }}>
        <strong>Your link is ready. Check your email.</strong> You already have a BoatClosers account with that
        address, so for your security we sent the link there instead of showing it here.
        <p style={{ fontSize: 14.5, margin: '12px 0 0' }}>
          Don&apos;t see it in a minute? Look in your <strong>Promotions</strong> and <strong>Spam</strong> folders,
          or <a href="/" style={{ color: navy, fontWeight: 700 }}>sign in</a> and your link is in your boat deal.
        </p>
      </div>
    )
  }

  if (done?.url) {
    const line = `Ready to make an offer? I only accept written offers, through BoatClosers.com, the closing service I'm using. It's free for buyers, there's nothing to pay to make an offer, and the deposit is held in escrow: ${done.url}`
    return (
      <div>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Your offer link is ready</div>
        <div style={{ background: '#fff', border: '1px solid #c9b78f', borderRadius: 4, padding: '12px 14px', fontSize: 15, wordBreak: 'break-all', marginBottom: 10 }}>
          {done.url}
        </div>
        <button type="button" style={button} onClick={() => copy('link', done.url!)}>
          {copied === 'link' ? 'Copied ✓' : 'Copy link'}
        </button>
        <p style={{ fontSize: 15, lineHeight: 1.6, margin: '18px 0 8px' }}>
          <strong>Paste this line into your listing:</strong>
        </p>
        <div style={{ background: '#fff', border: '1px solid #c9b78f', borderRadius: 4, padding: '12px 14px', fontSize: 14.5, lineHeight: 1.55, marginBottom: 10 }}>
          {line}
        </div>
        <button type="button" style={{ ...button, background: navy, color: '#f5f1e8' }} onClick={() => copy('line', line)}>
          {copied === 'line' ? 'Copied ✓' : 'Copy the line'}
        </button>
        <p style={{ fontSize: 14, lineHeight: 1.6, margin: '18px 0 0', opacity: 0.8 }}>
          Copy it now. We also {done.texted ? 'texted and ' : ''}emailed it to you (if the email isn&apos;t in your
          inbox, check Promotions or Spam). When a buyer makes an offer, you&apos;ll hear from us right away.{' '}
          {done.session ? (
            <a href="/" style={{ color: navy, fontWeight: 700 }}>Open my deal room →</a>
          ) : null}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit}>
      <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', gap: 10 }}>
        <input style={input} required inputMode="numeric" maxLength={4} placeholder="Year" value={f.year} onChange={set('year')} />
        <input style={input} required placeholder="Make (e.g. Grady-White)" value={f.make} onChange={set('make')} />
      </div>
      <input style={input} required placeholder="Model (e.g. Canyon 271)" value={f.model} onChange={set('model')} />
      <input style={input} inputMode="numeric" placeholder="Asking price (optional)" value={f.askingPrice} onChange={set('askingPrice')} />
      <input style={input} required placeholder="Your name" autoComplete="name" value={f.name} onChange={set('name')} />
      <input style={input} required type="email" placeholder="Your email" autoComplete="email" value={f.email} onChange={set('email')} />
      <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 15, margin: '2px 0 10px', cursor: 'pointer' }}>
        <input type="checkbox" checked={smsOk} onChange={(e) => setSmsOk(e.target.checked)} style={{ width: 18, height: 18 }} />
        Text me too, so I never miss an offer
      </label>
      {smsOk && (
        <>
          <input style={input} required type="tel" inputMode="tel" autoComplete="tel" placeholder="Your mobile number" value={f.phone} onChange={set('phone')} />
          <div style={{ fontSize: 12.5, lineHeight: 1.5, opacity: 0.75, margin: '-4px 0 12px' }}>
            By choosing Text you agree to get deal texts from BoatClosers about offers, signatures, and deadlines. Msg
            frequency varies. Msg &amp; data rates may apply. Reply STOP to stop, HELP for help.{' '}
            <a href="/sms-terms" style={{ color: navy }}>Terms</a> · <a href="/privacy" style={{ color: navy }}>Privacy</a>
          </div>
        </>
      )}
      {/* Hidden spam trap: people never see or fill this. */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={f.website}
        onChange={set('website')}
        style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }}
      />
      <button type="submit" disabled={busy} style={button}>
        {busy ? 'Making your link…' : 'Get my free offer link'}
      </button>
      {error && <div style={{ color: '#b42318', fontSize: 14, marginTop: 10 }}>{error}</div>}
      <div style={{ fontSize: 12.5, opacity: 0.7, marginTop: 10 }}>
        Free. No password needed. We email you a copy of the link.
      </div>
    </form>
  )
}
