'use client'

import { useRef, useState } from 'react'
import { buttonStyle } from '@/components/marketing/MarketingShell'

/** Copies one prompt. Counts the copy in Google Analytics (which prompt, nothing else). */
export default function CopyPrompt({ id, title, text }: { id: string; title: string; text: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  async function copy() {
    let next: 'copied' | 'failed' = 'copied'
    try {
      await navigator.clipboard.writeText(text)
      const w = window as unknown as { gtag?: (...args: unknown[]) => void }
      w.gtag?.('event', 'prompt_copied', { prompt_id: id })
    } catch {
      next = 'failed'
    }
    setState(next)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 4000)
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy prompt: ${title}`}
        style={{ ...buttonStyle, border: 0, cursor: 'pointer', fontFamily: 'inherit', padding: '13px 26px' }}
      >
        {state === 'copied' ? 'Copied' : 'Copy prompt'}
      </button>
      <span role="status" style={{ fontSize: 15 }}>
        {state === 'copied' && 'Now paste it into your AI.'}
        {state === 'failed' && 'Couldn’t copy. Press and hold the text to select it.'}
      </span>
    </>
  )
}
