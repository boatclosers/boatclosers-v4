import type { ReactNode } from 'react'

// Shared by every guide: no white edge around the page, and the same clean font
// as the rest of the site (some guides were falling back to Times).
export default function GuidesLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" }}>
      <style>{'body{margin:0;background:#0f1b2d}'}</style>
      {children}
    </div>
  )
}
