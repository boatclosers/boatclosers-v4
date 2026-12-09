// Structured data (schema.org JSON-LD) for guide pages.
//
// Google and AI answer engines (ChatGPT, Perplexity, Gemini, Claude) read this
// invisible block to know a page is an article, who published it, which
// picture goes with it and where it sits on the site (the breadcrumb).
// Used by the shared guide template and by the older hand-built guide pages.

const SITE = 'https://www.boatclosers.com'

export function guideJsonLdGraph(g: {
  slug: string
  title: string
  description: string
  dateModified?: string
}) {
  const url = `${SITE}/guides/${g.slug}`
  return [
    {
      '@type': 'Article',
      headline: g.title,
      description: g.description,
      url,
      mainEntityOfPage: url,
      image: `${SITE}/og-image.png`,
      ...(g.dateModified ? { dateModified: g.dateModified } : {}),
      author: { '@type': 'Organization', name: 'BoatClosers', url: SITE },
      publisher: { '@id': `${SITE}/#organization`, '@type': 'Organization', name: 'BoatClosers', url: SITE },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'BoatClosers', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE}/guides` },
        { '@type': 'ListItem', position: 3, name: g.title, item: url },
      ],
    },
  ]
}

export function guideJsonLd(g: Parameters<typeof guideJsonLdGraph>[0]) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': guideJsonLdGraph(g) })
}
