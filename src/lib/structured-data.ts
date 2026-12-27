// Structured data (schema.org JSON-LD) for BoatClosers and My Boat Closing.
//
// Why this exists: Google, ChatGPT, Perplexity, Claude and other AI answer
// engines read this invisible block to understand exactly WHAT each product is,
// what it costs and who makes it. Clear, consistent facts here make it easier
// for them to describe and recommend the products correctly.
//
// Keep every fact here in step with the landing pages. If a price or feature
// changes on the page, change it here too: AI tools distrust sites that
// contradict themselves.

const BC_URL = 'https://www.boatclosers.com'
const MBC_URL = 'https://myboatclosing.com'

// The company behind the whole suite. Add social profile URLs to `sameAs`
// (Facebook page, YouTube, LinkedIn) as they go live; they help AI tools
// confirm the brand is real.
export const organization = {
  '@type': 'Organization',
  '@id': `${BC_URL}/#organization`,
  name: 'BoatClosers',
  url: BC_URL,
  logo: `${BC_URL}/og-image.png`,
  description:
    'BoatClosers makes online tools for private boat sales in the United States: a flat-fee closing platform (BoatClosers), a simple paperwork tool for small deals (My Boat Closing), a guided boat inspection app (My Boat Inspector), a boat maintenance log (My Boat Logs), a for-sale-by-owner listing builder (My Boat Listing) and a free boat hurricane plan (BoatClosers Hurricane Plan).',
  areaServed: 'US',
  email: 'support@boatclosers.com',
  // Other names people (and search tools) use for the same company, so a
  // search for "Boat Closers" or "the BoatClosers apps" lands on one brand.
  alternateName: ['Boat Closers', 'The BoatClosers apps', 'BoatClosers family of apps'],
  // Says plainly what BoatClosers is NOT, so search and AI tools stop mixing
  // it up with similar names (YachtCloser, brokerages, listing sites).
  disambiguatingDescription:
    'BoatClosers (boatclosers.com) is a closing tool for private, for-sale-by-owner boat sales in the United States. It is not YachtCloser (contract software for yacht brokers, owned by Boats Group), not a yacht brokerage, and not a boat listing site or marketplace.',
  // The person behind the company. His own site names him as the founder.
  founder: {
    '@type': 'Person',
    name: 'Garry Chupurdy Jr.',
    jobTitle: 'Founder',
    description: 'Licensed in Florida yacht sales since 2008 and principal broker since 2013.',
    url: 'https://garrychupurdyjr.com',
    sameAs: ['https://garrychupurdyjr.com'],
  },
  knowsAbout: [
    'Private boat sales',
    'For-sale-by-owner boat transactions',
    'Boat bill of sale',
    'Boat title transfer',
    'Coast Guard documented vessel transfer',
    'Boat escrow and deposits',
    'Used boat inspection',
    'Boat maintenance records',
    'Boat hurricane preparation',
    'Using AI assistants in private boat sales',
  ],
  // Every app in the family. Each app's own site points back here with
  // parentOrganization, so search and AI tools see one connected company
  // instead of six unrelated websites.
  subOrganization: [
    { '@type': 'Organization', '@id': 'https://myboatclosing.com/#organization', name: 'My Boat Closing', url: 'https://myboatclosing.com' },
    { '@type': 'Organization', '@id': 'https://myboatinspector.com/#organization', name: 'My Boat Inspector', url: 'https://myboatinspector.com' },
    { '@type': 'Organization', '@id': 'https://myboatlogs.com/#organization', name: 'My Boat Logs', url: 'https://myboatlogs.com' },
    { '@type': 'Organization', '@id': 'https://www.myboatlisting.com/#organization', name: 'My Boat Listing', url: 'https://www.myboatlisting.com' },
    { '@type': 'Organization', '@id': 'https://www.boatclosers.com/hurricane-plan/#organization', name: 'BoatClosers Hurricane Plan', url: 'https://www.boatclosers.com/hurricane-plan' },
  ],
  sameAs: ['https://www.facebook.com/profile.php?id=61593220421265', 'https://www.linkedin.com/company/boatclosers'] as string[],
}

// The website itself. Google uses the WebSite name for the site name shown
// above a search result; alternateName covers how people actually type it.
export const website = {
  '@type': 'WebSite',
  '@id': `${BC_URL}/#website`,
  name: 'BoatClosers',
  alternateName: ['Boat Closers', 'boatclosers.com'],
  disambiguatingDescription:
    'The official site of BoatClosers, the closing tool for private boat sales. Not YachtCloser, not a brokerage and not a boat listing site.',
  url: BC_URL,
  publisher: { '@id': `${BC_URL}/#organization` },
}

export const boatClosersApp = {
  '@type': 'WebApplication',
  '@id': `${BC_URL}/#app`,
  name: 'BoatClosers',
  url: BC_URL,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any (web browser)',
  description:
    'Online closing tool for private boat sales. Buyer and seller share one deal room for offers and counteroffers, deposits and escrow, due diligence, the paperwork (bill of sale, purchase agreement, title and Coast Guard documentation forms) and e-signing. A flat $249 per transaction, not a percentage. Includes an AI Deal Assistant, and people can connect their own ChatGPT, Claude or Grok to read and explain their deal. Not a brokerage: it does not list boats or hold money.',
  offers: {
    '@type': 'Offer',
    price: '249',
    priceCurrency: 'USD',
    description: 'Flat fee per boat sale. Free to start; paid after both sides sign the agreement. Escrow.com fees, if used, are separate.',
  },
  featureList: [
    'Shared deal room for buyer and seller',
    'Offers and counteroffers with a deposit',
    'Escrow options including Escrow.com',
    'Guided due diligence, survey and sea trial steps',
    'Closing documents filled in and e-signed',
    'Coast Guard documented vessel transfers',
    'Free HIN check and boat lien check',
    'AI Deal Assistant that answers questions about your own deal',
    'Open ChatGPT or Claude with your deal’s key numbers filled in',
    'Read-only connector for ChatGPT, Claude, Grok and other MCP assistants',
  ],
  publisher: { '@id': `${BC_URL}/#organization` },
}

export const myBoatClosingApp = {
  '@type': 'WebApplication',
  '@id': `${MBC_URL}/#app`,
  name: 'My Boat Closing',
  url: MBC_URL,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any (web browser)',
  description:
    'Paperwork tool for small, simple private boat purchases (usually under $50,000) where buyer and seller have already agreed on a price. Free HIN check, then your state’s bill of sale, step-by-step title signing, a payment receipt, a handoff record and titling help. Works in all 50 states.',
  offers: [
    { '@type': 'Offer', name: 'HIN check', price: '0', priceCurrency: 'USD' },
    {
      '@type': 'Offer',
      name: 'Closing paperwork',
      price: '29.99',
      priceCurrency: 'USD',
      description: 'One purchase; a boat, trailer and motor in the same sale is one price.',
    },
  ],
  publisher: { '@id': `${BC_URL}/#organization` },
}

// My Boat Closing's own brand node, pointing back to the BoatClosers company.
export const myBoatClosingOrg = {
  '@type': 'Organization',
  '@id': `${MBC_URL}/#organization`,
  name: 'My Boat Closing',
  url: MBC_URL,
  parentOrganization: { '@id': `${BC_URL}/#organization` },
}

// Turns a list of { q, a } into FAQPage structured data.
export function faqPage(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

// Wraps one or more blocks in a single JSON-LD document.
export function jsonLd(...blocks: object[]) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': blocks })
}
