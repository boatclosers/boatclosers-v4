// The main pages of boatclosers.com, in one list, so every menu and footer
// names them the same way. Consistent, short link names help visitors and help
// Google choose the links it shows under our search result ("sitelinks").
export const SITE_LINKS: [string, string][] = [
  ['How it works', '/how-it-works'],
  ['Pricing', '/pricing'],
  ['Escrow', '/escrow'],
  ['HIN check', '/hin-check'],
  ['Lien check', '/lien-check'],
  ['Buyer’s guide', '/buyers-guide'],
  ['Seller’s guide', '/sellers-guide'],
  ['Guides', '/guides'],
  ['FAQ', '/faq'],
  ['About', '/about'],
]

export default function SiteFooterLinks({ color = '#f5f1e8' }: { color?: string }) {
  return (
    <nav
      aria-label="Site pages"
      style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 20px', marginBottom: 16 }}
    >
      {SITE_LINKS.map(([label, href]) => (
        <a key={href} href={href} style={{ color, fontSize: 14 }}>
          {label}
        </a>
      ))}
    </nav>
  )
}
